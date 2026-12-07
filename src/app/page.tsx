import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ESG_ADVISORY_DATA, FAQ_ITEMS } from "@/data/sbs-data";
import { LiquidGlassHero } from "@/components/LiquidGlassHero";
import { InteractiveConsultancyConsole } from "@/components/InteractiveConsultancyConsole";
import { AccordHorizontalAccordion } from "@/components/AccordHorizontalAccordion";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ScrollRevealShell } from "@/components/ScrollRevealShell";
import { ReadinessScopeFinder } from "@/components/ReadinessScopeFinder";
import { FaqAccordion } from "@/components/FaqAccordion";
import { AnimatedMetric } from "@/components/AnimatedMetric";
import { ThreeComplianceGlobe } from "@/components/ThreeComplianceGlobe";
import { ScrubbedStatement } from "@/components/ScrubbedStatement";
import { InteractiveIsoExplorer } from "@/components/InteractiveIsoExplorer";
import { InteractiveBackdrop } from "@/components/InteractiveBackdrop";
import {
  FrostedLiquidBand,
  SECTION_FROSTED_GLASS_CONFIG,
} from "@/components/FrostedLiquidBand";

export const metadata: Metadata = {
  title: "SBS Globals | International Accord, Social/ESG & Management Systems Consultancy",
  description:
    "Independent technical consultancy in Pakistan and Saudi Arabia delivering International Accord & Pakistan Accord compliance, Social Compliance & GRI ESG readiness, ISO management systems, and industrial training.",
  alternates: {
    canonical: "https://sbsglobals.vercel.app/",
  },
};

const ACCORD_METRICS = [
  { value: 145, suffix: "+", label: "Global Brands in Pakistan Accord" },
  { value: 457, suffix: "+", label: "Covered Factories in Pakistan" },
  { value: 522, suffix: "K+", label: "Protected Textile Workers" },
  { value: 4, suffix: " Pillars", label: "Fire · Electrical · Structural · Boiler" },
] as const;

const ESG_DOMAIN_LABELS = [
  "Human Rights & Labor",
  "ESG & GRI Reporting",
  "Life Safety Engineering",
  "Capacity & CAP Closure",
  "Ethical Supply Chains",
] as const;

export default function HomePage() {
  return (
    <div className="bg-[#EEF4F0] w-full overflow-x-clip">
      {/* 1. REAL WEBGL REFRACTIVE FROSTED LIQUID GLASS HERO (@ybouane/liquidglass, ZERO FLASH, ZERO DRAG, ZERO CSS BLUR) */}
      <LiquidGlassHero />

      {/* 2. INTERACTIVE PRACTICE CONSOLE OVER VISIBLE MOUSE-FOLLOWING PHOTOGRAPHY */}
      <section className="relative py-16 sm:py-20 bg-[#EEF4F0] border-b border-hairline">
        <InteractiveBackdrop
          imageSrc="/images/bg-advisory-architecture.jpg"
          opacityClass="opacity-[0.26]"
          strength={34}
          tintClass="from-[#EEF4F0]/60 via-[#EEF4F0]/36 to-[#EEF4F0]/64"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2.5">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-viridian">
              Core Advisory Divisions
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink leading-tight">
              Inspect our practice scopes &amp; typical turnaround
            </h2>
          </div>
          <InteractiveConsultancyConsole />
        </div>
      </section>

      {/* 3. INTERNATIONAL ACCORD — SILKY HORIZONTAL ACCORDION + DIGIT-WISE COUNTERS */}
      <section className="relative py-24 sm:py-28 bg-[#E8F0EB] border-b border-hairline">
        <InteractiveBackdrop
          imageSrc="/images/bg-industrial-steel-hall.jpg"
          opacityClass="opacity-[0.24]"
          strength={36}
          objectPositionClass="object-top"
          tintClass="from-[#E8F0EB]/64 via-[#E8F0EB]/40 to-[#E8F0EB]/68"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-3.5">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-viridian">
                Flagship Practice 01
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold text-ink leading-[1.06]">
                International Accord &amp; Pakistan Accord{" "}
                <span className="text-pine">Consultancy.</span>
              </h2>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                We prepare covered and prospective factories across all four Accord engineering
                disciplines, manage timebound Corrective Action Plan (CAP) remediation, and train
                joint worker-management Safety Committees before official inspections.
              </p>
            </div>

            <Link
              href="/international-accord/"
              className="btn-pill inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-pine hover:bg-pine-hover text-white text-sm font-semibold shrink-0 self-start lg:self-end"
            >
              <span>Inspect Accord practice</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <AccordHorizontalAccordion />

          {/* Viewport-Triggered Slow Digit-by-Digit Odometer Metrics Strip */}
          <div className="rounded-xl bg-white/95 border border-hairline p-7 sm:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8 shadow-[0_12px_36px_-24px_rgba(7,46,30,0.18)]">
            {ACCORD_METRICS.map((stat) => (
              <div key={stat.label} className="space-y-2 border-l-2 border-pine/25 pl-4">
                <p className="text-3xl sm:text-4xl font-bold text-pine tracking-tight">
                  <AnimatedMetric value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs sm:text-sm text-ink-muted leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 60FPS GPU SCRUBBED EDITORIAL STATEMENT OVER VISIBLE PARALLAX PHOTOGRAPHY */}
      <section className="relative py-20 sm:py-28 bg-[#EEF4F0] border-b border-hairline">
        <InteractiveBackdrop
          imageSrc="/images/bg-engineering-blueprints.jpg"
          opacityClass="opacity-[0.30]"
          strength={36}
          tintClass="from-[#EEF4F0]/58 via-[#EEF4F0]/34 to-[#EEF4F0]/62"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrubbedStatement />
        </div>
      </section>

      {/* 5. SOCIAL COMPLIANCE & ESG ADVISORY — TRUE STICKY SPLIT CHAPTER (NO overflow-hidden on section!) */}
      <section className="relative py-24 sm:py-32 bg-[#EAF2ED] border-b border-hairline">
        <InteractiveBackdrop
          imageSrc="/images/bg-textile-loom-studio.jpg"
          opacityClass="opacity-[0.24]"
          strength={34}
          tintClass="from-[#EAF2ED]/66 via-[#EAF2ED]/44 to-[#EAF2ED]/70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Pinned Column — stays pinned while the 5 right-hand cards scroll past! */}
            <div
              data-sticky-esg="true"
              className="lg:col-span-5 lg:sticky lg:top-28 space-y-6"
            >
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-viridian">
                Flagship Practice 02
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold text-ink leading-[1.06]">
                Social Compliance &amp;{" "}
                <span className="text-pine">ESG Readiness, End to End.</span>
              </h2>
              <p className="text-base sm:text-[17px] text-ink-muted leading-relaxed">
                Global buyer audits evaluate your entire social, environmental, and life-safety
                posture through APSCA-registered auditors. SBS Globals closes every gap across all
                five HRDD, ESG, and life-safety pillars before third-party verification begins.
              </p>

              <div className="rounded-xl overflow-hidden border border-hairline shadow-sm">
                <img
                  src="/images/textile-production.jpg"
                  alt="Ethical textile manufacturing and ESG compliance preparation"
                  width={1200}
                  height={900}
                  className="w-full h-60 sm:h-64 object-cover"
                />
              </div>

              <div className="pt-1">
                <Link
                  href="/social-esg/"
                  className="btn-pill inline-flex items-center gap-2 px-6 py-3 rounded-md bg-pine hover:bg-pine-hover text-white text-sm font-semibold"
                >
                  <span>Explore all 5 Social &amp; ESG domains</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>

            {/* Right Scrolling 5-Domain Editorial Stack */}
            <ScrollRevealShell className="lg:col-span-7 space-y-6">
              {ESG_ADVISORY_DATA.pillars.map((pillar, idx) => (
                <div key={pillar.code} data-scroll-item>
                  <SpotlightCard innerClassName="p-7 sm:p-8 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-mono uppercase tracking-[0.14em] text-viridian">
                        {ESG_DOMAIN_LABELS[idx]}
                      </span>
                      <span className="h-px flex-1 bg-hairline max-w-[120px]" aria-hidden="true" />
                    </div>
                    <h3 className="text-2xl font-bold text-ink leading-snug">{pillar.title}</h3>
                    <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                      {pillar.summary}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-hairline">
                      {pillar.deliverables.slice(0, 2).map((del) => (
                        <li
                          key={del}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-ink leading-snug"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-viridian shrink-0 mt-0.5"
                          />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </div>
              ))}
            </ScrollRevealShell>
          </div>
        </div>
      </section>

      {/* 6. FIXED-SIZE 3D EARTH + FIXED-HEIGHT FROSTED LIQUID GLASS ISO & TRAINING SHOWCASE */}
      <section className="relative py-24 sm:py-28 bg-[#E6EFEA] border-b border-hairline">
        <InteractiveBackdrop
          imageSrc="/images/bg-global-export-corridor.jpg"
          opacityClass="opacity-[0.22]"
          strength={34}
          tintClass="from-[#E6EFEA]/68 via-[#E6EFEA]/46 to-[#E6EFEA]/72"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3.5">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-viridian">
              Regional Presence &amp; Standards
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold text-ink leading-[1.06]">
              Advisory, ISO Systems &amp; Global Corridors{" "}
              <span className="text-pine">Built for Real Plants.</span>
            </h2>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              Inspect our active compliance corridors across Pakistan, Saudi Arabia, and European
              buyer networks — paired with frosted liquid glass ISO system scoping and on-ground
              factory training.
            </p>
          </div>

          {/* Photorealistic NASA Blue Marble 3D Earth (Fixed height — zero resize!) */}
          <ThreeComplianceGlobe />

          {/* Real @ybouane/liquidglass Frosted Showcase Band (Locked uniform height — zero resize!) */}
          <FrostedLiquidBand
            id="sbs-iso-liquid-root"
            backgroundSrc="/images/bg-iso-precision-lab.jpg"
            backgroundAlt="Modern precision quality control and calibration laboratory glassware"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8 lg:p-10 lg:items-stretch"
          >
            <div
              data-liquid-glass="true"
              data-config={SECTION_FROSTED_GLASS_CONFIG}
              className="sbs-liquid-shell lg:col-span-7 lg:h-[520px] relative z-[2] p-7 sm:p-9 rounded-[24px]"
            >
              <div className="relative z-[2] h-full">
                <InteractiveIsoExplorer variant="frosted" />
              </div>
            </div>

            <div
              data-liquid-glass="true"
              data-config={SECTION_FROSTED_GLASS_CONFIG}
              className="sbs-liquid-shell lg:col-span-5 lg:h-[520px] relative z-[2] p-7 sm:p-9 rounded-[24px]"
            >
              <div className="relative z-[2] flex flex-col justify-between h-full gap-6 text-white">
                <div className="space-y-4">
                  <div className="relative h-48 rounded-xl overflow-hidden border border-white/20">
                    <img
                      src="/images/training-workshop.jpg"
                      alt="SBS Globals Lead Auditor and Safety Committee capacity building"
                      width={1200}
                      height={800}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-white [text-shadow:0_1px_14px_rgba(0,0,0,0.85)]">
                    Training &amp; Capacity Building
                  </h3>
                  <p className="text-sm text-white leading-relaxed [text-shadow:0_1px_12px_rgba(0,0,0,0.9)]">
                    Lead Auditor, Internal Auditor, Accord Safety Committee preparation, and
                    dialogue-based action learning for shop-floor productivity.
                  </p>
                </div>
                <Link
                  href="/training/"
                  className="inline-flex items-center gap-1.5 self-start px-4 py-2 rounded-md bg-[#072E1E]/90 hover:bg-[#072E1E] text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  <span>View curriculum tracks</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </FrostedLiquidBand>
        </div>
      </section>

      {/* 7. INTERACTIVE SCOPE & READINESS PLANNER */}
      <section className="relative py-24 sm:py-28 bg-[#EEF4F0] border-b border-hairline">
        <InteractiveBackdrop
          imageSrc="/images/bg-compliance-inspection.jpg"
          opacityClass="opacity-[0.22]"
          strength={34}
          tintClass="from-[#EEF4F0]/68 via-[#EEF4F0]/48 to-[#EEF4F0]/72"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-viridian">
              Scope Planner
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold text-ink leading-[1.08]">
              Plan Your Roadmap Before{" "}
              <span className="text-pine">Inspectors Arrive.</span>
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              Preview realistic timelines and deliverables for International Accord, Social &amp;
              ESG compliance, a combined export pack, or ISO management systems.
            </p>
          </div>
          <ReadinessScopeFinder />
        </div>
      </section>

      {/* 8. EXECUTIVE FAQ (Sticky Left Column — NO overflow-hidden on section!) */}
      <section className="relative py-24 sm:py-28 bg-[#E7F0EA] border-b border-hairline">
        <InteractiveBackdrop
          imageSrc="/images/bg-governance-atrium.jpg"
          opacityClass="opacity-[0.22]"
          strength={32}
          tintClass="from-[#E7F0EA]/68 via-[#E7F0EA]/48 to-[#E7F0EA]/72"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-viridian">
              Governance &amp; Independence
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink leading-tight">
              Clear answers on scope &amp; independence
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Everything plant directors and compliance teams ask before initiating a pre-inspection
              or ESG consultancy engagement.
            </p>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </section>

      {/* 9. REAL FROSTED LIQUID GLASS ARCHITECTURAL CALLOUT BAND */}
      <section className="relative py-20 sm:py-24 bg-[#EEF4F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FrostedLiquidBand
            id="sbs-cta-liquid-root"
            backgroundSrc="/images/bg-cta-emerald-campus.jpg"
            backgroundAlt="Modern international glass corporate headquarters architecture"
            className="p-6 sm:p-10 lg:p-14"
          >
            <div
              data-liquid-glass="true"
              data-config={SECTION_FROSTED_GLASS_CONFIG}
              className="sbs-liquid-shell relative z-[2] p-8 sm:p-12 rounded-[24px]"
            >
              <div className="relative z-[2] flex flex-col lg:flex-row lg:items-end justify-between gap-8 text-white">
                <div className="max-w-2xl space-y-4">
                  <h2 className="text-3xl sm:text-5xl font-bold leading-[1.06] [text-shadow:0_2px_20px_rgba(0,0,0,0.65)]">
                    Ready to close every compliance gap with confidence?
                  </h2>
                  <p className="text-base sm:text-lg text-white/90 leading-relaxed [text-shadow:0_1px_10px_rgba(0,0,0,0.65)]">
                    Engage SBS Globals for a confidential International Accord, Social &amp; ESG, or
                    ISO baseline assessment — backed by on-ground engineers in Faisalabad and
                    Riyadh.
                  </p>
                </div>
                <Link
                  href="/contact/?mode=audit"
                  className="btn-pill inline-flex items-center gap-2.5 px-7 py-3.5 rounded-md bg-white hover:bg-mint-soft text-pine-deep text-sm font-semibold shrink-0 self-start lg:self-end shadow-md"
                >
                  <span>Start factory assessment</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </FrostedLiquidBand>
        </div>
      </section>
    </div>
  );
}
