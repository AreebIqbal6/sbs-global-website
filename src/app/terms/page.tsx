import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/sbs-data";
import { InteractiveBackdrop } from "@/components/InteractiveBackdrop";

export const metadata: Metadata = {
  title: "Terms of Service & Consultancy Independence",
  description:
    "Terms governing use of sbsglobals.vercel.app and formal notice regarding SBS Globals' independent consultancy relationship to International Accord and ISO certification bodies.",
  alternates: {
    canonical: "https://sbsglobals.vercel.app/terms/",
  },
};

export default function TermsPage() {
  return (
    <div className="relative bg-[#EEF4F0] pt-32 sm:pt-40 pb-20 overflow-x-clip">
      <InteractiveBackdrop
        imageSrc="/images/bg-engineering-blueprints.jpg"
        opacityClass="opacity-[0.24]"
        strength={30}
        tintClass="from-[#EEF4F0]/64 via-[#EEF4F0]/46 to-[#EEF4F0]/72"
      />
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white/95 border border-hairline p-7 sm:p-10 shadow-[0_12px_36px_-24px_rgba(7,46,30,0.18)] space-y-8">
        <div className="space-y-3 border-b border-hairline pb-6">
          <nav aria-label="Breadcrumb" className="text-xs text-ink-muted">
            <Link href="/" className="hover:text-pine">
              Home
            </Link>{" "}
            <span className="mx-1.5">/</span>
            <span className="text-ink font-medium">Terms of Service</span>
          </nav>
          <h1 className="font-display text-4xl font-bold text-ink">
            Terms of Service &amp; Independence Notice
          </h1>
          <p className="text-xs text-ink-muted">
            Effective Date: December 2026 · SBS Globals (sbsglobals.vercel.app)
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-[15px] leading-relaxed text-ink-muted">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-ink">
              1. Independent Consultancy Scope
            </h2>
            <p>
              SBS Globals is an independent management systems consultancy, technical safety
              advisory, training, and second-party monitoring firm. Content published on{" "}
              <strong className="text-ink">sbsglobals.vercel.app</strong> is provided for corporate
              informational purposes and does not constitute legal representation or statutory
              certification.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-ink">
              2. Non-Affiliation with Inspection &amp; Assurance Authorities
            </h2>
            <p>
              References to the <strong className="text-ink">International Accord</strong>,{" "}
              <strong className="text-ink">Pakistan Accord</strong>,{" "}
              <strong className="text-ink">ISO</strong>, <strong className="text-ink">GRI</strong>,
              or <strong className="text-ink">APSCA</strong> accurately describe the global standards
              and audit frameworks for which SBS Globals provides independent consultancy,
              pre-inspection readiness, engineering remediation support, and staff training. All
              trademarks remain the property of their respective owners. Official inspections, CAP
              designations, and third-party assurance audits are performed exclusively by those
              independent organizations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-ink">3. Engagement Agreements</h2>
            <p>
              All consultancy, engineering readiness, and corporate training deliverables are
              governed by a mutually signed Statement of Work (SOW) and Non-Disclosure Agreement
              (NDA).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-ink">4. Contact</h2>
            <p>
              Questions regarding these terms may be directed to{" "}
              <a
                href={`mailto:${SITE_CONFIG.emails.primary}`}
                className="text-pine underline underline-offset-4"
              >
                {SITE_CONFIG.emails.primary}
              </a>
              .
            </p>
          </section>
        </div>
        </div>
      </div>
    </div>
  );
}
