import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/sbs-data";
import { ContactForm } from "@/components/ContactForm";
import { SpotlightCard } from "@/components/SpotlightCard";
import { InteractiveBackdrop } from "@/components/InteractiveBackdrop";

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
    <div className="bg-[#EEF4F0] w-full overflow-x-clip">
      <section className="relative pt-32 sm:pt-40 pb-14 sm:pb-18 bg-[#EEF4F0]">
        <InteractiveBackdrop
          imageSrc="/images/bg-global-export-corridor.jpg"
          opacityClass="opacity-[0.28]"
          strength={34}
          priority
          tintClass="from-[#EEF4F0]/58 via-[#EEF4F0]/36 to-[#EEF4F0]/66"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-ink-muted">
            <Link href="/" className="hover:text-pine">
              Home
            </Link>{" "}
            <span className="mx-1.5">/</span>
            <span className="text-ink font-medium">Contact</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-bold text-ink leading-[1.04]">
                Request an Audit or{" "}
                <span className="text-pine">Consultation.</span>
              </h1>
              <p className="text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
                Speak directly with our consultants in Faisalabad or Riyadh to schedule a
                pre-inspection audit, CAP remediation review, ISO consultation, or on-site staff
                training.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bezel-shell">
                <div className="bezel-core overflow-hidden">
                  <img
                    src="/images/bg-advisory-architecture.jpg"
                    alt="SBS Globals regional consultancy offices in Faisalabad and Riyadh"
                    width={1920}
                    height={1080}
                    fetchPriority="high"
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-6 grid grid-cols-2 gap-4 bg-pine-deep text-white">
                    <div>
                      <p className="font-display text-xl font-bold text-emerald-300">&lt; 24 Hours</p>
                      <p className="text-xs text-emerald-100/80 mt-0.5">Reply Time</p>
                    </div>
                    <div>
                      <p className="font-display text-xl font-bold text-emerald-300">2 Offices</p>
                      <p className="text-xs text-emerald-100/80 mt-0.5">Faisalabad · Riyadh</p>
                    </div>
                    <div>
                      <p className="font-display text-xl font-bold text-emerald-300">4 Services</p>
                      <p className="text-xs text-emerald-100/80 mt-0.5">Audit · Training · ISO · General</p>
                    </div>
                    <div>
                      <p className="font-display text-xl font-bold text-emerald-300">NDA Ready</p>
                      <p className="text-xs text-emerald-100/80 mt-0.5">Strict Confidentiality</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-12 sm:py-20 bg-[#E8F0EB] border-t border-hairline/70">
        <InteractiveBackdrop
          imageSrc="/images/bg-engineering-blueprints.jpg"
          opacityClass="opacity-[0.24]"
          strength={32}
          stickyViewport
          tintClass="from-[#E8F0EB]/66 via-[#E8F0EB]/44 to-[#E8F0EB]/70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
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
