import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { ESG_ADVISORY_DATA } from "@/data/sbs-data";
import { SpotlightCard } from "@/components/SpotlightCard";
import { AnimatedMetric } from "@/components/AnimatedMetric";
import { ScrollRevealShell } from "@/components/ScrollRevealShell";
import { InteractiveBackdrop } from "@/components/InteractiveBackdrop";

export const metadata: Metadata = {
  title: "Social Compliance, HRDD & ESG Advisory Services",
  description:
    "SBS Globals provides independent social compliance, Human Rights Due Diligence (HRDD), GRI Sustainability, Fire Electrical & Building Safety (FEBS), Training & Remediation, and Ethical Sourcing advisory.",
  alternates: {
    canonical: "https://sbsglobals.vercel.app/social-esg/",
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
      name: "Social Compliance & ESG Advisory",
      item: "https://sbsglobals.vercel.app/social-esg/",
    },
  ],
};

const ESG_METRICS = [
  { value: 5, suffix: " Domains", label: "HRDD · ESG · FEBS · Training · Sourcing" },
  { value: 5, suffix: " Verticals", label: "Apparel · Home · Technical · Eco Textiles" },
  { value: 100, suffix: "%", label: "APSCA CSCA Audit-Ready Alignment" },
  { value: 2, suffix: " Hubs", label: "Pakistan & Saudi Arabia On-Ground Desks" },
] as const;

const ESG_DOMAIN_LABELS = [
  "Human Rights Due Diligence",
  "Sustainability & GRI ESG",
  "Fire, Electrical & Building Safety",
  "Training & Root-Cause CAP",
  "Ethical Product & Sourcing",
] as const;

const TEXTILE_VERTICALS = [
  "Fashion & Apparel Manufacturing",
  "Home Textiles & Furnishings",
  "Industrial & Technical Textiles",
  "Sportswear & Performance Fabrics",
  "Sustainable & Eco-Friendly Textiles (GOTS · OEKO-TEX · BCI)",
] as const;

export default function SocialEsgPage() {
  return (
    <div className="bg-[#EEF4F0] w-full overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Editorial Hero */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-24 bg-[#EEF4F0]">
        <InteractiveBackdrop
          imageSrc="/images/bg-governance-atrium.jpg"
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
            <span className="text-ink font-medium">Social Compliance &amp; ESG Advisory</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-bold text-ink leading-[1.04]">
                Social Compliance,{" "}
                <span className="text-pine">HRDD &amp; ESG Advisory.</span>
              </h1>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
                {ESG_ADVISORY_DATA.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/contact/?mode=audit"
                  className="btn-pill group inline-flex items-center gap-3.5 pl-6 pr-2 py-2 rounded-full bg-pine hover:bg-pine-hover text-white text-sm font-semibold"
                >
                  <span>Request HRDD &amp; ESG gap audit</span>
                  <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
                <Link
                  href="/services/"
                  className="btn-pill inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/90 hover:bg-white text-pine text-sm font-semibold border border-hairline shadow-xs"
                >
                  <span>Explore ISO &amp; Services</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bezel-shell">
                <div className="bezel-core overflow-hidden">
                  <img
                    src="/images/esg-compliance-advisory.jpg"
                    alt="ESG sustainability and social compliance advisory workspace"
                    width={1200}
                    height={801}
                    fetchPriority="high"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6 grid grid-cols-2 gap-5 bg-pine-deep text-white">
                    {ESG_METRICS.map((stat) => (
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

      {/* Narrative Context */}
      <section className="relative py-20 bg-[#E8F0EB] border-t border-hairline/70">
        <InteractiveBackdrop
          imageSrc="/images/bg-cta-emerald-campus.jpg"
          opacityClass="opacity-[0.24]"
          strength={32}
          tintClass="from-[#E8F0EB]/66 via-[#E8F0EB]/44 to-[#E8F0EB]/70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
              Preparing your facility for buyer social, ESG &amp; safety audits
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-base text-ink-muted leading-relaxed">
            <p>{ESG_ADVISORY_DATA.overview}</p>
            <p>
              Whether you are preparing for a first-time Human Rights Due Diligence evaluation,
              structuring GRI sustainability disclosures for European and North American buyers, or
              remediating Fire, Electrical &amp; Building Safety (FEBS) observations, SBS Globals
              embeds directly with your HR, EHS, and engineering leadership until every finding is
              closed cleanly.
            </p>
          </div>
        </div>
      </section>

      {/* 5 Social & ESG Domains — Full-Width 12-Col Grid & Mouse-Following Photography */}
      <section className="relative py-24 sm:py-28 bg-[#EEF4F0] border-t border-hairline/70">
        <InteractiveBackdrop
          imageSrc="/images/bg-textile-loom-studio.jpg"
          opacityClass="opacity-[0.24]"
          strength={30}
          stickyViewport
          tintClass="from-[#EEF4F0]/66 via-[#EEF4F0]/46 to-[#EEF4F0]/72"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink leading-tight">
              Five Social Compliance &amp; ESG Service Areas
            </h2>
          </div>

          <ScrollRevealShell className="space-y-6">
            {ESG_ADVISORY_DATA.pillars.map((pillar, idx) => (
              <div key={pillar.code} data-scroll-item>
                <SpotlightCard innerClassName="p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-viridian">
                        {ESG_DOMAIN_LABELS[idx]}
                      </span>
                      <span className="h-px flex-1 bg-hairline max-w-[100px]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>
                  <div className="lg:col-span-7 lg:border-l lg:border-hairline lg:pl-8">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-3.5">
                      {pillar.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 h-full text-sm text-ink bg-sage-mist/70 border border-hairline/80 rounded-2xl p-4"
                        >
                          <CheckCircle2 size={16} className="text-viridian shrink-0 mt-0.5" />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </ScrollRevealShell>
        </div>
      </section>

      {/* Supported Sectors + Independence */}
      <section className="relative py-20 bg-[#E8F0EB] border-t border-hairline/70">
        <InteractiveBackdrop
          imageSrc="/images/bg-advisory-architecture.jpg"
          opacityClass="opacity-[0.24]"
          strength={30}
          tintClass="from-[#E8F0EB]/66 via-[#E8F0EB]/44 to-[#E8F0EB]/70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="font-display text-3xl font-bold text-ink">
                Industries supported under our Social &amp; ESG practice
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Tailored for apparel, home textiles, technical fabrics, and multi-tier industrial
                exporters supplying European, UK, US, and GCC brands.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-3">
              {TEXTILE_VERTICALS.map((sector) => (
                <div
                  key={sector}
                  className="flex items-center gap-3 h-full px-5 py-4 rounded-2xl bg-white border border-hairline text-sm font-medium text-ink"
                >
                  <CheckCircle2 size={16} className="text-pine shrink-0" />
                  <span>{sector}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-hairline p-6 sm:p-7 flex items-start gap-4">
            <ShieldAlert size={20} className="text-pine shrink-0 mt-0.5" />
            <p className="text-sm text-ink-muted leading-relaxed">
              {ESG_ADVISORY_DATA.independenceNote}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
