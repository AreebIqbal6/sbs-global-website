"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";

interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.question}
            className="rounded-3xl border border-hairline bg-white px-6 sm:px-7 py-5 transition-[border-color,box-shadow] duration-200 hover:border-pine/30"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="font-display text-base sm:text-lg font-semibold text-ink leading-snug">
                {item.question}
              </span>
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-[transform,background-color,color] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isOpen
                    ? "rotate-45 bg-pine text-white"
                    : "bg-sage-mist text-pine"
                }`}
              >
                <Plus size={16} strokeWidth={2} />
              </span>
            </button>
            <div
              className="grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                opacity: isOpen ? 1 : 0,
              }}
            >
              <div className="overflow-hidden">
                <p className="pt-4 pr-8 text-sm sm:text-[15px] leading-relaxed text-ink-muted">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
