import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CORE_SERVICES, ISO_MATRIX } from "@/data/sbs-data";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ScrollRevealShell } from "@/components/ScrollRevealShell";
import { AnimatedMetric } from "@/components/AnimatedMetric";
import { InteractiveBackdrop } from "@/components/InteractiveBackdrop";

const SERVICES_HERO_METRICS = [
  { value: 4, suffix: " Divisions", label: "Accord · ESG · ISO · Monitoring" },
  { value: 8, suffix: "+", label: "ISO & Sectoral Frameworks" },
  { value: 2, suffix: " Hubs", label: "Faisalabad HQ & Riyadh Desk" },
  { value: 100, suffix: "%", label: "Independent Advisory Scope" },
] as const;

export const metadata: Metadata = {
  title: "Consultancy, Monitoring & ISO Management Systems Services",
  description:
    "Explore SBS Globals' full consultancy portfolio: International Accord, Social Compliance & GRI ESG advisory, ISO 9001/14001/45001/50001/27001/22301/13485/22000 systems, supply-chain auditing, and EHS advisory.",
  alternates: {
    canonical: "https://sbsglobals.vercel.app/services/",
  },
};

export default function ServicesPage() {
  return (
    <div className="bg-[#EEF4F0] w-full overflow-x-clip">
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-24 bg-[#EEF4F0]">
        <InteractiveBackdrop
          imageSrc="/images/bg-advisory-architecture.jpg"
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
            <span className="text-ink font-medium">Services</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-bold text-ink leading-[1.04]">
                ISO Management Systems &amp;{" "}
                <span className="text-pine">Compliance Services.</span>
              </h1>
              <p className="text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
                Practical consultancy, supplier auditing, and certification support helping
                factories, exporters, and corporate enterprises meet International Accord, Social
                &amp; ESG, and ISO requirements.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/contact/?mode=iso"
                  className="btn-pill group inline-flex items-center gap-3.5 pl-6 pr-2 py-2 rounded-full bg-pine hover:bg-pine-hover text-white text-sm font-semibold"
                >
                  <span>Request ISO consultation</span>
                  <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
                <a
                  href="#iso-systems"
                  className="btn-pill inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/90 hover:bg-white text-pine text-sm font-semibold border border-hairline shadow-xs"
                >
                  <span>View ISO standards</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bezel-shell">
                <div className="bezel-core overflow-hidden">
                  <img
                    src="/images/bg-iso-precision-lab.jpg"
                    alt="ISO management systems engineering and quality verification facility"
                    width={1920}
                    height={1080}
                    fetchPriority="high"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6 grid grid-cols-2 gap-5 bg-pine-deep text-white">
                    {SERVICES_HERO_METRICS.map((stat) => (
                      <div key={stat.label}>
                        <p className="font-display text-2xl font-bold text-emerald-300">
                          <AnimatedMetric value={stat.value} suffix={stat.suffix} />
                        </p>
                        <p className="text-xs text-emerald-100/80 mt-0.5">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Practices */}
      <section className="relative py-20 bg-[#E8F0EB] border-t border-hairline/70">
        <InteractiveBackdrop
          imageSrc="/images/bg-industrial-steel-hall.jpg"
          opacityClass="opacity-[0.24]"
          strength={32}
          objectPositionClass="object-top"
          tintClass="from-[#E8F0EB]/66 via-[#E8F0EB]/44 to-[#E8F0EB]/70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            Core Compliance Services
          </h2>

          <ScrollRevealShell className="grid grid-cols-1 lg:grid-cols-2 auto-rows-fr gap-6">
            {CORE_SERVICES.slice(0, 2).map((item) => (
              <div key={item.id} data-scroll-item>
                <SpotlightCard innerClassName="p-7 sm:p-9 flex flex-col justify-between gap-7 h-full">
                  <div className="space-y-4">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                      {item.description}
                    </p>
                    <ul className="space-y-2.5 pt-2">
                      {item.deliverables.map((del) => (
                        <li key={del} className="flex items-start gap-2.5 text-sm text-ink">
                          <CheckCircle2 size={16} className="text-viridian shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <Link
                      href={item.href}
                      className="btn-pill group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-pine hover:bg-pine-hover text-white text-xs sm:text-sm font-semibold"
                    >
                      <span>Explore practice page</span>
                      <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight size={14} />
                      </span>
                    </Link>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </ScrollRevealShell>
        </div>
      </section>

      {/* ISO Matrix */}
      <section id="iso-systems" className="relative py-24 bg-[#EEF4F0] border-t border-hairline/70">
        <InteractiveBackdrop
          imageSrc="/images/bg-engineering-blueprints.jpg"
          opacityClass="opacity-[0.26]"
          strength={32}
          stickyViewport
          tintClass="from-[#EEF4F0]/66 via-[#EEF4F0]/44 to-[#EEF4F0]/70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink">
              ISO Management System Standards
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              Practical, audit-ready management systems tailored to your daily operations without
              unnecessary paperwork.
            </p>
          </div>

          <ScrollRevealShell className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-5">
            {ISO_MATRIX.map((iso) => (
              <div key={iso.code} data-scroll-item>
                <SpotlightCard innerClassName="p-6 flex flex-col justify-between gap-4 h-full">
                  <div className="space-y-3">
                    <span className="inline-block px-3 py-1 rounded-full bg-mint-soft text-pine text-xs font-semibold">
                      {iso.code}
                    </span>
                    <h3 className="font-display text-xl font-bold text-ink leading-snug">
                      {iso.name}
                    </h3>
                    <p className="text-xs font-medium text-viridian">{iso.sector}</p>
                    <p className="text-sm text-ink-muted leading-relaxed">{iso.scope}</p>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </ScrollRevealShell>
        </div>
      </section>

      {/* Monitoring & Advisory — Zero AI Icon Boxes */}
      <section id="monitoring-auditing" className="relative py-24 bg-[#E8F0EB] border-t border-hairline/70">
        <InteractiveBackdrop
          imageSrc="/images/bg-cta-emerald-campus.jpg"
          opacityClass="opacity-[0.24]"
          strength={30}
          tintClass="from-[#E8F0EB]/66 via-[#E8F0EB]/44 to-[#E8F0EB]/70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollRevealShell className="grid grid-cols-1 lg:grid-cols-3 auto-rows-fr gap-6">
            {[
              {
                division: "Second-Party Audits",
                title: "Supply Chain Monitoring & Auditing",
                desc: "Second-party vendor social accountability, ethical conduct, and environmental performance evaluations across tier-1 and tier-2 suppliers.",
                points: ["On-site vendor social & EHS audits", "Remediation verification & scoring"],
              },
              {
                division: "Industrial Risk Advisory",
                title: "Chemical, Energy & EHS Advisory",
                desc: "Specialized operational risk advisory for textile wet processing, chemical facilities, and energy-intensive industrial units.",
                points: [
                  "Chemical inventory & effluent compliance",
                  "Energy baselines & hazard controls",
                ],
              },
              {
                division: "Leadership Support",
                title: "Executive & Operational Support",
                desc: "Hands-on compliance project management preparing leadership teams for high-stakes global buyer and regulatory assessments.",
                points: [
                  "Embedded interim compliance leads",
                  "Boardroom KPI & audit readiness briefings",
                ],
              },
            ].map(({ division, title, desc, points }) => (
              <div key={title} data-scroll-item>
                <SpotlightCard innerClassName="p-7 sm:p-8 space-y-4 h-full">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-viridian">{division}</span>
                    <span className="h-px flex-1 bg-hairline max-w-[88px]" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-ink">{title}</h2>
                  <p className="text-sm text-ink-muted leading-relaxed">{desc}</p>
                  <ul className="space-y-2 pt-2">
                    {points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-sm text-ink">
                        <CheckCircle2 size={15} className="text-viridian shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </div>
            ))}
          </ScrollRevealShell>
        </div>
      </section>
    </div>
  );
}
