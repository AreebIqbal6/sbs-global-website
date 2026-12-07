import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-white pt-40 pb-28">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink leading-tight">
          Page not found
        </h1>
        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          The page you requested may have moved. Return to the SBS Globals homepage or open our
          International Accord and Social &amp; ESG consultancy practices directly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="btn-pill inline-flex items-center gap-2 bg-pine hover:bg-pine-hover text-white text-sm font-semibold px-6 py-3 rounded-full"
          >
            <ArrowLeft size={15} />
            <span>Return home</span>
          </Link>
          <Link
            href="/international-accord/"
            className="btn-pill inline-flex items-center gap-1.5 bg-sage-mist hover:bg-mint-soft text-pine text-sm font-semibold px-5 py-3 rounded-full border border-hairline"
          >
            <span>International Accord</span>
            <ArrowUpRight size={14} />
          </Link>
          <Link
            href="/social-esg/"
            className="btn-pill inline-flex items-center gap-1.5 bg-sage-mist hover:bg-mint-soft text-pine text-sm font-semibold px-5 py-3 rounded-full border border-hairline"
          >
            <span>Social &amp; ESG</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
