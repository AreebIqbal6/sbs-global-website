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

    const resendKey = process.env.RESEND_API_KEY;
    const recipient =
      office.toLowerCase().includes("riyadh") || office.toLowerCase().includes("ksa")
        ? "ahmad@sbsglobals.com"
        : "info@sbsglobals.com";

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
            "New Consultancy Inquiry via sbsglobals.vercel.app",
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

    // Without RESEND_API_KEY configured in Vercel env, prompt client mailto fallback with zero silent data loss
    return NextResponse.json(
      {
        ok: false,
        error:
          "Click below to dispatch your pre-filled brief directly from your email client to our consultancy desk (or set RESEND_API_KEY in Vercel for automatic relay).",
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
