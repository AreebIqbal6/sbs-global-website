import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TrainingCatalog } from "@/components/TrainingCatalog";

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
    <div className="bg-white w-full overflow-x-clip">
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-ink-muted">
            <Link href="/" className="hover:text-pine">
              Home
            </Link>{" "}
            <span className="mx-1.5">/</span>
            <span className="text-ink font-medium">Training Academy</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-bold text-ink leading-[1.04]">
                Practical training that embeds{" "}
                <span className="text-pine">daily plant discipline.</span>
              </h1>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
                From ISO Lead &amp; Internal Auditor certifications to International Accord Safety
                Committee readiness, HRDD &amp; ESG workshops, and dialogue-based action learning —
                delivered on-site across Pakistan and Saudi Arabia.
              </p>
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-sage-mist border-t border-hairline/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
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
              href="/contact/?standard=Training%20%26%20Capacity%20Building%20Workshop"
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
