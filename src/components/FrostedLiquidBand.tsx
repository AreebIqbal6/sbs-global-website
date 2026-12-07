"use client";

import React, { useEffect, useRef, useState } from "react";
import { initFastLiquidGlass, type FastLiquidGlassInstance } from "@/lib/initFastLiquidGlass";

interface FrostedLiquidBandProps {
  id: string;
  backgroundSrc: string;
  backgroundAlt: string;
  className?: string;
  children: React.ReactNode;
}

interface LiquidGlassInstance {
  destroy: () => void;
  markChanged: (el?: HTMLElement) => void;
}

/**
 * Exact "Frosted Glass" preset (#glass-fp2) from https://liquid-glass.ybouane.com/
 * (inherits DEFAULTS: refraction 0.69, chromAberration 0.05, edgeHighlight 0.05,
 * specular 0.0, fresnel 1.0, brightness 0.0, shadowOpacity 0.30, floating: false).
 */
export const SECTION_FROSTED_GLASS_CONFIG = JSON.stringify({
  floating: false,
  cornerRadius: 28,
  zRadius: 28,
  blurAmount: 0.5,
});

/**
 * Reusable real @ybouane/liquidglass frosted showcase container for sections throughout SBS Globals.
 * - Lazily initializes WebGL via IntersectionObserver (rootMargin: 350px) so scrolling stays 60fps.
 * - Zero drag/floating glass and zero CSS backdrop-blur.
 * - Every direct child with data-liquid-glass="true" receives true frosted WebGL refraction.
 */
export function FrostedLiquidBand({
  id,
  backgroundSrc,
  backgroundAlt,
  className = "",
  children,
}: FrostedLiquidBandProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const instanceRef = useRef<FastLiquidGlassInstance | null>(null);
  const [shouldInit, setShouldInit] = useState(false);
  const [glassReady, setGlassReady] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldInit(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldInit(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldInit) return;
    let cancelled = false;

    const boot = async () => {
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
        console.warn(`FrostedLiquidBand(${id}) WebGL fallback:`, err);
      }
    };

    boot();

    return () => {
      cancelled = true;
      if (instanceRef.current) {
        instanceRef.current.destroy();
        instanceRef.current = null;
      }
    };
  }, [shouldInit, id]);

  return (
    <div
      ref={rootRef}
      id={id}
      data-liquid-ready={glassReady ? "true" : "false"}
      className={`relative overflow-hidden rounded-2xl bg-[#071A12] ${className}`}
    >
      <img
        ref={bgRef}
        src={backgroundSrc}
        alt={backgroundAlt}
        width={1920}
        height={1080}
        onLoad={() => {
          if (instanceRef.current && bgRef.current) {
            instanceRef.current.markChanged(bgRef.current);
          }
        }}
        className="absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none select-none"
      />
      {children}
    </div>
  );
}
