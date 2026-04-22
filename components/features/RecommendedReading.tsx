import Link from "next/link";
import { slugify } from "@/lib/slugify";

interface RecommendedArticle {
  category: string;
  categoryColor: "blue" | "green";
  title: string;
  timeAgo: string;
}

interface RecommendedReadingProps {
  articles?: RecommendedArticle[];
}

const defaultArticles: RecommendedArticle[] = [
  {
    category: "Gold Sector",
    categoryColor: "blue",
    title: "Central Banks Continue Gold Binge: What it Means for Explorers",
    timeAgo: "2 hours ago",
  },
  {
    category: "Market Data",
    categoryColor: "green",
    title: "Top 5 Junior Mining Stocks to Watch in Q2 2026",
    timeAgo: "5 hours ago",
  },
  {
    category: "Analysis",
    categoryColor: "blue",
    title: "Understanding the Romero-Style Geologic Model",
    timeAgo: "Yesterday",
  },
];

export default function RecommendedReading({
  articles = defaultArticles,
}: RecommendedReadingProps) {
  const categoryColors = {
    blue: "text-brand-gold",
    green: "text-emerald-600",
  };

  return (
    <div className="mt-6">
      <h3 className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
        Recommended Reading
      </h3>

      <div className="mt-4 space-y-6">
        {articles.map((article, index) => {
          const slug = slugify(article.title);
          return (
            <Link key={index} href={`/article/${slug}`} className="group block">
              <span
                className={`text-xs font-semibold tracking-tight uppercase ${categoryColors[article.categoryColor]}`}
              >
                {article.category}
              </span>
              <h4 className="text-brand-ink group-hover:text-brand-gold mt-1 text-sm leading-snug font-semibold transition-colors">
                {article.title}
              </h4>
              <p className="mt-1 text-xs text-gray-500 uppercase">{article.timeAgo}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
