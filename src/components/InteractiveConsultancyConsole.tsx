"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Clock, ShieldCheck } from "lucide-react";

interface ConsoleTab {
  id: string;
  label: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  turnaround: string;
  coverage: string;
  checkpoints: string[];
  href: string;
  ctaLabel: string;
}

const CONSOLE_TABS: ConsoleTab[] = [
  {
    id: "international-accord",
    label: "International Accord",
    headline: "International Accord & Pakistan Accord Consultancy",
    summary:
      "On-site technical audits, remediation planning, and Corrective Action Plan (CAP) closure for garment and textile factories inspected under the International Accord.",
    image: "/images/pillar-structural-safety.jpg",
    imageAlt: "Industrial structural and safety engineers evaluating factory compliance",
    turnaround: "8 – 16 Weeks",
    coverage: "Fire · Electrical · Structural · Boiler",
    checkpoints: [
      "Pre-inspection gap audits across fire doors, egress, SLD wiring, DEAs, and boilers",
      "Timebound CAP remediation management with photographic verification dossiers",
      "8-module Safety Committee training, All Employee Meetings & OSH grievance readiness",
    ],
    href: "/international-accord/",
    ctaLabel: "Explore International Accord",
  },
  {
    id: "social-esg",
    label: "Social & ESG",
    headline: "Social Compliance, HRDD & ESG Readiness",
    summary:
      "Practical consultancy helping exporters and factories meet international buyer labor, environmental, and building safety requirements ahead of APSCA social audits.",
    image: "/images/esg-compliance-advisory.jpg",
    imageAlt: "ESG sustainability and social compliance advisory workspace",
    turnaround: "6 – 12 Weeks",
    coverage: "HRDD · GRI ESG · FEBS · Sourcing",
    checkpoints: [
      "Human Rights Due Diligence (HRDD), payroll transparency & APSCA mock audits",
      "GRI sustainability reporting frameworks and Scope 1 & 2 carbon baselines",
      "Fire, Electrical & Building Safety (FEBS) closure and ethical sourcing vetting",
    ],
    href: "/social-esg/",
    ctaLabel: "Explore Social & ESG Scope",
  },
  {
    id: "iso-systems",
    label: "ISO Management Systems",
    headline: "Integrated ISO 9001, 14001, 45001 & 50001 Systems",
    summary:
      "Practical ISO management systems built around your daily factory and office operations—covering manufacturing, textiles, chemicals, medical devices, and corporate services.",
    image: "/images/hero-factory-audit.jpg",
    imageAlt: "Quality and industrial engineering review inside a modern facility",
    turnaround: "8 – 14 Weeks",
    coverage: "ISO 9001 · 14001 · 45001 · 50001 · 27001",
    checkpoints: [
      "Process mapping, risk registers, and legal compliance checklists without unnecessary paperwork",
      "Energy baselines (ISO 50001), ISMS Annex A (ISO 27001), HACCP & FSC readiness",
      "Full internal audit execution and certification stage accompaniment",
    ],
    href: "/services/",
    ctaLabel: "View ISO & Services",
  },
  {
    id: "training-monitoring",
    label: "Training & Monitoring",
    headline: "Capacity Building & Supply Chain Monitoring",
    summary:
      "Practical Lead Auditor, Internal Auditor, EHS engineering clinics, and second-party ethical supplier monitoring across Pakistan and Saudi Arabia.",
    image: "/images/training-workshop.jpg",
    imageAlt: "Corporate compliance and safety training workshop",
    turnaround: "1 – 5 Day Cohorts",
    coverage: "Pakistan & Saudi Arabia",
    checkpoints: [
      "ISO Lead Auditor, Internal Auditor & FEBS technical engineering workshops",
      "Dialogue-based action learning uniting supervisors and production floor teams",
      "Independent second-party social, chemical, and environmental vendor audits",
    ],
    href: "/training/",
    ctaLabel: "Explore Training Academy",
  },
];

export function InteractiveConsultancyConsole() {
  const [activeId, setActiveId] = useState<string>(CONSOLE_TABS[0].id);
  const current = CONSOLE_TABS.find((t) => t.id === activeId) ?? CONSOLE_TABS[0];

  return (
    <div className="w-full space-y-5">
      {/* Clean Architectural Tab Strip (Zero Pill Spam) */}
      <div
        role="tablist"
        aria-label="SBS Globals consultancy practices"
        className="grid grid-cols-2 lg:grid-cols-4 gap-2 border-b border-hairline pb-4"
      >
        {CONSOLE_TABS.map((tab) => {
          const isActive = tab.id === current.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              className={`px-4 py-3 rounded-md text-xs sm:text-sm font-semibold border transition-colors cursor-pointer text-left ${
                isActive
                  ? "bg-pine text-white border-pine"
                  : "bg-sage-mist text-ink-muted border-hairline hover:text-ink hover:border-pine/40"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Crisp Architectural Panel */}
      <div className="rounded-xl bg-white border border-hairline p-6 sm:p-9 md:p-10 min-h-[420px] flex items-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full text-left"
          >
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              <h3 className="text-2xl sm:text-3xl font-bold text-ink leading-tight">
                {current.headline}
              </h3>
              <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                {current.summary}
              </p>

              <ul className="space-y-3 pt-1">
                {current.checkpoints.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-3 text-xs sm:text-sm text-ink leading-relaxed"
                  >
                    <CheckCircle2
                      size={16}
                      strokeWidth={1.8}
                      className="text-viridian shrink-0 mt-0.5"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-pine" />
                  Typical timeline:{" "}
                  <strong className="text-ink font-semibold">{current.turnaround}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-pine" />
                  Scope: <strong className="text-ink font-semibold">{current.coverage}</strong>
                </span>
              </div>
            </div>

            {/* Right Framed Editorial Photography + Action */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-sage-mist border border-hairline">
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  width={1200}
                  height={900}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex">
                <Link
                  href={current.href}
                  className="btn-pill w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-pine hover:bg-pine-hover text-white text-xs font-semibold"
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
