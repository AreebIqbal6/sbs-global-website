"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

function normalizePath(path: string): string {
  const clean = path.replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
}

/**
 * Scroll reliably to the top of the page (stopping any in-flight Lenis momentum).
 */
export function scrollPageToTop(smooth = false) {
  if (typeof window === "undefined") return;
  if (activeLenis) {
    if (!smooth) {
      activeLenis.stop();
      activeLenis.scrollTo(0, { immediate: true, force: true });
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      activeLenis.start();
    } else {
      activeLenis.scrollTo(0, { duration: 0.75, force: true });
    }
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: smooth ? "smooth" : "instant" });
  }
}

/**
 * Locked 60fps Lenis smooth scrolling synchronized to GSAP's single RAF ticker,
 * with strict App Router route-change scroll reset so navigating between pages
 * NEVER drops the user at the bottom of the destination page, and clicking active
 * links (like Home) smoothly returns to the top.
 */
export function SmoothScrollProvider() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const onDocClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!(target instanceof HTMLAnchorElement)) return;
      if (target.target === "_blank" || target.hasAttribute("download")) return;

      let url: URL;
      try {
        url = new URL(target.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      const curPath = normalizePath(window.location.pathname);
      const nextPath = normalizePath(url.pathname);

      if (curPath === nextPath && (!url.hash || url.hash === "#")) {
        e.preventDefault();
        scrollPageToTop(true);
      } else if (curPath !== nextPath && !url.hash) {
        // Kill Lenis momentum right before route transition so Next.js doesn't preserve old offset
        scrollPageToTop(false);
      }
    };

    document.addEventListener("click", onDocClick, false);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => document.removeEventListener("click", onDocClick, false);
    }

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1.0,
      smoothWheel: true,
      touchMultiplier: 1.25,
    });

    lenisRef.current = lenis;
    activeLenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      document.removeEventListener("click", onDocClick, false);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      if (activeLenis === lenis) activeLenis = null;
    };
  }, []);

  // Force clean scroll reset on every App Router route transition
  useEffect(() => {
    if (typeof window === "undefined") return;

    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      const targetId = hash.slice(1);
      const scrollToHash = () => {
        const target = document.getElementById(targetId);
        if (!target) return;
        if (lenisRef.current) {
          lenisRef.current.resize();
          lenisRef.current.scrollTo(target, { offset: -96, immediate: true, force: true });
        } else {
          target.scrollIntoView({ behavior: "auto" });
        }
        ScrollTrigger.refresh();
      };
      const raf = window.requestAnimationFrame(scrollToHash);
      const t = window.setTimeout(scrollToHash, 140);
      return () => {
        window.cancelAnimationFrame(raf);
        window.clearTimeout(t);
      };
    }

    const resetTop = () => {
      scrollPageToTop(false);
      lenisRef.current?.resize();
    };

    resetTop();
    const raf1 = window.requestAnimationFrame(resetTop);
    const raf2 = window.requestAnimationFrame(() => {
      resetTop();
      ScrollTrigger.refresh();
    });
    const t = window.setTimeout(() => {
      if (window.scrollY > 0) resetTop();
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(t);
    };
  }, [pathname]);

  return null;
}
