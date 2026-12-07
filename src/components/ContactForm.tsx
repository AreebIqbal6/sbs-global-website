"use client";

import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Mail,
  ShieldCheck,
  GraduationCap,
  Layers,
  Building2,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/sbs-data";

type IntakeMode = "audit" | "cohort" | "iso" | "advisory";

const MODE_META: Record<
  IntakeMode,
  {
    label: string;
    heading: string;
    subtitle: string;
    submitLabel: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
  }
> = {
  audit: {
    label: "Pre-Inspection Audit",
    heading: "Factory Pre-Inspection Audit Request",
    subtitle:
      "Select your engineering & safety pillars for an International Accord or Social/ESG gap audit.",
    submitLabel: "Submit pre-inspection brief",
    icon: ShieldCheck,
  },
  cohort: {
    label: "Training Cohort",
    heading: "Book an In-Plant or Executive Training Cohort",
    subtitle:
      "Configure course track, participant headcount, and preferred delivery format for your team.",
    submitLabel: "Reserve training cohort",
    icon: GraduationCap,
  },
  iso: {
    label: "ISO Scoping",
    heading: "ISO Management System Implementation Scope",
    subtitle:
      "Select the exact ISO frameworks you are targeting for Stage 1 & Stage 2 certification readiness.",
    submitLabel: "Request ISO roadmap",
    icon: Layers,
  },
  advisory: {
    label: "Regional Desk",
    heading: "Contact Our Faisalabad or Riyadh Office",
    subtitle:
      "Speak directly with our consultants in Faisalabad or Riyadh for general compliance, audit, or ISO questions.",
    submitLabel: "Send inquiry",
    icon: Building2,
  },
};

const AUDIT_PILLARS = [
  "Fire Safety & Egress",
  "Electrical & SLD",
  "Structural DEA / LMP",
  "Boiler & Pressure Safety",
  "HRDD, GRI ESG & FEBS",
] as const;

const ISO_STANDARDS = [
  "ISO 9001:2015",
  "ISO 14001:2015",
  "ISO 45001:2018",
  "ISO 50001:2018",
  "ISO/IEC 27001:2022",
  "ISO 22301:2019",
  "ISO 22000 / GFSI",
  "ISO 13485 & FSC",
] as const;

const COHORT_TRACKS = [
  "International Accord Safety Committee Training (8 Modules)",
  "ISO 9001 / 14001 / 45001 Lead Auditor Cohort",
  "Internal Quality & EHS Auditor Program",
  "FEBS Fire, Electrical & Building Safety Technical Clinic",
  "Social Compliance HRDD & Dialogue-Based Action Learning",
] as const;

export function ContactForm() {
  const [mode, setMode] = useState<IntakeMode>("audit");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [office, setOffice] = useState("Pakistan (Faisalabad HQ)");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  // Mode-specific tailored fields
  const [factoryCity, setFactoryCity] = useState("Faisalabad");
  const [headcount, setHeadcount] = useState("250 – 1,000 Workers");
  const [selectedPillars, setSelectedPillars] = useState<string[]>([
    "Fire Safety & Egress",
    "Electrical & SLD",
  ]);
  const [cohortTrack, setCohortTrack] = useState<string>(COHORT_TRACKS[0]);
  const [participants, setParticipants] = useState("15 – 25 staff");
  const [deliveryFormat, setDeliveryFormat] = useState("On-Site at Our Factory");
  const [selectedIsos, setSelectedIsos] = useState<string[]>(["ISO 9001:2015"]);

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "fallback">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const modeParam = params.get("mode");
    const stdParam = params.get("standard") || "";
    const trackParam = params.get("track") || "";
    const scaleParam = params.get("scale") || "";
    const officeParam = params.get("office") || "";

    if (modeParam === "audit" || modeParam === "cohort" || modeParam === "iso" || modeParam === "advisory") {
      setMode(modeParam);
    } else if (stdParam.toLowerCase().includes("training")) {
      setMode("cohort");
    } else if (stdParam.toLowerCase().includes("iso")) {
      setMode("iso");
    }

    if (trackParam) {
      const matchedTrack = COHORT_TRACKS.find((t) =>
        t.toLowerCase().includes(trackParam.toLowerCase().slice(0, 12))
      );
      if (matchedTrack) setCohortTrack(matchedTrack);
    }

    if (stdParam) {
      const matchedIso = ISO_STANDARDS.find((s) =>
        s.toLowerCase().includes(stdParam.toLowerCase().slice(0, 8))
      );
      if (matchedIso) setSelectedIsos([matchedIso]);
    }

    if (scaleParam) {
      setHeadcount(scaleParam);
    }

    if (officeParam === "riyadh") {
      setOffice("KSA (Riyadh Office)");
    } else if (officeParam === "amsterdam") {
      setOffice("International / Multi-Site");
    }
  }, []);

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const buildStructuredSummary = () => {
    if (mode === "audit") {
      return `Mode: Pre-Inspection Audit | City: ${factoryCity} | Workforce: ${headcount} | Pillars: ${selectedPillars.join(", ") || "Full Scope"}`;
    }
    if (mode === "cohort") {
      return `Mode: Training Cohort | Track: ${cohortTrack} | Participants: ${participants} | Delivery: ${deliveryFormat}`;
    }
    if (mode === "iso") {
      return `Mode: ISO Scoping | Target Standards: ${selectedIsos.join(", ") || "Integrated ISO"} | Workforce: ${headcount}`;
    }
    return `Mode: Regional Advisory Desk | Office: ${office}`;
  };

  const activeMeta = MODE_META[mode];

  const buildMailtoLink = () => {
    const scopeSummary = buildStructuredSummary();
    const subject = encodeURIComponent(`[SBS Globals · ${activeMeta.label}] ${company || name}`);
    const body = encodeURIComponent(
      `${scopeSummary}\nName: ${name}\nOrganization: ${company}\nEmail: ${email}\nPhone: ${phone}\nPreferred Desk: ${office}\n\nDetails:\n${message}`
    );
    return `mailto:${SITE_CONFIG.emails.primary}?subject=${subject}&body=${body}`;
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const structuredScope = buildStructuredSummary();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          email,
          phone,
          standard: structuredScope,
          office,
          message,
          website,
        }),
      });

      const contentType = res.headers.get("content-type") ?? "";
      if (contentType.includes("application/json")) {
        const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
        if (res.ok && data.ok) {
          setStatus("success");
          setFeedback(
            data.message ||
              `Your ${activeMeta.label.toLowerCase()} brief has been received. Our specialist team will respond within 24 hours.`
          );
          toast.success(`${activeMeta.label} submitted`);
          setName("");
          setCompany("");
          setEmail("");
          setPhone("");
          setMessage("");
          return;
        }
        setStatus("fallback");
        setFeedback(
          data.error ||
            "Please send this pre-filled brief directly via email so our consultancy desk receives it immediately."
        );
        return;
      }

      setStatus("fallback");
      setFeedback(
        "Direct server mail relay is temporarily unavailable. Use the button below to dispatch this pre-filled brief immediately."
      );
    } catch {
      setStatus("fallback");
      setFeedback(
        "Could not reach the mail relay right now. Use the pre-filled email button below to reach our advisory desk directly."
      );
    }
  }

  return (
    <div className="bezel-shell">
      <form onSubmit={handleSubmit} className="bezel-core p-6 sm:p-9 space-y-6">
        {/* Specialized 4-Mode Workflow Switcher */}
        <div
          role="tablist"
          aria-label="Select inquiry workflow"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2"
        >
          {(Object.keys(MODE_META) as IntakeMode[]).map((key) => {
            const meta = MODE_META[key];
            const Icon = meta.icon;
            const selected = mode === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setMode(key)}
                className={`btn-pill flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                  selected
                    ? "bg-pine text-white border-pine"
                    : "bg-sage-mist text-ink-muted border-hairline hover:text-ink hover:border-pine/40"
                }`}
              >
                <Icon size={14} />
                <span className="truncate">{meta.label}</span>
              </button>
            );
          })}
        </div>

        <div className="border-b border-hairline pb-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            {activeMeta.heading}
          </h2>
          <p className="text-sm text-ink-muted mt-1">{activeMeta.subtitle}</p>
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="sbs-website">Website</label>
          <input
            id="sbs-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        {/* Mode-Specific Specialized Fields */}
        {mode === "audit" && (
          <div className="p-4 sm:p-5 rounded-xl bg-sage-mist border border-hairline space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sbs-city" className="block text-xs font-semibold text-ink mb-1.5">
                  Factory City / Industrial Zone
                </label>
                <input
                  id="sbs-city"
                  type="text"
                  value={factoryCity}
                  onChange={(e) => setFactoryCity(e.target.value)}
                  placeholder="e.g., Faisalabad / Karachi SITE / Lahore"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-hairline bg-white text-ink"
                />
              </div>
              <div>
                <label htmlFor="sbs-headcount" className="block text-xs font-semibold text-ink mb-1.5">
                  Workforce Scale
                </label>
                <select
                  id="sbs-headcount"
                  value={headcount}
                  onChange={(e) => setHeadcount(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-hairline bg-white text-ink"
                >
                  <option value="Under 250 Workers">Under 250 Workers</option>
                  <option value="250 – 1,000 Workers">250 – 1,000 Workers</option>
                  <option value="1,000+ Workers / Group">1,000+ Workers / Group</option>
                </select>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-ink mb-2">
                Select Inspection Pillars Required:
              </p>
              <div className="flex flex-wrap gap-2">
                {AUDIT_PILLARS.map((pillar) => {
                  const checked = selectedPillars.includes(pillar);
                  return (
                    <button
                      key={pillar}
                      type="button"
                      onClick={() => toggleItem(selectedPillars, pillar, setSelectedPillars)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium border cursor-pointer transition-colors ${
                        checked
                          ? "bg-pine text-white border-pine"
                          : "bg-white text-ink border-hairline hover:border-pine/40"
                      }`}
                    >
                      {pillar}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {mode === "cohort" && (
          <div className="p-4 sm:p-5 rounded-xl bg-sage-mist border border-hairline space-y-4">
            <div>
              <label htmlFor="sbs-track" className="block text-xs font-semibold text-ink mb-1.5">
                Training Curriculum Track
              </label>
              <select
                id="sbs-track"
                value={cohortTrack}
                onChange={(e) => setCohortTrack(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-hairline bg-white text-ink"
              >
                {COHORT_TRACKS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sbs-participants" className="block text-xs font-semibold text-ink mb-1.5">
                  Expected Participants
                </label>
                <select
                  id="sbs-participants"
                  value={participants}
                  onChange={(e) => setParticipants(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-hairline bg-white text-ink"
                >
                  <option value="5 – 14 staff">5 – 14 staff</option>
                  <option value="15 – 25 staff">15 – 25 staff</option>
                  <option value="25 – 60+ (Full Safety Committee)">25 – 60+ (Full Safety Committee)</option>
                </select>
              </div>
              <div>
                <label htmlFor="sbs-delivery" className="block text-xs font-semibold text-ink mb-1.5">
                  Delivery Format
                </label>
                <select
                  id="sbs-delivery"
                  value={deliveryFormat}
                  onChange={(e) => setDeliveryFormat(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-hairline bg-white text-ink"
                >
                  <option value="On-Site at Our Factory">On-Site at Our Factory</option>
                  <option value="Faisalabad / Riyadh Executive Center">Faisalabad / Riyadh Executive Center</option>
                  <option value="Live Instructor-Led Online">Live Instructor-Led Online</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {mode === "iso" && (
          <div className="p-4 sm:p-5 rounded-xl bg-sage-mist border border-hairline space-y-3">
            <p className="text-xs font-semibold text-ink">
              Select Target ISO Management Standards (Multi-Select):
            </p>
            <div className="flex flex-wrap gap-2">
              {ISO_STANDARDS.map((iso) => {
                const checked = selectedIsos.includes(iso);
                return (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => toggleItem(selectedIsos, iso, setSelectedIsos)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium border cursor-pointer transition-colors ${
                      checked
                        ? "bg-pine text-white border-pine"
                        : "bg-white text-ink border-hairline hover:border-pine/40"
                    }`}
                  >
                    {iso}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Core Contact Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="sbs-name" className="block text-xs font-semibold text-ink mb-1.5">
              Full Name *
            </label>
            <input
              id="sbs-name"
              name="name"
              type="text"
              required
              minLength={2}
              maxLength={120}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Tariq Mahmood"
              className="w-full px-4 py-3 text-sm rounded-xl border border-hairline bg-sage-mist/45 text-ink placeholder:text-ink-muted/60 focus:border-pine focus:bg-white"
            />
          </div>

          <div>
            <label htmlFor="sbs-company" className="block text-xs font-semibold text-ink mb-1.5">
              Organization / Factory Name *
            </label>
            <input
              id="sbs-company"
              name="company"
              type="text"
              required
              minLength={2}
              maxLength={160}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g., Crescent Apparels (Pvt.) Ltd."
              className="w-full px-4 py-3 text-sm rounded-xl border border-hairline bg-sage-mist/45 text-ink placeholder:text-ink-muted/60 focus:border-pine focus:bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="sbs-email" className="block text-xs font-semibold text-ink mb-1.5">
              Business Email *
            </label>
            <input
              id="sbs-email"
              name="email"
              type="email"
              required
              maxLength={160}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full px-4 py-3 text-sm rounded-xl border border-hairline bg-sage-mist/45 text-ink placeholder:text-ink-muted/60 focus:border-pine focus:bg-white"
            />
          </div>

          <div>
            <label htmlFor="sbs-phone" className="block text-xs font-semibold text-ink mb-1.5">
              Phone / WhatsApp
            </label>
            <input
              id="sbs-phone"
              name="phone"
              type="tel"
              maxLength={50}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+92-300-0000000"
              className="w-full px-4 py-3 text-sm rounded-xl border border-hairline bg-sage-mist/45 text-ink placeholder:text-ink-muted/60 focus:border-pine focus:bg-white"
            />
          </div>

          <div>
            <label htmlFor="sbs-office" className="block text-xs font-semibold text-ink mb-1.5">
              Regional Desk
            </label>
            <select
              id="sbs-office"
              name="office"
              value={office}
              onChange={(e) => setOffice(e.target.value)}
              className="w-full px-4 py-3 text-sm rounded-xl border border-hairline bg-sage-mist/45 text-ink focus:border-pine focus:bg-white"
            >
              <option value="Pakistan (Faisalabad HQ)">Faisalabad HQ (Pakistan)</option>
              <option value="KSA (Riyadh Office)">Riyadh Office (Saudi Arabia)</option>
              <option value="International / Multi-Site">International / Multi-Site</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="sbs-message" className="block text-xs font-semibold text-ink mb-1.5">
            Project Notes, Deadlines or Current CAP Status *
          </label>
          <textarea
            id="sbs-message"
            name="message"
            required
            minLength={10}
            maxLength={3000}
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your preferred schedule, audit deadline, or specific buyer compliance questions..."
            className="w-full px-4 py-3 text-sm rounded-xl border border-hairline bg-sage-mist/45 text-ink placeholder:text-ink-muted/60 focus:border-pine focus:bg-white resize-y"
          />
        </div>

        {status === "success" && (
          <div
            role="status"
            className="flex items-start gap-2.5 p-4 rounded-xl border border-viridian/30 bg-mint-soft text-sm text-ink"
          >
            <CheckCircle2 size={18} className="text-pine shrink-0 mt-0.5" />
            <span>{feedback}</span>
          </div>
        )}

        {status === "fallback" && (
          <div
            role="alert"
            className="space-y-3 p-4 rounded-xl border border-amber-300 bg-amber-50 text-sm text-ink"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle size={18} className="text-amber-700 shrink-0 mt-0.5" />
              <span>{feedback}</span>
            </div>
            <a
              href={buildMailtoLink()}
              className="btn-pill inline-flex items-center gap-2 bg-pine text-white text-xs font-semibold px-4 py-2.5 rounded-md"
            >
              <Mail size={14} />
              Send Pre-Filled Email to {SITE_CONFIG.emails.primary}
            </a>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <p className="text-xs text-ink-muted">
            All inquiries are kept confidential · NDA available on request · Response within 24 hours.
          </p>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="btn-pill inline-flex items-center justify-center gap-2.5 bg-pine hover:bg-pine-hover disabled:opacity-60 text-white text-sm font-semibold px-8 py-3.5 rounded-md cursor-pointer whitespace-nowrap shrink-0"
          >
            <Send size={15} />
            <span>{status === "submitting" ? "Submitting..." : "Submit"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
