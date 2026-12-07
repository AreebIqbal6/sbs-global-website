import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TrainingCatalog } from "@/components/TrainingCatalog";
import { AnimatedMetric } from "@/components/AnimatedMetric";
import { InteractiveBackdrop } from "@/components/InteractiveBackdrop";

const TRAINING_METRICS = [
  { value: 6, suffix: " Tracks", label: "Accord · ESG · FEBS · ISO" },
  { value: 8, suffix: " Modules", label: "Accord Safety Committee Prep" },
  { value: 2, suffix: " Regions", label: "On-Site Pakistan & Saudi Arabia" },
  { value: 100, suffix: "%", label: "Floor-Applied Action Learning" },
] as const;

export const metadata: Metadata = {
  title: "Training & Capacity Building Division",
  description:
    "SBS Globals Training & Capacity Building programs covering International Accord Safety Committees, HRDD & GRI ESG, Fire/Electrical/Boiler Safety, ISO Lead & Internal Auditor courses, and dialogue-based action learning.",
  alternates: {
    canonical: "https://sbsglobals.vercel.app/training/",
  },
};

export default function TrainingPage() {
  return (
    <div className="bg-[#EEF4F0] w-full overflow-x-clip">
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
            <span className="text-ink font-medium">Training Academy</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-bold text-ink leading-[1.04]">
                Practical training that embeds{" "}
                <span className="text-pine">daily plant discipline.</span>
              </h1>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
                From ISO Lead &amp; Internal Auditor certifications to International Accord Safety
                Committee readiness, HRDD &amp; ESG workshops, and dialogue-based action learning —
                delivered on-site across Pakistan and Saudi Arabia.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/contact/?mode=cohort"
                  className="btn-pill group inline-flex items-center gap-3.5 pl-6 pr-2 py-2 rounded-full bg-pine hover:bg-pine-hover text-white text-sm font-semibold"
                >
                  <span>Book an in-plant cohort</span>
                  <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="bezel-shell">
                <div className="bezel-core overflow-hidden">
                  <img
                    src="/images/training-workshop.jpg"
                    alt="Corporate management systems and industrial safety capacity-building workshop"
                    width={1200}
                    height={800}
                    fetchPriority="high"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6 grid grid-cols-2 gap-5 bg-pine-deep text-white">
                    {TRAINING_METRICS.map((stat) => (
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

      <section className="relative py-20 sm:py-24 bg-[#E8F0EB] border-t border-hairline/70">
        <InteractiveBackdrop
          imageSrc="/images/bg-compliance-inspection.jpg"
          opacityClass="opacity-[0.24]"
          strength={32}
          tintClass="from-[#E8F0EB]/66 via-[#E8F0EB]/44 to-[#E8F0EB]/70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                Curriculum Tracks
              </h2>
              <p className="text-sm sm:text-base text-ink-muted">
                Filter by competency level for your engineers, internal auditors, safety committees,
                or leadership team.
              </p>
            </div>
            <Link
              href="/contact/?mode=cohort&standard=Training%20%26%20Capacity%20Building%20Workshop"
              className="btn-pill group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-pine hover:bg-pine-hover text-white text-xs sm:text-sm font-semibold shrink-0 self-start"
            >
              <span>Request in-house calendar</span>
              <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight size={14} />
              </span>
            </Link>
          </div>

          <TrainingCatalog />
        </div>
      </section>
    </div>
  );
}
