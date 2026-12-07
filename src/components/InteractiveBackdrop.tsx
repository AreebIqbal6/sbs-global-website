"use client";

import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface InteractiveBackdropProps {
  imageSrc: string;
  imageAlt?: string;
  opacityClass?: string;
  strength?: number;
  tintClass?: string;
  objectPositionClass?: string;
  priority?: boolean;
  stickyViewport?: boolean;
  disableOrb?: boolean;
}

/**
 * 60fps GPU-composited interactive atmospheric photography + kinetic cursor parallax backdrop.
 * - Clearly visible editorial photography (no washed-out invisible white voids) that glides
 *   noticeably and smoothly in response to cursor movement.
 * - Proportional -inset-10 bleed keeps natural aspect ratios crisp without stretching or edge clipping.
 * - Second-depth soft emerald optical light field follows the pointer in real time via GPU transforms.
 * - Zero React re-renders per mousemove; automatically pauses when scrolled off-screen.
 */
export function InteractiveBackdrop({
  imageSrc,
  imageAlt = "",
  opacityClass = "opacity-[0.26]",
  strength = 36,
  tintClass = "from-[#F2F7F4]/62 via-[#F2F7F4]/40 to-[#F2F7F4]/66",
  objectPositionClass = "object-center",
  priority = false,
  stickyViewport = false,
  disableOrb = false,
}: InteractiveBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const orbRawX = useMotionValue(0);
  const orbRawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 70, damping: 20, mass: 0.7 });
  const springY = useSpring(rawY, { stiffness: 70, damping: 20, mass: 0.7 });

  const orbX = useSpring(orbRawX, { stiffness: 90, damping: 24, mass: 0.6 });
  const orbY = useSpring(orbRawY, { stiffness: 90, damping: 24, mass: 0.6 });

  const gridX = useTransform(springX, (v) => v * -0.55);
  const gridY = useTransform(springY, (v) => v * -0.55);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let isVisible = true;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { rootMargin: "160px 0px" }
    );
    observer.observe(el);

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = el.getBoundingClientRect();
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      rawX.set(-nx * strength * 2);
      rawY.set(-ny * strength * 2);
      orbRawX.set(e.clientX - rect.left - 240);
      orbRawY.set(e.clientY - rect.top - 240);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [rawX, rawY, orbRawX, orbRawY, strength]);

  const layers = (
    <>
      {/* Layer 1: Natural-proportion mouse-gliding photography (zero stretching) */}
      <motion.div
        style={{ x: springX, y: springY }}
        className="absolute -inset-10 will-change-transform"
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className={`w-full h-full object-cover ${objectPositionClass} ${opacityClass}`}
        />
      </motion.div>

      {/* Layer 2: Subtle opposing-parallax architectural grid */}
      <motion.div
        style={{
          x: gridX,
          y: gridY,
          backgroundImage:
            "linear-gradient(to right, rgba(10, 77, 51, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(10, 77, 51, 0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        className="absolute -inset-10 will-change-transform"
      />

      {/* Layer 3: Soft cursor-following emerald ambient light field */}
      {!disableOrb && (
        <motion.div
          style={{
            x: orbX,
            y: orbY,
            background:
              "radial-gradient(circle, rgba(21, 128, 82, 0.16) 0%, rgba(10, 77, 51, 0.06) 42%, transparent 72%)",
          }}
          className="absolute top-0 left-0 w-[480px] h-[480px] rounded-full will-change-transform"
        />
      )}

      {/* Balanced readability veil */}
      <div className={`absolute inset-0 bg-gradient-to-b ${tintClass}`} />
    </>
  );

  if (stickyViewport) {
    return (
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none z-0 overflow-x-clip"
      >
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">{layers}</div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0"
    >
      {layers}
    </div>
  );
}
