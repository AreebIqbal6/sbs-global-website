import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ExternalLink, ShieldAlert } from "lucide-react";
import { ACCORD_DATA } from "@/data/sbs-data";
import { SpotlightCard } from "@/components/SpotlightCard";
import { AnimatedMetric } from "@/components/AnimatedMetric";
import { ScrollRevealShell } from "@/components/ScrollRevealShell";
import { InteractiveBackdrop } from "@/components/InteractiveBackdrop";

export const metadata: Metadata = {
  title: "International Accord & Pakistan Accord Consultancy Services",
  description:
    "SBS Globals delivers independent International Accord and Pakistan Accord consultancy services covering fire, electrical, structural, and boiler safety readiness, CAP remediation, Safety Committee training, and Worker Complaints Mechanism setup.",
  alternates: {
    canonical: "https://sbsglobals.vercel.app/international-accord/",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://sbsglobals.vercel.app/" },
    {
      "@type": "ListItem",
      position: 2,
      name: "International Accord Consultancy",
      item: "https://sbsglobals.vercel.app/international-accord/",
    },
  ],
};

const ACCORD_HERO_METRICS = [
  { value: 145, suffix: "+", label: "Global Brands in Pakistan Accord" },
  { value: 457, suffix: "+", label: "Covered Factories in Pakistan" },
  { value: 522, suffix: "K+", label: "Protected Textile Workers" },
  { value: 4, suffix: " Pillars", label: "Fire · Electrical · Structural · Boiler" },
] as const;

const PILLAR_DISCIPLINES = [
  { label: "Life Safety & Egress", img: "/images/pillar-fire-safety.jpg" },
  { label: "Power & SLD Engineering", img: "/images/pillar-electrical-safety.jpg" },
  { label: "DEA & Structural Load", img: "/images/pillar-structural-safety.jpg" },
  { label: "Steam & Pressure Vessels", img: "/images/pillar-boiler-safety.jpg" },
] as const;

const WORKPLACE_TRACKS = [
  "Remediation Governance",
  "Worker-Management Training",
  "OSH Grievance Channels",
] as const;

export default function InternationalAccordPage() {
  return (
    <div className="bg-[#EEF4F0] w-full overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Editorial Hero */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-24 bg-[#EEF4F0]">
        <InteractiveBackdrop
          imageSrc="/images/bg-industrial-steel-hall.jpg"
          opacityClass="opacity-[0.28]"
          strength={34}
          priority
          objectPositionClass="object-top"
          tintClass="from-[#EEF4F0]/58 via-[#EEF4F0]/36 to-[#EEF4F0]/66"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-ink-muted">
            <Link href="/" className="hover:text-pine">
              Home
            </Link>{" "}
            <span className="mx-1.5">/</span>
            <span className="text-ink font-medium">International Accord Consultancy</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-bold text-ink leading-[1.04]">
                International Accord &amp; Pakistan Accord{" "}
                <span className="text-pine">Consultancy.</span>
              </h1>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
                {ACCORD_DATA.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/contact/?mode=audit&standard=International%20Accord"
                  className="btn-pill group inline-flex items-center gap-3.5 pl-6 pr-2 py-2 rounded-full bg-pine hover:bg-pine-hover text-white text-sm font-semibold"
                >
                  <span>Request pre-inspection audit</span>
                  <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
                <a
                  href="https://internationalaccord.org/countries/pakistan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/90 hover:bg-white text-pine text-sm font-semibold border border-hairline shadow-xs"
                >
                  <span>Official Pakistan Accord</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bezel-shell">
                <div className="bezel-core overflow-hidden">
                  <img
                    src="/images/pillar-structural-safety.jpg"
                    alt="Factory engineering and life-safety inspection readiness"
                    width={1200}
                    height={795}
                    fetchPriority="high"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6 grid grid-cols-2 gap-5 bg-pine-deep text-white">
                    {ACCORD_HERO_METRICS.map((stat) => (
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

      {/* Context Narrative */}
      <section className="relative py-20 bg-[#E8F0EB] border-t border-hairline/70">
        <InteractiveBackdrop
          imageSrc="/images/bg-engineering-blueprints.jpg"
          opacityClass="opacity-[0.26]"
          strength={32}
          tintClass="from-[#E8F0EB]/66 via-[#E8F0EB]/44 to-[#E8F0EB]/70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
              Turning Accord inspection findings into completed CAP closures
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-base text-ink-muted leading-relaxed">
            <p>{ACCORD_DATA.overview}</p>
            <p>
              Without structured pre-inspection engineering and disciplined Corrective Action Plan
              (CAP) execution, textile plants often face expensive contractor rework and delayed
              buyer approvals. SBS Globals bridges official Accord engineering standards with
              practical plant execution across Faisalabad, Lahore, Sialkot, Multan, and Karachi.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Engineering Pillars — Zero AI Icon Boxes */}
      <section className="relative py-24 sm:py-28 bg-[#EEF4F0] border-t border-hairline/70">
        <InteractiveBackdrop
          imageSrc="/images/bg-compliance-inspection.jpg"
          opacityClass="opacity-[0.22]"
          strength={30}
          stickyViewport
          tintClass="from-[#EEF4F0]/68 via-[#EEF4F0]/48 to-[#EEF4F0]/72"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink leading-tight">
              Four Core Accord Safety Areas
            </h2>
            <p className="text-base text-ink-muted">
              Every engineering discipline inspected under the International Accord and Pakistan
              Accord Building Standard—backed by full remediation documentation.
            </p>
          </div>

          <ScrollRevealShell className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-6">
            {ACCORD_DATA.engineeringPillars.map((pillar, idx) => {
              const visual = PILLAR_DISCIPLINES[idx];
              return (
                <div key={pillar.code} data-scroll-item>
                  <SpotlightCard innerClassName="overflow-hidden flex flex-col h-full">
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={visual.img}
                        alt={pillar.title}
                        width={1200}
                        height={800}
                        data-parallax-img
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/85 via-pine-deep/20 to-transparent" />
                      <span className="absolute bottom-4 left-6 inline-flex items-center px-3 py-1 rounded bg-[#071A12]/90 border border-white/25 text-xs font-mono text-emerald-100">
                        {visual.label}
                      </span>
                    </div>
                    <div className="p-7 sm:p-8 space-y-4 flex-1">
                      <h3 className="font-display text-2xl font-bold text-ink">{pillar.title}</h3>
                      <p className="text-sm text-ink-muted leading-relaxed">{pillar.summary}</p>
                      <ul className="space-y-2.5 pt-3 border-t border-hairline">
                        {pillar.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                            <CheckCircle2 size={16} className="text-viridian shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </ScrollRevealShell>
        </div>
      </section>

      {/* Workplace Programs & Independence Notice */}
      <section className="relative py-24 bg-[#E8F0EB] border-t border-hairline/70">
        <InteractiveBackdrop
          imageSrc="/images/bg-cta-emerald-campus.jpg"
          opacityClass="opacity-[0.24]"
          strength={30}
          tintClass="from-[#E8F0EB]/66 via-[#E8F0EB]/44 to-[#E8F0EB]/70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink leading-tight">
              CAP Management, Safety Committees &amp; Complaints Readiness
            </h2>
          </div>

          <ScrollRevealShell className="grid grid-cols-1 lg:grid-cols-3 auto-rows-fr gap-6">
            {ACCORD_DATA.workplacePrograms.map((prog, idx) => (
              <div key={prog.code} data-scroll-item>
                <SpotlightCard innerClassName="p-7 space-y-4 h-full">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-viridian">
                      {WORKPLACE_TRACKS[idx]}
                    </span>
                    <span className="h-px flex-1 bg-hairline max-w-[90px]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink leading-snug">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{prog.description}</p>
                </SpotlightCard>
              </div>
            ))}
          </ScrollRevealShell>

          <div className="rounded-3xl bg-white border border-hairline p-6 sm:p-7 flex items-start gap-4">
            <ShieldAlert size={20} className="text-pine shrink-0 mt-0.5" />
            <p className="text-sm text-ink-muted leading-relaxed">{ACCORD_DATA.independenceNote}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
