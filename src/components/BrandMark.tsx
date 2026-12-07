import React from "react";

interface BrandMarkProps {
  compact?: boolean;
  inverted?: boolean;
}

/**
 * Official SBS Globals logo sourced directly from sbsglobals.com (enlarged for crisp executive presence).
 */
export function BrandMark({ compact = false, inverted = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <img
        src="/images/sbs-logo.png"
        alt="SBS Globals"
        width={600}
        height={416}
        className={`w-auto object-contain transition-[height] duration-200 ${
          compact ? "h-12 sm:h-[52px]" : "h-14 sm:h-[60px]"
        } ${inverted ? "brightness-0 invert" : ""}`}
      />
    </span>
  );
}
