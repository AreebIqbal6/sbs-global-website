import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/sbs-data";
import { ContactForm } from "@/components/ContactForm";
import { SpotlightCard } from "@/components/SpotlightCard";

export const metadata: Metadata = {
  title: "Contact & Proposal Desk",
  description:
    "Contact SBS Globals in Faisalabad, Pakistan or Riyadh, Saudi Arabia for International Accord consultancy, Social/ESG readiness, ISO management systems, and industrial training.",
  alternates: {
    canonical: "https://sbsglobals.vercel.app/contact/",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-white w-full overflow-x-clip">
      <section className="pt-32 sm:pt-40 pb-12 sm:pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-ink-muted">
            <Link href="/" className="hover:text-pine">
              Home
            </Link>{" "}
            <span className="mx-1.5">/</span>
            <span className="text-ink font-medium">Contact</span>
          </nav>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-bold text-ink max-w-3xl leading-[1.04]">
            Start your compliance{" "}
            <span className="text-pine">engagement today.</span>
          </h1>
          <p className="text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
            Connect directly with our engineering and advisory desks in Faisalabad and Riyadh to
            schedule a pre-inspection assessment, CAP remediation review, or corporate training
            cohort.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-sage-mist border-t border-hairline/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5 space-y-5">
            {SITE_CONFIG.offices.map((office) => (
              <SpotlightCard key={office.id} innerClassName="p-6 sm:p-7 space-y-3.5">
                <p className="text-xs font-semibold text-viridian">{office.region}</p>
                <h2 className="font-display text-2xl font-bold text-ink">{office.city}</h2>
                <div className="space-y-2.5 text-sm text-ink-muted">
                  <p className="flex items-start gap-2.5">
                    <MapPin size={16} className="text-pine shrink-0 mt-0.5" />
                    <span>{office.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5 font-mono text-xs text-ink">
                    <Phone size={15} className="text-pine shrink-0" />
                    <a
                      href={`tel:${office.phone.replace(/[^+\d]/g, "")}`}
                      className="hover:text-pine"
                    >
                      {office.phone}
                    </a>
                    {office.altPhone && (
                      <>
                        <span className="text-ink-muted">·</span>
                        <a
                          href={`tel:${office.altPhone.replace(/[^+\d]/g, "")}`}
                          className="hover:text-pine"
                        >
                          {office.altPhone}
                        </a>
                      </>
                    )}
                  </p>
                  <p className="flex items-center gap-2.5 font-mono text-xs text-ink">
                    <Mail size={15} className="text-pine shrink-0" />
                    <a href={`mailto:${office.email}`} className="hover:text-pine">
                      {office.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5 text-xs">
                    <Clock size={15} className="text-viridian shrink-0" />
                    <span>{office.hours}</span>
                  </p>
                </div>
              </SpotlightCard>
            ))}

            <div className="rounded-3xl bg-pine-deep text-white p-7 space-y-2.5">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-semibold">
                <ShieldCheck size={16} />
                <span>Strict Confidentiality</span>
              </div>
              <p className="text-xs leading-relaxed text-emerald-100/80">
                All Initial Inspection Reports, CAP trackers, HRDD findings, and facility drawings
                shared with SBS Globals remain strictly confidential and are never disclosed to
                external third parties.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
