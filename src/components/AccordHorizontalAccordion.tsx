"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ACCORD_DATA } from "@/data/sbs-data";

const PILLAR_VISUALS = [
  {
    shortTitle: "Fire Safety",
    shortBadge: "01 · Fire",
    discipline: "01 · Life Safety & Egress",
    image: "/images/pillar-fire-safety.jpg",
    alt: "Industrial fire prevention and suppression safety infrastructure",
  },
  {
    shortTitle: "Electrical & SLD",
    shortBadge: "02 · Electrical",
    discipline: "02 · Power & Thermography",
    image: "/images/pillar-electrical-safety.jpg",
    alt: "Industrial electrical switchgear and thermographic inspection",
  },
  {
    shortTitle: "Structural Safety",
    shortBadge: "03 · Structural",
    discipline: "03 · DEA & Load Management",
    image: "/images/pillar-structural-safety.jpg",
    alt: "Factory structural load-bearing engineering assessment",
  },
  {
    shortTitle: "Boiler Safety",
    shortBadge: "04 · Boiler",
    discipline: "04 · Pressure & Instrumentation",
    image: "/images/pillar-boiler-safety.jpg",
    alt: "Industrial steam boiler and pressure vessel instrumentation",
  },
] as const;

/**
 * Silky 60fps horizontal accordion with zero text reflow and zero overlap ghosting:
 * - Expanded content uses a fixed pixel width (`w-[480px] xl:w-[540px]`, NO `max-w-full`)
 *   clipped cleanly by the card so lines NEVER re-wrap or jump vertically while widening/narrowing.
 * - Asymmetric Apple/Emil-Kowalski timing: outgoing text fades out rapidly (110–130ms, delay 0)
 *   before incoming text glides in cleanly once the panel reaches resting width (delay 190ms).
 * - Debounced hover intent prevents jitter when sweeping the cursor across slices.
 */
export function AccordHorizontalAccordion() {
  const [activeIdx, setActiveIdx] = useState(0);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleHoverIntent = (idx: number) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setActiveIdx(idx);
    }, 75);
  };

  const handleHoverCancel = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Desktop Silky Horizontal Accordion */}
      <div className="hidden lg:flex gap-3.5 h-[500px] w-full">
        {ACCORD_DATA.engineeringPillars.map((pillar, idx) => {
          const visual = PILLAR_VISUALS[idx];
          const expanded = idx === activeIdx;

          return (
            <div
              key={pillar.code}
              onMouseEnter={() => handleHoverIntent(idx)}
              onMouseLeave={handleHoverCancel}
              onClick={() => {
                handleHoverCancel();
                setActiveIdx(idx);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveIdx(idx);
                }
              }}
              aria-expanded={expanded}
              className={`relative rounded-2xl overflow-hidden cursor-pointer border border-white/15 transition-[flex-grow] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[flex-grow] ${
                expanded ? "flex-[3.25]" : "flex-[1]"
              }`}
            >
              <img
                src={visual.image}
                alt={visual.alt}
                width={1200}
                height={800}
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[640ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                  expanded ? "scale-100" : "scale-[1.06]"
                }`}
              />
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  expanded
                    ? "bg-gradient-to-t from-[#061810]/95 via-[#061810]/62 to-[#061810]/22"
                    : "bg-gradient-to-t from-[#061810]/92 via-[#061810]/55 to-[#061810]/32"
                }`}
              />

              {/* Slice Content */}
              <div className="relative z-10 h-full p-6 xl:p-7 flex flex-col justify-between text-white overflow-hidden">
                {/* Top Header Row — zero-snap badge crossfade + crisp delayed CTA */}
                <div className="flex items-center justify-between gap-3">
                  <div className="relative h-8 flex items-center">
                    <span
                      aria-hidden={!expanded}
                      className={`inline-flex items-center px-3 py-1.5 rounded-md bg-[#061810]/85 border border-white/20 text-[11px] font-mono text-emerald-200 whitespace-nowrap transition-opacity ${
                        expanded
                          ? "opacity-100 duration-250 delay-[160ms]"
                          : "opacity-0 duration-100 delay-0 pointer-events-none"
                      }`}
                    >
                      {visual.discipline}
                    </span>
                    <span
                      aria-hidden={expanded}
                      className={`absolute left-0 top-1/2 -translate-y-1/2 inline-flex items-center px-3 py-1.5 rounded-md bg-[#061810]/85 border border-white/20 text-[11px] font-mono text-emerald-200 whitespace-nowrap transition-opacity ${
                        expanded
                          ? "opacity-0 duration-100 delay-0 pointer-events-none"
                          : "opacity-100 duration-250 delay-[180ms]"
                      }`}
                    >
                      {visual.shortBadge}
                    </span>
                  </div>

                  <Link
                    href="/international-accord/"
                    onClick={(e) => e.stopPropagation()}
                    tabIndex={expanded ? 0 : -1}
                    aria-hidden={!expanded}
                    className={`btn-pill inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-white text-[#071A12] text-xs font-semibold hover:bg-mint-soft shrink-0 whitespace-nowrap transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      expanded
                        ? "opacity-100 translate-y-0 duration-300 delay-[200ms] pointer-events-auto"
                        : "opacity-0 -translate-y-1 duration-100 delay-0 pointer-events-none"
                    }`}
                  >
                    <span>View full details</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>

                {/* Bottom Copy Stage — Fixed Pixel Widths Eliminate ALL Text Reflow/Wrap Jumping */}
                <div className="relative h-[250px] overflow-hidden">
                  {/* Expanded Panel Copy: strictly locked width (NO max-w-full!) */}
                  <div
                    aria-hidden={!expanded}
                    className={`absolute left-0 bottom-0 w-[480px] xl:w-[540px] space-y-4 ${
                      expanded ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  >
                    <h3
                      className={`text-[1.75rem] xl:text-3xl font-bold leading-tight tracking-[-0.025em] transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                        expanded
                          ? "opacity-100 translate-y-0 duration-[320ms] delay-[180ms]"
                          : "opacity-0 translate-y-2 duration-[110ms] delay-0"
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={`text-sm text-emerald-50/90 leading-relaxed transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                        expanded
                          ? "opacity-100 translate-y-0 duration-[320ms] delay-[220ms]"
                          : "opacity-0 translate-y-2 duration-[110ms] delay-0"
                      }`}
                    >
                      {pillar.summary}
                    </p>
                    <ul
                      className={`grid grid-cols-1 gap-2 pt-3 border-t border-white/15 transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                        expanded
                          ? "opacity-100 translate-y-0 duration-[340ms] delay-[260ms]"
                          : "opacity-0 translate-y-2 duration-[110ms] delay-0"
                      }`}
                    >
                      {pillar.deliverables.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs text-emerald-50/95 leading-snug"
                        >
                          <CheckCircle2
                            size={14}
                            className="text-emerald-300 shrink-0 mt-0.5"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Collapsed Slice Label: fits cleanly inside collapsed slice inner width with zero edge clipping */}
                  <div
                    aria-hidden={expanded}
                    className={`absolute left-0 bottom-0 w-[132px] xl:w-[144px] space-y-1.5 transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                      expanded
                        ? "opacity-0 translate-y-1 duration-[90ms] delay-0 pointer-events-none"
                        : "opacity-100 translate-y-0 duration-[280ms] delay-[200ms] pointer-events-auto"
                    }`}
                  >
                    <h3 className="text-lg xl:text-xl font-bold leading-snug">
                      {visual.shortTitle}
                    </h3>
                    <p className="text-xs text-emerald-200/80">View details</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Clean Vertical Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr lg:hidden gap-5">
        {ACCORD_DATA.engineeringPillars.map((pillar, idx) => {
          const visual = PILLAR_VISUALS[idx];
          return (
            <article
              key={pillar.code}
              className="rounded-xl bg-white border border-hairline overflow-hidden h-full flex flex-col"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={visual.image}
                  alt={visual.alt}
                  width={1200}
                  height={800}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071A12]/85 via-[#071A12]/25 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 space-y-1 text-white">
                  <span className="inline-block text-[11px] font-mono text-emerald-200">
                    {visual.discipline}
                  </span>
                  <h3 className="text-lg font-bold leading-snug">{visual.shortTitle}</h3>
                </div>
              </div>
              <div className="p-5 space-y-3">
                <p className="text-sm text-ink-muted leading-relaxed">{pillar.summary}</p>
                <ul className="space-y-2 pt-2 border-t border-hairline">
                  {pillar.deliverables.slice(0, 2).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-ink">
                      <CheckCircle2 size={14} className="text-viridian shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
