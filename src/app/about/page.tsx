import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/data/sbs-data";
import { SpotlightCard } from "@/components/SpotlightCard";
import { AnimatedMetric } from "@/components/AnimatedMetric";
import { ScrollRevealShell } from "@/components/ScrollRevealShell";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about SBS Globals — an independent management systems consultancy, training, and supply-chain monitoring firm operating from Faisalabad, Pakistan and Riyadh, Saudi Arabia.",
  alternates: {
    canonical: "https://sbsglobals.vercel.app/about/",
  },
};

const METHODOLOGY = [
  {
    title: "Baseline Diagnostic & Floor Reality",
    detail:
      "We begin directly on the production floor — evaluating fire, electrical, structural, boiler, labor, and ISO controls against exact buyer and statutory expectations.",
  },
  {
    title: "Prioritized Engineering Roadmap",
    detail:
      "Every finding is sequenced by life-safety severity, buyer timeline, and capital efficiency so leadership invests in lasting fixes.",
  },
  {
    title: "Hands-On Remediation & Training",
    detail:
      "Our engineers and facilitators work alongside your EHS, HR, and maintenance teams to close CAP actions, build lean SOPs, and prepare Safety Committees.",
  },
  {
    title: "Evidence-Backed Mock Verification",
    detail:
      "Prior to official International Accord, social/ESG, or third-party certification visits, we execute a full mock audit to eliminate surprises.",
  },
] as const;

const ABOUT_METRICS = [
  { value: 2, suffix: " Hubs", label: "Faisalabad HQ & Riyadh Regional Office" },
  { value: 4, suffix: " Phases", label: "Diagnostic to Mock-Audit Execution" },
  { value: 8, suffix: "+", label: "ISO & Sectoral Frameworks Supported" },
  { value: 100, suffix: "%", label: "Independent Consultancy Separation" },
] as const;

export default function AboutPage() {
  return (
    <div className="bg-white w-full overflow-x-clip">
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <nav aria-label="Breadcrumb" className="text-xs text-ink-muted">
            <Link href="/" className="hover:text-pine">
              Home
            </Link>{" "}
            <span className="mx-1.5">/</span>
            <span className="text-ink font-medium">About SBS Globals</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-bold text-ink leading-[1.04]">
                Independent advisory grounded in{" "}
                <span className="text-pine">technical integrity.</span>
              </h1>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
                SBS Globals brings together management systems consultants, safety engineers,
                auditors, and corporate trainers to help organizations integrate business
                essentials, close global buyer compliance gaps, and build enduring operational
                resilience.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="bezel-shell">
                <div className="bezel-core overflow-hidden">
                  <img
                    src="/images/advisory-boardroom.jpg"
                    alt="Modern architectural headquarters representing SBS Globals"
                    width={1200}
                    height={800}
                    fetchPriority="high"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Viewport-Triggered Animated Metrics Strip */}
          <div className="bezel-shell">
            <div className="bezel-core p-7 sm:p-9 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {ABOUT_METRICS.map((stat) => (
                <div key={stat.label} className="space-y-1.5">
                  <p className="font-display text-3xl sm:text-4xl font-bold text-pine">
                    <AnimatedMetric value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-xs sm:text-sm text-ink-muted leading-snug">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Independence — Zero AI Icon Boxes */}
      <section className="py-20 bg-sage-mist border-t border-hairline/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollRevealShell className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                tag: "Core Mandate",
                title: "Our Mission",
                body: "To serve as a trusted management system and compliance services firm through Advisory, Training, and Monitoring — anchored in integrity, originality, and practical solutions.",
              },
              {
                tag: "Regional Horizon",
                title: "Our Vision",
                body: "To elevate executive capability, industrial safety, and global market readiness across Pakistan and Saudi Arabia so partner enterprises thrive under international standards.",
              },
              {
                tag: "Zero Conflict",
                title: "Independence Charter",
                body: "SBS Globals operates strictly as an independent consultancy, capacity-building, and second-party monitoring firm, maintaining clean separation from official Accord and accredited certification authorities.",
              },
            ].map(({ tag, title, body }) => (
              <div key={title} data-scroll-item>
                <SpotlightCard innerClassName="p-7 sm:p-8 space-y-4 h-full">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-viridian">{tag}</span>
                    <span className="h-px flex-1 bg-hairline max-w-[84px]" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-ink">{title}</h2>
                  <p className="text-sm text-ink-muted leading-relaxed">{body}</p>
                </SpotlightCard>
              </div>
            ))}
          </ScrollRevealShell>
        </div>
      </section>

      <section className="py-24 bg-white border-t border-hairline/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink max-w-2xl leading-tight">
            Four-Phase Execution Methodology
          </h2>

          <ScrollRevealShell className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {METHODOLOGY.map((item, idx) => (
              <div key={item.title} data-scroll-item>
                <SpotlightCard innerClassName="p-7 space-y-3 h-full">
                  <span className="tabular-nums font-display text-2xl font-bold text-pine">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-xl font-bold text-ink leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{item.detail}</p>
                </SpotlightCard>
              </div>
            ))}
          </ScrollRevealShell>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-hairline/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-viridian">
              Leadership &amp; Practice Specialists
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink leading-tight">
              Meet the SBS Globals Team
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Our management systems consultants, operations directors, compliance officers, and
              corporate trainers leading engagements across Pakistan and Saudi Arabia.
            </p>
          </div>
          <div className="rounded-xl overflow-hidden border border-hairline bg-white p-4 sm:p-6">
            <img
              src="/images/sbs-team.jpg"
              alt="SBS Globals leadership and compliance advisory team"
              width={1280}
              height={690}
              className="w-full h-auto object-contain rounded-lg"
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-sage-mist border-t border-hairline/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
              Operating across Pakistan &amp; Saudi Arabia
            </h2>
            <Link
              href="/contact/"
              className="btn-pill group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-pine hover:bg-pine-hover text-white text-sm font-semibold self-start"
            >
              <span>Contact our team</span>
              <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight size={14} />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SITE_CONFIG.offices.map((office) => (
              <SpotlightCard key={office.id} innerClassName="p-7 sm:p-8 space-y-3 h-full">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-viridian">{office.region}</span>
                  <MapPin size={16} className="text-pine" />
                </div>
                <h3 className="font-display text-2xl font-bold text-ink">{office.city}</h3>
                <p className="text-sm text-ink-muted">{office.address}</p>
                <p className="flex items-center gap-2 text-xs text-ink pt-1">
                  <CheckCircle2 size={14} className="text-viridian shrink-0" />
                  <span>{office.hours}</span>
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
