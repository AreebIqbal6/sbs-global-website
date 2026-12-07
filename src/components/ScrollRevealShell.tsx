"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ScrollRevealShellProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Hardware-accelerated GSAP ScrollTrigger choreography for desktop viewports:
 * - [data-scroll-item]: staggered subtle lift & scale-in on viewport arrival
 * - [data-parallax-img]: gentle scrubbed optical zoom & vertical drift on photography
 * Preserves opacity: 1 at all times so SSR and mobile render immediately without blank locks.
 */
export function ScrollRevealShell({ children, className }: ScrollRevealShellProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      if (prefersReduced || !isDesktop) return;

      const items = scopeRef.current?.querySelectorAll("[data-scroll-item]");
      if (items && items.length > 0) {
        items.forEach((el, idx) => {
          gsap.fromTo(
            el,
            { y: 28, scale: 0.975 },
            {
              y: 0,
              scale: 1,
              duration: 0.85,
              delay: (idx % 3) * 0.07,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
      }

      const parallaxImgs = scopeRef.current?.querySelectorAll("[data-parallax-img]");
      if (parallaxImgs && parallaxImgs.length > 0) {
        parallaxImgs.forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.09, yPercent: -3 },
            {
              scale: 1,
              yPercent: 3,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement || img,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        });
      }
    },
    { scope: scopeRef }
  );

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}
