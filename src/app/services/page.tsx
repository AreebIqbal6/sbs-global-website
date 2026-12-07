import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CORE_SERVICES, ISO_MATRIX } from "@/data/sbs-data";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ScrollRevealShell } from "@/components/ScrollRevealShell";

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
    <div className="bg-white w-full overflow-x-clip">
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav aria-label="Breadcrumb" className="text-xs text-ink-muted">
            <Link href="/" className="hover:text-pine">
              Home
            </Link>{" "}
            <span className="mx-1.5">/</span>
            <span className="text-ink font-medium">Services</span>
          </nav>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-bold text-ink max-w-4xl leading-[1.04]">
            Management systems &amp; compliance{" "}
            <span className="text-pine">built to pass scrutiny.</span>
          </h1>
          <p className="text-base sm:text-lg text-ink-muted max-w-3xl leading-relaxed">
            Structured across four operational divisions, SBS Globals aligns factory operations,
            value chains, and corporate enterprises with International Accord, Social &amp; ESG, and
            ISO standards.
          </p>
        </div>
      </section>

      {/* Flagship Practices */}
      <section className="py-20 bg-sage-mist border-t border-hairline/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
            International Accord &amp; Social / ESG Practices
          </h2>

          <ScrollRevealShell className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
      <section id="iso-systems" className="py-24 bg-white border-t border-hairline/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink">
              ISO &amp; Sectoral Standards
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              Lean, auditable management systems crafted around your exact factory and corporate
              processes.
            </p>
          </div>

          <ScrollRevealShell className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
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
      <section id="monitoring-auditing" className="py-24 bg-sage-mist border-t border-hairline/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollRevealShell className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
