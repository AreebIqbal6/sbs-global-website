"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { initFastLiquidGlass, type FastLiquidGlassInstance } from "@/lib/initFastLiquidGlass";

/**
 * Exact "Frosted Glass" preset (#glass-fp2) from https://liquid-glass.ybouane.com/
 * — NO drag/floating mode. Inherits @ybouane/liquidglass DEFAULTS (refraction 0.69,
 * chromAberration 0.05, edgeHighlight 0.05, specular 0.0, fresnel 1.0, brightness 0.0,
 * shadowOpacity 0.30) with blurAmount: 0.5 across every glass surface.
 */
const TITLE_FROSTED_CONFIG = JSON.stringify({
  floating: false,
  cornerRadius: 28,
  zRadius: 28,
  blurAmount: 0.5,
});

const PRIMARY_BTN_FROSTED = JSON.stringify({
  floating: false,
  button: true,
  cornerRadius: 28,
  zRadius: 24,
  blurAmount: 0.5,
});

const SECONDARY_BTN_FROSTED = JSON.stringify({
  floating: false,
  button: true,
  cornerRadius: 28,
  zRadius: 24,
  blurAmount: 0.5,
});

const CARD_FROSTED_CONFIG = JSON.stringify({
  floating: false,
  button: true,
  cornerRadius: 24,
  zRadius: 24,
  blurAmount: 0.5,
});

const HERO_SLIDES = [
  {
    id: "campus",
    label: "Headquarters",
    src: "/images/hero-liquid-backdrop.jpg",
    alt: "Modern glass facade representing SBS Globals regional offices",
  },
  {
    id: "audit",
    label: "Factory Audits",
    src: "/images/hero-factory-audit.jpg",
    alt: "Industrial compliance engineer reviewing facility technical systems",
  },
  {
    id: "standards",
    label: "Corporate Offices",
    src: "/images/bg-advisory-architecture.jpg",
    alt: "Modern glass consultancy workspace",
  },
] as const;

const PRACTICE_CARDS = [
  {
    id: "sbs-glass-p1",
    code: "Service 01",
    title: "International Accord",
    desc: "Fire, electrical, structural, and boiler safety readiness plus Corrective Action Plan (CAP) closure for garment factories.",
    href: "/international-accord/",
  },
  {
    id: "sbs-glass-p2",
    code: "Service 02",
    title: "Social Compliance & ESG",
    desc: "Human rights due diligence (HRDD), labor compliance audits, GRI sustainability reporting, and building safety readiness.",
    href: "/social-esg/",
  },
  {
    id: "sbs-glass-p3",
    code: "Service 03",
    title: "ISO & Supplier Audits",
    desc: "ISO 9001, 14001, 45001, 50001 & 27001 implementation, auditor training, and supplier compliance monitoring.",
    href: "/services/",
  },
] as const;

interface LiquidGlassInstance {
  destroy: () => void;
  markChanged: (el?: HTMLElement) => void;
}

/**
 * High-speed, uniformly frosted @ybouane/liquidglass WebGL Hero.
 * - Zero drag/floating glass.
 * - Zero non-<img> DOM siblings inside the WebGL root so _prewarmStaticCaptures skips slow DOM rasterization.
 * - Instant zero-CSS-blur frosted shell renders on frame 0 and hands off seamlessly to WebGL.
 * - Smooth GPU crossfade transition when switching between scenes.
 */
export function LiquidGlassHero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const instanceRef = useRef<FastLiquidGlassInstance | null>(null);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [glassReady, setGlassReady] = useState(false);

  const activeSlide = HERO_SLIDES[activeSlideIdx];

  // Defer preloading secondary scenes until after the initial paint & primary WebGL glass boot
  useEffect(() => {
    const timer = window.setTimeout(() => {
      HERO_SLIDES.slice(1).forEach((slide) => {
        const preload = new window.Image();
        preload.src = slide.src;
      });
    }, 1800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const initLiquidGlass = async () => {
      const root = rootRef.current;
      const bg = bgRef.current;
      if (!root) return;

      if (bg && !bg.complete) {
        await new Promise<void>((resolve) => {
          const done = () => resolve();
          bg.addEventListener("load", done, { once: true });
          bg.addEventListener("error", done, { once: true });
        });
      }

      if (cancelled || !rootRef.current) return;

      const glassElements = Array.from(
        rootRef.current.querySelectorAll<HTMLElement>(":scope > [data-liquid-glass='true']")
      );
      if (glassElements.length === 0) return;

      try {
        const instance = await initFastLiquidGlass(rootRef.current, glassElements);

        if (cancelled) {
          instance.destroy();
          return;
        }
        instanceRef.current = instance;
        setGlassReady(true);
      } catch (err) {
        console.warn("LiquidGlass WebGL init fallback:", err);
      }
    };

    initLiquidGlass();

    return () => {
      cancelled = true;
      if (instanceRef.current) {
        instanceRef.current.destroy();
        instanceRef.current = null;
      }
    };
  }, []);

  const handleBackgroundSwap = (index: number) => {
    if (index === activeSlideIdx) return;
    setTransitioning(true);
    window.setTimeout(() => {
      setActiveSlideIdx(index);
      window.requestAnimationFrame(() => {
        if (instanceRef.current && bgRef.current) {
          instanceRef.current.markChanged(bgRef.current);
        }
        window.setTimeout(() => setTransitioning(false), 180);
      });
    }, 150);
  };

  return (
    <section
      aria-label="SBS Globals Hero"
      className="relative w-full pt-[88px] bg-[#071A12] overflow-hidden"
    >
      {/*
        Performance-optimized @ybouane/liquidglass root:
        ONLY the background <img> and the 6 frosted [data-liquid-glass='true'] panels are direct children.
        Zero non-<img> DOM overlays inside root -> initializes up to 10x faster.
      */}
      <div
        ref={rootRef}
        id="sbs-hero-liquid-root"
        data-liquid-ready={glassReady ? "true" : "false"}
        className="relative w-full min-h-[calc(100dvh-5rem)] grid grid-cols-1 lg:grid-cols-6 gap-5 sm:gap-6 px-4 sm:px-8 lg:px-14 pt-12 sm:pt-16 pb-24 sm:pb-28 content-center items-center"
      >
        {/* Background Photography (Direct sibling sampled natively by WebGL shader) */}
        <img
          ref={bgRef}
          src={activeSlide.src}
          alt={activeSlide.alt}
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="sync"
          onLoad={() => {
            if (instanceRef.current && bgRef.current) {
              instanceRef.current.markChanged(bgRef.current);
            }
          }}
          className="absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none select-none transition-opacity duration-300 ease-out"
          style={{ opacity: transitioning ? 0.55 : 1 }}
        />

        {/* Glass 1: Primary Frosted Liquid Glass Hero Title Panel */}
        <div
          data-liquid-glass="true"
          data-config={TITLE_FROSTED_CONFIG}
          className="sbs-liquid-shell lg:col-span-6 justify-self-center w-full max-w-4xl relative z-[2] px-6 sm:px-12 py-9 sm:py-12 text-center rounded-[28px]"
        >
          <div className="relative z-[2] space-y-5">
            <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-emerald-100/95 [text-shadow:0_1px_10px_rgba(0,0,0,0.65)]">
              Independent Compliance Consultancy · Faisalabad &amp; Riyadh
            </p>
            <h1 className="text-[clamp(2.1rem,5vw,4.15rem)] font-bold text-white leading-[1.06] tracking-[-0.035em] [text-shadow:0_2px_24px_rgba(0,0,0,0.65)]">
              Factory Safety, ESG &amp; ISO
              <br />
              Compliance Consultancy.
            </h1>
            <p className="text-sm sm:text-base lg:text-[17px] text-white/95 max-w-2xl mx-auto leading-relaxed font-medium [text-shadow:0_1px_12px_rgba(0,0,0,0.7)]">
              We help textile mills, garment exporters, and industrial facilities prepare for
              International Accord inspections, buyer social and ESG audits, and ISO management
              system certifications.
            </p>
          </div>
        </div>

        {/* Glass 2: Primary Frosted Liquid Glass Button */}
        <Link
          id="sbs-glass-cta-1"
          href="/contact/?mode=audit"
          data-liquid-glass="true"
          data-config={PRIMARY_BTN_FROSTED}
          className="sbs-liquid-shell lg:col-span-3 lg:justify-self-end justify-self-center relative z-[2] inline-flex items-center justify-center px-7 py-4 text-white text-sm font-semibold no-underline rounded-[16px]"
        >
          <span className="relative z-[2] inline-flex items-center gap-2.5 [text-shadow:0_1px_10px_rgba(0,0,0,0.85)]">
            <span>Schedule Gap Assessment</span>
            <ArrowUpRight size={16} strokeWidth={2.2} />
          </span>
        </Link>

        {/* Glass 3: Secondary Frosted Liquid Glass Button */}
        <Link
          id="sbs-glass-cta-2"
          href="/international-accord/"
          data-liquid-glass="true"
          data-config={SECONDARY_BTN_FROSTED}
          className="sbs-liquid-shell lg:col-span-3 lg:justify-self-start justify-self-center relative z-[2] inline-flex items-center justify-center px-7 py-4 text-white text-sm font-semibold no-underline rounded-[16px]"
        >
          <span className="relative z-[2] inline-flex items-center gap-2.5 [text-shadow:0_1px_10px_rgba(0,0,0,0.85)]">
            <span>International Accord &amp; ESG</span>
            <ArrowUpRight size={16} strokeWidth={2.2} />
          </span>
        </Link>

        {/* Glass 4–6: Clickable Frosted Practice Cards (No Drag Glass!) */}
        {PRACTICE_CARDS.map((card) => (
          <Link
            key={card.id}
            id={card.id}
            href={card.href}
            data-liquid-glass="true"
            data-config={CARD_FROSTED_CONFIG}
            className="sbs-liquid-shell group lg:col-span-2 self-stretch h-full relative z-[3] p-6 sm:p-7 no-underline rounded-[24px] flex flex-col justify-between"
          >
            <div className="relative z-[2] space-y-2.5 text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.75)]">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-emerald-200/90">
                <span>{card.code}</span>
                <ArrowUpRight
                  size={15}
                  className="text-white/85 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
              <h2 className="text-lg sm:text-xl font-bold tracking-[-0.02em]">{card.title}</h2>
              <p className="text-xs sm:text-[13px] text-white/90 leading-relaxed">{card.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Smooth Scene Switcher Bar (Outside WebGL root so LiquidGlass initializes instantly) */}
      <div className="absolute bottom-6 inset-x-0 z-20 flex flex-wrap items-center justify-center gap-2 px-4">
        {HERO_SLIDES.map((slide, idx) => {
          const selected = idx === activeSlideIdx;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => handleBackgroundSwap(idx)}
              aria-pressed={selected}
              className={`px-4 py-2 text-xs font-medium tracking-wide rounded-md border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                selected
                  ? "bg-white text-[#071A12] border-white shadow-sm"
                  : "bg-[#071A12]/80 text-white/90 border-white/25 hover:bg-[#071A12] hover:border-white/50"
              }`}
            >
              {slide.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
