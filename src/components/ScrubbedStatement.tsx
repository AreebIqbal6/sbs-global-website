"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface StatementSegment {
  text: string;
  accent?: boolean;
}

const SEGMENTS: StatementSegment[] = [
  { text: "We" },
  { text: "prepare" },
  { text: "factories" },
  { text: "for" },
  { text: "International", accent: true },
  { text: "Accord,", accent: true },
  { text: "HRDD & ESG,", accent: true },
  { text: "and" },
  { text: "ISO" },
  { text: "scrutiny" },
  { text: "on" },
  { text: "the" },
  { text: "shop" },
  { text: "floor" },
  { text: "—" },
  { text: "engineering" },
  { text: "real" },
  { text: "CAP" },
  { text: "closure" },
  { text: "with" },
  { text: "zero", accent: true },
  { text: "conflict", accent: true },
  { text: "of", accent: true },
  { text: "interest.", accent: true },
];

/**
 * 60fps GPU-composited GSAP ScrollTrigger scrubbed editorial manifesto.
 * Animates opacity only (pure compositor layer, zero style/paint thrashing per frame).
 */
export function ScrubbedStatement() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const words = sectionRef.current?.querySelectorAll<HTMLElement>("[data-scrub-word]");
      if (!words || words.length === 0) return;

      if (prefersReduced) {
        words.forEach((word) => {
          word.style.opacity = "1";
        });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 84%",
          end: "bottom 50%",
          scrub: 0.4,
        },
      });

      tl.fromTo(
        words,
        { opacity: 0.25 },
        {
          opacity: 1,
          stagger: 0.04,
          duration: 0.35,
          ease: "none",
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <div ref={sectionRef} className="max-w-5xl mx-auto text-left sm:text-center">
      <p className="font-display text-[clamp(1.75rem,4.1vw,3.35rem)] font-bold leading-[1.14] tracking-[-0.03em]">
        {SEGMENTS.map((seg, i) => (
          <span
            key={`${seg.text}-${i}`}
            data-scrub-word="true"
            className={`inline-block mr-[0.26em] will-change-[opacity] ${
              seg.accent ? "text-pine" : "text-ink"
            }`}
          >
            {seg.text}
          </span>
        ))}
      </p>
    </div>
  );
}
