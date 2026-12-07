"use client";

import React, { useRef, useCallback } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  spotlightColor?: string;
}

/**
 * Zero-re-render GPU spotlight card.
 * - Updates cursor coordinates via CSS custom properties directly on DOM (60fps, zero React re-renders).
 * - Applies `innerClassName` directly onto the children container so CSS Grid / Flex layouts
 *   (e.g. lg:grid-cols-12 in Social/ESG, Services, International Accord) span full width cleanly.
 */
export function SpotlightCard({
  children,
  className = "",
  innerClassName = "",
  spotlightColor = "rgba(21, 128, 82, 0.085)",
  ...props
}: SpotlightCardProps) {
  const coreRef = useRef<HTMLDivElement>(null);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = coreRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div
      onMouseMove={onMove}
      className={`bezel-shell group relative h-full w-full transition-[border-color,box-shadow] duration-300 ${className}`}
      {...props}
    >
      <div
        ref={coreRef}
        className="bezel-core relative h-full w-full overflow-hidden transition-shadow duration-300 group-hover:shadow-[0_20px_48px_-20px_rgba(7,46,30,0.14)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 48%)`,
          }}
        />
        <div className={`relative z-10 h-full w-full ${innerClassName}`}>{children}</div>
      </div>
    </div>
  );
}
