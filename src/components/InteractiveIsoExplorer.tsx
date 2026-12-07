"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ISO_MATRIX } from "@/data/sbs-data";

interface InteractiveIsoExplorerProps {
  variant?: "light" | "frosted";
}

/**
 * Interactive ISO & Sectoral Standards explorer.
 * Supports crisp architectural light mode and high-contrast frosted WebGL glass mode.
 */
export function InteractiveIsoExplorer({ variant = "light" }: InteractiveIsoExplorerProps) {
  const [selectedCode, setSelectedCode] = useState<string>(ISO_MATRIX[0].code);
  const current = ISO_MATRIX.find((iso) => iso.code === selectedCode) ?? ISO_MATRIX[0];
  const frosted = variant === "frosted";

  return (
    <div className="flex flex-col justify-between h-full gap-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <h3
            className={`text-2xl sm:text-3xl font-bold ${
              frosted ? "text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.65)]" : "text-ink"
            }`}
          >
            ISO &amp; Sectoral Management Systems
          </h3>
          <p
            className={`text-sm sm:text-[15px] leading-relaxed max-w-xl ${
              frosted ? "text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.65)]" : "text-ink-muted"
            }`}
          >
            Select any standard below to inspect SBS Globals&apos; implementation scope, target
            sectors, and certification readiness pathway.
          </p>
        </div>

        {/* Clean Architectural Rectangular Standard Selector */}
        <div
          role="tablist"
          aria-label="ISO Management System Standards"
          className="flex flex-wrap gap-2 pt-1"
        >
          {ISO_MATRIX.map((iso) => {
            const isSelected = iso.code === current.code;
            return (
              <button
                key={iso.code}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCode(iso.code)}
                className={`btn-pill px-3.5 py-2 rounded-md text-xs font-semibold cursor-pointer border ${
                  frosted
                    ? isSelected
                      ? "bg-white text-[#071A12] border-white"
                      : "bg-[#071A12]/55 text-white/95 border-white/25 hover:bg-[#071A12]/80 hover:border-white/50"
                    : isSelected
                    ? "bg-pine text-white border-pine"
                    : "bg-sage-mist text-ink border-hairline hover:border-pine/40 hover:text-pine"
                }`}
              >
                {iso.code}
              </button>
            );
          })}
        </div>

        {/* Live Standard Scope Readout — Strictly locked height (zero layout jump or glass resize) */}
        <div
          className={`rounded-lg border p-5 h-[164px] flex items-center overflow-hidden ${
            frosted
              ? "bg-[#061810]/65 border-white/20 text-white"
              : "bg-sage-mist border-hairline"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.code}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2 w-full"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className={`text-lg font-bold ${frosted ? "text-white" : "text-ink"}`}>
                  {current.name}
                </p>
                <span
                  className={`text-[11px] font-mono font-medium ${
                    frosted ? "text-emerald-200" : "text-pine"
                  }`}
                >
                  {current.sector}
                </span>
              </div>
              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  frosted ? "text-emerald-50/90" : "text-ink-muted"
                }`}
              >
                {current.scope}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div
        className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
          frosted ? "border-white/20" : "border-hairline"
        }`}
      >
        <Link
          href={`/contact/?mode=iso&standard=${encodeURIComponent(current.code)}`}
          className={
            frosted
              ? "inline-flex items-center px-3.5 py-2 rounded-md bg-[#072E1E]/90 hover:bg-[#072E1E] text-white text-xs font-semibold shadow-sm transition-colors"
              : "text-xs font-semibold underline underline-offset-4 text-viridian hover:text-pine"
          }
        >
          Scope {current.code} implementation
        </Link>
        <Link
          href="/services/"
          className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline underline-offset-4 ${
            frosted
              ? "text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.85)]"
              : "text-pine"
          }`}
        >
          <span>Explore all standards</span>
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </div>
  );
}
