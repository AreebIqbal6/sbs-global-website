import { NextRequest, NextResponse } from "next/server";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;
const rateStore = new Map<string, { count: number; resetAt: number }>();

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,253}\.[^\s@]{2,63}$/;

function clean(input: unknown, maxLen: number): string {
  if (typeof input !== "string") return "";
  return input.replace(/[\r\n\t]+/g, " ").trim().slice(0, maxLen);
}

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateStore.get(ip);
  if (!entry || now > entry.resetAt) {
    rateStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_MAX_REQUESTS) return true;
  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > 24_000) {
      return NextResponse.json(
        { ok: false, error: "Payload exceeds maximum allowed size." },
        { status: 413 }
      );
    }

    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = (await req.json()) as Record<string, unknown>;

    // Silent honeypot discard for automated bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your inquiry has been received.",
      });
    }

    const name = clean(body.name, 120);
    const company = clean(body.company, 160);
    const email = clean(body.email, 180);
    const phone = clean(body.phone, 40);
    const standard = clean(body.standard, 300);
    const office = clean(body.office, 80) || "Pakistan (Faisalabad HQ)";
    const message =
      typeof body.message === "string" ? body.message.trim().slice(0, 3000) : "";

    if (!name || !company || !EMAIL_RE.test(email) || message.length < 5) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please provide your name, organization, valid business email, and brief details.",
        },
        { status: 400 }
      );
    }

    const recipient =
      office.toLowerCase().includes("riyadh") || office.toLowerCase().includes("ksa")
        ? "ahmad@sbsglobals.com"
        : "info@sbsglobals.com";

    // 0. Primary: SBS Globals hosting server MySQL (sbsglobalscz_inquiries) + SMTP relay
    const formsWebhookUrl = process.env.FORMS_WEBHOOK_URL?.trim();
    if (formsWebhookUrl) {
      let parsedFormsUrl: URL | null = null;
      try {
        parsedFormsUrl = new URL(formsWebhookUrl);
      } catch {
        parsedFormsUrl = null;
      }

      const isTrustedFormsHost =
        parsedFormsUrl !== null &&
        parsedFormsUrl.protocol === "https:" &&
        parsedFormsUrl.hostname === "forms.sbsglobals.com";

      if (isTrustedFormsHost && parsedFormsUrl) {
        try {
          const formsRes = await fetch(parsedFormsUrl.toString(), {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-SBS-Secret": process.env.FORMS_WEBHOOK_SECRET || "",
            },
            body: JSON.stringify({
              office,
              recipient,
              standard,
              name,
              company,
              email,
              phone: phone || "Not provided",
              message,
              clientIp: ip,
            }),
            signal: AbortSignal.timeout(10_000),
          });

          if (formsRes.ok) {
            const data = (await formsRes.json()) as { ok?: boolean };
            if (data.ok === true) {
              return NextResponse.json({
                ok: true,
                message: `Your inquiry has been saved and sent directly to our ${office} desk. Expect a response within 24 hours.`,
              });
            }
          }
        } catch (err) {
          console.error("Primary SBS server intake error:", err);
        }
      }
    }

    // 1. Secondary: 100% Free Unlimited Google Sheets Database + Auto-Email Webhook (Apps Script)
    const sheetsWebhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
    if (sheetsWebhookUrl) {
      let parsedUrl: URL;
      try {
        parsedUrl = new URL(sheetsWebhookUrl);
      } catch {
        parsedUrl = new URL("https://invalid.local");
      }

      const isTrustedGoogleHost =
        parsedUrl.protocol === "https:" &&
        (parsedUrl.hostname === "script.google.com" ||
          parsedUrl.hostname === "script.googleusercontent.com");

      if (isTrustedGoogleHost) {
        const sheetRes = await fetch(parsedUrl.toString(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            secret: process.env.GOOGLE_SHEETS_WEBHOOK_SECRET || "",
            submittedAt: new Date().toISOString(),
            recipient,
            office,
            standard,
            name,
            company,
            email,
            phone: phone || "Not provided",
            message,
          }),
          redirect: "follow",
        });

        if (sheetRes.ok) {
          let sheetOk = true;
          try {
            const ct = sheetRes.headers.get("content-type") || "";
            if (ct.includes("application/json")) {
              const data = (await sheetRes.json()) as { ok?: boolean };
              if (data.ok === false) sheetOk = false;
            }
          } catch {
            // Non-JSON redirect response from Apps Script is treated as delivered on 2xx
          }
          if (sheetOk) {
            return NextResponse.json({
              ok: true,
              message: `Your inquiry has been saved and routed directly to our ${office} team. Expect a response within 24 hours.`,
            });
          }
        }
      }
    }

    // 2. Secondary: Direct Resend Email Relay (if configured)
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const fromAddress =
        process.env.CONTACT_FROM_EMAIL || "SBS Globals Desk <onboarding@resend.dev>";
      const mailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipient],
          reply_to: email,
          subject: `[SBS Globals Inquiry] ${company} — ${name}`,
          text: [
            "New Consultancy Inquiry via sbsglobals.com",
            `Scope: ${standard}`,
            `Preferred Desk: ${office}`,
            `Name: ${name}`,
            `Organization: ${company}`,
            `Email: ${email}`,
            `Phone / WhatsApp: ${phone || "Not provided"}`,
            "",
            "Project Notes:",
            message,
          ].join("\n"),
        }),
      });

      if (!mailRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Direct mail relay unavailable right now — use the pre-filled email button below to reach our desk immediately.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: `Your inquiry has been routed directly to our ${office} desk. Expect a technical response within 24 hours.`,
      });
    }

    // 3. Fallback when neither GOOGLE_SHEETS_WEBHOOK_URL nor RESEND_API_KEY is configured yet
    return NextResponse.json(
      {
        ok: false,
        error:
          "Click below to send your pre-filled inquiry directly from your email app (automatic database & email logging activates once GOOGLE_SHEETS_WEBHOOK_URL is added in Vercel).",
      },
      { status: 202 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid inquiry payload. Please review your entries and try again." },
      { status: 400 }
    );
  }
}
