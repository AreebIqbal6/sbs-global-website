"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

interface AnimatedMetricProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

const DIGIT_STRIP = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
];

/**
 * Viewport-gated, slow digit-by-digit mechanical odometer counter.
 * Each digit column spins vertically through 0..9 and locks sequentially
 * over 2.2s-2.9s ONLY once scrolled into the user's viewport.
 */
export function AnimatedMetric({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: AnimatedMetricProps) {
  const hostRef = useRef<HTMLSpanElement>(null);
  const [entered, setEntered] = useState(false);
  const [reduced, setReduced] = useState(false);

  const formatted = useMemo(() => value.toLocaleString("en-US"), [value]);
  const chars = useMemo(() => formatted.split(""), [formatted]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setReduced(true);
      setEntered(true);
      return;
    }

    const node = hostRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          window.requestAnimationFrame(() => {
            setEntered(true);
          });
          observer.disconnect();
        }
      },
      {
        threshold: 0.4,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  let digitRank = 0;

  return (
    <span
      ref={hostRef}
      data-animated-metric="true"
      data-entered={entered ? "true" : "false"}
      data-target={String(value)}
      className={`tabular-nums inline-flex items-baseline leading-none ${className}`}
    >
      <span className="sr-only">
        {prefix}
        {formatted}
        {suffix}
      </span>

      <span aria-hidden="true" className="inline-flex items-baseline">
        {prefix && <span>{prefix}</span>}

        {chars.map((char, idx) => {
          const isDigit = char >= "0" && char <= "9";
          if (!isDigit) {
            return (
              <span key={`sep-${idx}`} className="inline-block">
                {char}
              </span>
            );
          }

          const targetDigit = Number(char);
          const colIndex = digitRank++;
          // Use second lap (10 + digit) for trailing/low digits so every column visibly rolls through digits
          const stopIndex = targetDigit <= 3 && colIndex > 0 ? 10 + targetDigit : 10 + targetDigit;
          const activeStep = entered ? stopIndex : 0;
          const durationMs = reduced ? 0 : 2100 + colIndex * 260;
          const delayMs = reduced ? 0 : colIndex * 160;

          return (
            <span
              key={`digit-${idx}`}
              className="relative inline-block h-[1.08em] overflow-hidden align-baseline"
              style={{ width: "0.62em" }}
            >
              <span
                className="flex flex-col items-center will-change-transform"
                style={{
                  transform: `translate3d(0, -${activeStep * 1.08}em, 0)`,
                  transition: reduced
                    ? "none"
                    : `transform ${durationMs}ms cubic-bezier(0.16, 1, 0.22, 1) ${delayMs}ms`,
                }}
              >
                {DIGIT_STRIP.map((d, sIdx) => (
                  <span
                    key={sIdx}
                    className="flex items-center justify-center h-[1.08em] leading-none"
                  >
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}

        {suffix && <span className="whitespace-pre">{suffix}</span>}
      </span>
    </span>
  );
}
