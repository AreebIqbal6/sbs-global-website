"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { SCOPE_PROFILES } from "@/data/sbs-data";

const WORKFORCE_TIERS = [
  { id: "small", label: "Under 250 Workers", track: "Single-Site Track" },
  { id: "mid", label: "250 – 1,000 Workers", track: "Multi-Department Industrial Track" },
  { id: "enterprise", label: "1,000+ Workers / Group", track: "Vertically Integrated Group Track" },
] as const;

export function ReadinessScopeFinder() {
  const [selectedId, setSelectedId] = useState<string>(SCOPE_PROFILES[0].id);
  const [tierId, setTierId] = useState<string>(WORKFORCE_TIERS[1].id);

  const activeProfile =
    SCOPE_PROFILES.find((item) => item.id === selectedId) ?? SCOPE_PROFILES[0];
  const activeTier =
    WORKFORCE_TIERS.find((item) => item.id === tierId) ?? WORKFORCE_TIERS[1];

  const targetMode = activeProfile.id === "iso" ? "iso" : "audit";
  const contactHref = `/contact/?mode=${targetMode}&standard=${encodeURIComponent(activeProfile.label)}&scale=${encodeURIComponent(activeTier.label)}`;

  return (
    <div className="rounded-xl border border-hairline bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      {/* Left Interactive Controls */}
      <div className="lg:col-span-5 p-6 sm:p-8 lg:p-9 bg-sage-mist border-b lg:border-b-0 lg:border-r border-hairline space-y-7">
        <div className="space-y-2">
          <h3 className="text-2xl sm:text-3xl font-bold text-ink leading-tight">
            Configure your compliance roadmap
          </h3>
          <p className="text-sm text-ink-muted leading-relaxed">
            Choose your target standard and facility scale to preview typical SBS Globals phases
            and deliverables.
          </p>
        </div>

        <div className="space-y-2.5" role="radiogroup" aria-label="Target Compliance Standard">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted">
            Target standard
          </p>
          <div className="space-y-2">
            {SCOPE_PROFILES.map((profile) => {
              const selected = profile.id === activeProfile.id;
              return (
                <button
                  key={profile.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setSelectedId(profile.id)}
                  className={`btn-pill w-full text-left px-4 py-3.5 rounded-md border text-sm font-semibold cursor-pointer ${
                    selected
                      ? "bg-pine text-white border-pine"
                      : "bg-white text-ink border-hairline hover:border-pine/40"
                  }`}
                >
                  {profile.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5" role="radiogroup" aria-label="Facility Workforce Scale">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted">
            Facility scale
          </p>
          <div className="flex flex-wrap gap-2">
            {WORKFORCE_TIERS.map((tier) => {
              const selected = tier.id === activeTier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setTierId(tier.id)}
                  className={`btn-pill px-3.5 py-2 rounded-md text-xs font-semibold border cursor-pointer ${
                    selected
                      ? "bg-ink text-white border-ink"
                      : "bg-white text-ink-muted border-hairline hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  {tier.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Live Output Panel */}
      <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 bg-white">
        <div className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-hairline">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-viridian">
                {activeTier.track}
              </p>
              <h4 className="text-2xl sm:text-3xl font-bold text-ink mt-1">
                {activeProfile.label}
              </h4>
            </div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-sage-mist border border-hairline text-pine text-xs font-mono font-semibold">
              <Clock size={14} />
              <span>{activeProfile.timelineWeeks}</span>
            </span>
          </div>

          <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
            {activeProfile.focusSummary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h5 className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted">
                Execution phases
              </h5>
              <ol className="space-y-2.5">
                {activeProfile.phases.map((phase, idx) => (
                  <li
                    key={phase}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted leading-relaxed"
                  >
                    <span className="tabular-nums w-6 h-6 rounded bg-mint-soft text-pine text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{phase}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-3">
              <h5 className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted">
                Key consultancy deliverables
              </h5>
              <ul className="space-y-2.5">
                {activeProfile.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink leading-relaxed"
                  >
                    <CheckCircle2 size={15} className="text-viridian shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link
            href={activeProfile.recommendedRoute}
            className="text-sm font-semibold text-pine hover:underline underline-offset-4"
          >
            Read full practice overview
          </Link>
          <Link
            href={contactHref}
            className="btn-pill inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-pine hover:bg-pine-hover text-white text-xs sm:text-sm font-semibold"
          >
            <span>Request proposal for this scope</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
