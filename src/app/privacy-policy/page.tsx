import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/sbs-data";
import { InteractiveBackdrop } from "@/components/InteractiveBackdrop";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How SBS Globals collects, safeguards, and handles inquiry and consultancy information submitted through sbsglobals.vercel.app.",
  alternates: {
    canonical: "https://sbsglobals.vercel.app/privacy-policy/",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="relative bg-[#EEF4F0] pt-32 sm:pt-40 pb-20 overflow-x-clip">
      <InteractiveBackdrop
        imageSrc="/images/bg-governance-atrium.jpg"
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
            <span className="text-ink font-medium">Privacy Policy</span>
          </nav>
          <h1 className="font-display text-4xl font-bold text-ink">Privacy Policy</h1>
          <p className="text-xs text-ink-muted">
            Effective Date: December 2026 · sbsglobals.vercel.app
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-[15px] leading-relaxed text-ink-muted">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-ink">1. Information We Collect</h2>
            <p>
              When you submit a consultation inquiry on{" "}
              <strong className="text-ink">sbsglobals.vercel.app</strong>, we collect only the business
              contact information you voluntarily provide — including your name, organization name,
              business email address, phone number, preferred regional office, and project scope
              notes.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-ink">
              2. Purpose &amp; Confidentiality
            </h2>
            <p>
              Information submitted to SBS Globals is used solely to evaluate your consultancy,
              training, or monitoring request and communicate proposals directly with your
              organization. Facility drawings, Corrective Action Plans (CAPs), HRDD reports, and
              compliance records shared during engagements are treated as strictly confidential and
              never sold or disclosed to third parties without written client authorization.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-ink">3. Cookies &amp; Logs</h2>
            <p>
              This website operates without invasive third-party advertising trackers or cross-site
              behavioral profiling cookies. Standard web server logs may be retained temporarily by
              our hosting infrastructure strictly for security and service reliability.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-ink">4. Data Retention &amp; Rights</h2>
            <p>
              You may request access to, correction of, or deletion of business contact inquiries
              submitted through this website at any time by writing to{" "}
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
