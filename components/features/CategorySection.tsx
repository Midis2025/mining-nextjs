import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import ArticleMeta from "@/components/ui/ArticleMeta";
import OptimizedImage from "@/components/ui/OptimizedImage";
import type { NewsArticle } from "@/services/api/news";

interface CategorySectionProps {
  categoryName: string;
  categorySlug: string;
  articles: NewsArticle[];
}

function FeaturedCard({ article }: { article: NewsArticle }) {
  return (
    <article className="group grid grid-cols-1 gap-6 md:grid-cols-2">
      <Link href={`/article/${article.slug}`} className="block">
        <div className="relative h-64 overflow-hidden rounded-sm">
          <OptimizedImage
            src={article.image}
            alt={article.title}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 28rem"
          />
        </div>
      </Link>
      <div className="flex flex-col justify-center">
        <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
          {article.category}
        </span>
        <Link href={`/article/${article.slug}`}>
          <h2 className="mt-3 text-xl font-bold capitalize leading-tight text-navy transition-colors hover:text-coral">
            {article.title}
          </h2>
        </Link>
        <ArticleMeta author={article.author} date={article.date} justify="between" />
        {article.excerpt && (
          <p className="mt-3 text-sm leading-relaxed text-gray-500 line-clamp-3">
            {article.excerpt}
          </p>
        )}
        <Link
          href={`/article/${article.slug}`}
          className="mt-4 inline-flex items-center gap-2 self-start border border-gray-200 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-navy transition-colors hover:border-coral hover:text-coral"
        >
          Read More
          <ArrowRight className="size-3" />
        </Link>
      </div>
    </article>
  );
}

function ListItem({ article, index }: { article: NewsArticle; index: number }) {
  return (
    <article className="group flex gap-4 border-b border-gray-200 py-5 last:border-b-0 last:pb-0">
      <span className="shrink-0 text-2xl font-semibold leading-none text-gray-300">
        {index + 1}.
      </span>
      <div className="flex-1 min-w-0">
        <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
          {article.category}
        </span>
        <Link href={`/article/${article.slug}`}>
          <h3 className="mt-1 text-base font-semibold capitalize leading-snug text-navy transition-colors group-hover:text-coral">
            {article.title}
          </h3>
        </Link>
        <ArticleMeta date={article.date} />
      </div>
    </article>
  );
}

export default function CategorySection({
  categoryName,
  articles,
}: CategorySectionProps) {
  if (articles.length === 0) return null;

  const [featured, ...rest] = articles;

  return (
    <section className="w-full py-12">
      <SectionTitle title={categoryName} />

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <FeaturedCard article={featured} />
        </div>

        <div className="border-gray-200 lg:col-span-5 lg:border-l lg:pl-6">
          <div>
            {rest.slice(0, 4).map((article, i) => (
              <ListItem key={article.id} article={article} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
