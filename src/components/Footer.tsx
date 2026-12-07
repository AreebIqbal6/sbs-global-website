import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { SITE_CONFIG } from "@/data/sbs-data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-pine-deep text-white rounded-t-[2.5rem] sm:rounded-t-[3.5rem] mt-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark inverted />
            <p className="text-sm leading-relaxed text-emerald-100/75 max-w-sm">
              Independent management systems, technical safety, and ESG consultancy serving
              industrial facilities and exporters across Pakistan and Saudi Arabia.
            </p>
            <div className="pt-1">
              <Link
                href="/contact/"
                className="btn-pill group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-white text-pine-deep text-xs font-semibold hover:bg-mint-soft"
              >
                <span>Start an advisory brief</span>
                <span className="w-7 h-7 rounded-full bg-pine-deep/10 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            </div>
          </div>

          {/* Consultancy Practices */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300/80">
              Consultancy Practices
            </h2>
            <ul className="space-y-3 text-sm text-emerald-50/85">
              <li>
                <Link
                  href="/international-accord/"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>International Accord &amp; Pakistan Accord</span>
                  <ArrowUpRight size={13} className="text-emerald-300" />
                </Link>
              </li>
              <li>
                <Link
                  href="/social-esg/"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Social Compliance, HRDD &amp; ESG</span>
                  <ArrowUpRight size={13} className="text-emerald-300" />
                </Link>
              </li>
              <li>
                <Link href="/services/" className="hover:text-white transition-colors">
                  ISO 9001, 14001, 45001 &amp; 50001
                </Link>
              </li>
              <li>
                <Link href="/services/#monitoring-auditing" className="hover:text-white transition-colors">
                  Supply Chain Monitoring &amp; Auditing
                </Link>
              </li>
              <li>
                <Link href="/training/" className="hover:text-white transition-colors">
                  Training &amp; Capacity Building
                </Link>
              </li>
            </ul>
          </div>

          {/* Firm */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300/80">
              Firm
            </h2>
            <ul className="space-y-3 text-sm text-emerald-50/85">
              <li>
                <Link href="/about/" className="hover:text-white transition-colors">
                  About SBS Globals
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white transition-colors">
                  Request Proposal
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms/" className="hover:text-white transition-colors">
                  Terms &amp; Independence
                </Link>
              </li>
            </ul>
          </div>

          {/* Regional Hubs */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300/80">
              Regional Desks
            </h2>
            <div className="space-y-4 text-xs text-emerald-100/80 leading-relaxed">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-white">Faisalabad Head Office</p>
                <p className="flex items-start gap-2">
                  <MapPin size={14} className="text-emerald-300 shrink-0 mt-0.5" />
                  <span>Office # 02, 2nd Floor, NBP Plaza, Millat Chowk, Faisalabad, Pakistan</span>
                </p>
                <p className="flex items-center gap-2 font-mono">
                  <Phone size={13} className="text-emerald-300 shrink-0" />
                  <a href="tel:+923466008829" className="hover:text-white">
                    {SITE_CONFIG.phones.pakistanPrimary}
                  </a>
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-white">Riyadh Regional Office</p>
                <p className="flex items-start gap-2">
                  <MapPin size={14} className="text-emerald-300 shrink-0 mt-0.5" />
                  <span>Riverwalk, Hussain Ibn Ali Road, Taawun, Riyadh, KSA</span>
                </p>
                <p className="flex items-center gap-2 font-mono">
                  <Phone size={13} className="text-emerald-300 shrink-0" />
                  <a href="tel:+966558004287" className="hover:text-white">
                    {SITE_CONFIG.phones.ksa}
                  </a>
                </p>
              </div>
              <p className="flex items-center gap-2 font-mono pt-1">
                <Mail size={13} className="text-emerald-300 shrink-0" />
                <a href={`mailto:${SITE_CONFIG.emails.primary}`} className="hover:text-white">
                  {SITE_CONFIG.emails.primary}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Independence Charter & Copyright */}
        <div className="pt-8 space-y-4">
          <p className="text-xs leading-relaxed text-emerald-100/65 max-w-5xl">
            <strong className="text-emerald-50 font-semibold">Consultancy Independence Notice:</strong>{" "}
            SBS Globals operates strictly as an independent management systems, engineering
            readiness, and compliance consultancy firm. Official inspections and CAP designations
            under the International Accord / Pakistan Accord and accredited third-party certification
            audits remain the exclusive domain of those respective bodies.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-emerald-100/65">
            <p>© {year} SBS Globals. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <Link href="/privacy-policy/" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/terms/" className="hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="/contact/" className="hover:text-white transition-colors">
                Contact Desk
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
