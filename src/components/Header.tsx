"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { SITE_CONFIG } from "@/data/sbs-data";
import { scrollPageToTop } from "@/components/SmoothScrollProvider";

const EASE_FLUID: [number, number, number, number] = [0.32, 0.72, 0, 1];

/**
 * Crisp Swiss-editorial top navigation bar.
 * Solid white architectural surface with zero CSS backdrop-blur and zero pill overload.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    const current = pathname?.replace(/\/$/, "") || "";
    const target = href.replace(/\/$/, "");
    return current === target;
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    setDropdownOpen(false);
    if (isActive(href)) {
      e.preventDefault();
      scrollPageToTop(true);
    } else if (!href.includes("#")) {
      scrollPageToTop(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white border-b transition-shadow duration-200 ${
        scrolled ? "border-hairline shadow-[0_6px_24px_-12px_rgba(12,21,16,0.14)]" : "border-hairline"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[88px] flex items-center justify-between gap-6">
        {/* Official SBS Globals Logo */}
        <Link
          href="/"
          aria-label="SBS Globals Home"
          onClick={(e) => handleNavClick(e, "/")}
          className="relative z-50 shrink-0"
        >
          <BrandMark compact={scrolled} />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          <Link
            href="/"
            aria-current={isActive("/") ? "page" : undefined}
            onClick={(e) => handleNavClick(e, "/")}
            className={`whitespace-nowrap px-3.5 py-2 rounded-md text-[13.5px] font-medium transition-colors ${
              isActive("/")
                ? "text-pine font-semibold bg-sage-mist"
                : "text-ink-muted hover:text-ink hover:bg-sage-mist"
            }`}
          >
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => {
              if (closeTimer.current) clearTimeout(closeTimer.current);
              setDropdownOpen(true);
            }}
            onMouseLeave={() => {
              closeTimer.current = setTimeout(() => setDropdownOpen(false), 160);
            }}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-[13.5px] font-medium transition-colors cursor-pointer ${
                isActive("/international-accord") || isActive("/social-esg")
                  ? "text-pine font-semibold bg-sage-mist"
                  : "text-ink-muted hover:text-ink hover:bg-sage-mist"
              }`}
            >
              <span>Standards</span>
              <ChevronDown
                size={14}
                className={`text-viridian transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: EASE_FLUID }}
                  className="absolute left-0 top-full pt-2 w-[340px] z-50"
                >
                  <div className="rounded-lg bg-white border border-hairline shadow-[0_18px_40px_-14px_rgba(12,21,16,0.16)] p-2 flex flex-col gap-1">
                    {[
                      {
                        href: "/international-accord/",
                        title: "International Accord",
                        desc: "Fire, electrical, structural, boiler safety & CAP closure",
                      },
                      {
                        href: "/social-esg/",
                        title: "Social Compliance & ESG",
                        desc: "HRDD, GRI sustainability, FEBS & ethical sourcing",
                      },
                      {
                        href: "/services/",
                        title: "ISO & Supply Chain Advisory",
                        desc: "ISO 9001, 14001, 45001, 50001, 27001 & monitoring",
                      },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className="group flex items-center justify-between gap-3 px-3.5 py-3 rounded-md hover:bg-sage-mist transition-colors"
                      >
                        <div>
                          <p className="text-[13.5px] font-semibold text-ink group-hover:text-pine transition-colors">
                            {item.title}
                          </p>
                          <p className="text-xs text-ink-muted mt-0.5 leading-snug">{item.desc}</p>
                        </div>
                        <ArrowUpRight
                          size={15}
                          className="text-viridian shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {[
            { label: "Training", href: "/training/" },
            { label: "About", href: "/about/" },
            { label: "Contact", href: "/contact/" },
          ].map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`whitespace-nowrap px-3.5 py-2 rounded-md text-[13.5px] font-medium transition-colors ${
                  active
                    ? "text-pine font-semibold bg-sage-mist"
                    : "text-ink-muted hover:text-ink hover:bg-sage-mist"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Sharp Architectural CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            href="/contact/?mode=audit"
            className="btn-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-pine hover:bg-pine-hover text-white text-[13px] font-semibold"
          >
            <span>Book Consultation</span>
            <ArrowUpRight size={15} strokeWidth={2} />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex lg:hidden items-center gap-2.5">
                  <Link
                    href="/contact/"
                    className="btn-pill px-3.5 py-2 rounded-md bg-pine text-white text-xs font-semibold"
                  >
                    Contact
                  </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="relative z-50 w-10 h-10 rounded-md bg-sage-mist border border-hairline flex items-center justify-center cursor-pointer"
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="relative w-4 h-3.5 flex flex-col justify-center">
              <span
                className={`block h-[1.75px] w-4 bg-ink transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  mobileOpen ? "translate-y-[1px] rotate-45" : "-translate-y-1"
                }`}
              />
              <span
                className={`block h-[1.75px] w-4 bg-ink transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  mobileOpen ? "-translate-y-[0.75px] -rotate-45" : "translate-y-1"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Solid White Mobile Menu Drawer (Zero CSS Blur) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 top-[88px] z-40 bg-white py-8 px-6 flex flex-col justify-between overflow-y-auto border-t border-hairline"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {[
                { label: "Home", href: "/" },
                { label: "International Accord", href: "/international-accord/" },
                { label: "Social Compliance & ESG", href: "/social-esg/" },
                { label: "Services & ISO", href: "/services/" },
                { label: "Training Academy", href: "/training/" },
                { label: "About SBS Globals", href: "/about/" },
                { label: "Contact", href: "/contact/" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`flex items-center justify-between py-4 border-b border-hairline text-xl font-semibold tracking-tight ${
                    isActive(item.href) ? "text-pine" : "text-ink"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={18} className="text-viridian" />
                </Link>
              ))}
            </nav>

            <div className="pt-8 space-y-4">
              <Link
                href="/contact/"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-pine text-white text-sm font-semibold"
              >
                <span>Schedule a consultation</span>
                <ArrowUpRight size={16} />
              </Link>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-muted">
                <a href={`mailto:${SITE_CONFIG.emails.primary}`}>{SITE_CONFIG.emails.primary}</a>
                <a href="tel:+923466008829">{SITE_CONFIG.phones.pakistanPrimary}</a>
                <a href="tel:+966558004287">{SITE_CONFIG.phones.ksa}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
