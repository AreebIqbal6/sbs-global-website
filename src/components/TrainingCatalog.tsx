"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { TRAINING_PROGRAMS, type TrainingProgram } from "@/data/sbs-data";
import { SpotlightCard } from "@/components/SpotlightCard";

const LEVELS: Array<"All" | TrainingProgram["level"]> = [
  "All",
  "Technical Safety",
  "Executive & ESG",
  "Lead Auditor",
  "Internal Auditor",
];

export function TrainingCatalog() {
  const [selectedLevel, setSelectedLevel] = useState<"All" | TrainingProgram["level"]>("All");

  const filtered =
    selectedLevel === "All"
      ? TRAINING_PROGRAMS
      : TRAINING_PROGRAMS.filter((p) => p.level === selectedLevel);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter training tracks">
        {LEVELS.map((level) => {
          const active = level === selectedLevel;
          return (
            <button
              key={level}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedLevel(level)}
              className={`btn-pill px-5 py-2.5 rounded-full text-xs font-semibold border cursor-pointer ${
                active
                  ? "bg-pine text-white border-pine"
                  : "bg-white text-ink-muted border-hairline hover:border-pine/40 hover:text-ink"
              }`}
            >
              {level}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-6">
        {filtered.map((course) => (
          <SpotlightCard
            key={course.code}
            innerClassName="p-7 sm:p-8 flex flex-col justify-between gap-6 h-full"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-mint-soft text-pine font-semibold">
                  {course.level}
                </span>
                <span className="inline-flex items-center gap-1.5 text-ink-muted font-medium">
                  <Clock size={14} className="text-viridian" />
                  {course.duration}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-ink leading-snug">
                {course.title}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">{course.focus}</p>
              <ul className="space-y-2.5 pt-3 border-t border-hairline">
                {course.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 size={16} className="text-viridian shrink-0 mt-0.5" />
                    <span className="leading-snug">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-hairline flex items-center justify-between">
              <span className="text-xs text-ink-muted">On-site &amp; Executive Cohorts</span>
              <Link
                href={`/contact/?mode=cohort&track=${encodeURIComponent(course.title)}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-pine hover:underline underline-offset-4"
              >
                <span>Reserve cohort</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
