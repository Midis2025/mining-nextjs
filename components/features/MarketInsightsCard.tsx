import Link from "next/link";
import { ExternalLink } from "lucide-react";

interface CompanyData {
  name: string;
  ticker: string;
  marketCap: string;
  priceRange: string;
  stage: string;
}

interface MarketInsightsCardProps {
  company: CompanyData;
  relatedCompanies?: string[];
}

export default function MarketInsightsCard({
  company,
  relatedCompanies = ["Goldquest Mining", "Barrick Gold", "Agnico Eagle", "Newcrest"],
}: MarketInsightsCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white">
      <div className="border-b border-gray-100 p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Market Insights
        </h3>
      </div>

      <div className="border-b border-gray-100 p-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded bg-gray-100 text-sm font-bold text-brand-ink">
            {company.ticker.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-brand-ink">{company.name}</p>
            <p className="text-xs text-brand-gold">{company.ticker}</p>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Market Cap:</span>
            <span className="font-semibold text-brand-ink">{company.marketCap}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">52W Range:</span>
            <span className="font-semibold text-brand-ink">{company.priceRange}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Stage:</span>
            <Link href="#" className="font-semibold text-brand-gold hover:underline">
              {company.stage}
            </Link>
          </div>
        </div>

        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded bg-brand-ink py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-ink/90">
          View Full Profile
          <ExternalLink size={12} />
        </button>
      </div>

      <div className="p-4">
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Related Companies
        </h4>
        <div className="flex flex-wrap gap-2">
          {relatedCompanies.map((company) => (
            <span
              key={company}
              className="rounded bg-gray-100 px-3 py-1.5 text-xs font-semibold text-brand-ink"
            >
              {company}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
