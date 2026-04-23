import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import OptimizedImage from "@/components/ui/OptimizedImage";
import type { NewsArticle } from "@/services/api/news";

interface CategorySectionProps {
  categoryName: string;
  categorySlug: string;
  articles: NewsArticle[];
}

function RightItem({ article }: { article: NewsArticle }) {
  return (
    <article className="group border-b border-gray-200 py-4 first:pt-0 last:border-b-0 last:pb-0">
      <Link href={`/article/${article.slug}`}>
        <h3 className="text-navy group-hover:text-coral line-clamp-2 text-sm leading-snug font-semibold capitalize transition-colors">
          {article.title}
        </h3>
      </Link>
      <div className="mt-1.5 flex flex-col gap-0.5">
        {article.author && <span className="text-xs text-gray-600">By {article.author}</span>}
        <span className="text-xs text-gray-600">{article.date}</span>
      </div>
    </article>
  );
}

export default function CategorySection({ categoryName, articles }: CategorySectionProps) {
  if (articles.length === 0) return null;

  const featured = articles[0];
  const listItems = articles.slice(1, 4);

  return (
    <section className="w-full py-10">
      <SectionTitle title={categoryName} />

      <div className="mt-6 grid grid-cols-1 items-start gap-0 lg:grid-cols-[3fr_2fr]">
        {/* Left: image + featured article text */}
        <div className="flex gap-5 border-gray-200 lg:border-r lg:pr-8">
          {/* Image stretches to full height of the text beside it */}
          <div className="relative hidden w-44 shrink-0 self-stretch overflow-hidden rounded-sm bg-gray-100 md:block">
            <OptimizedImage
              src={featured.image}
              alt={featured.title}
              className="object-cover"
              sizes="11rem"
              priority
            />
          </div>

          {/* Featured article text */}
          <div className="flex min-w-0 flex-1 flex-col justify-between">
            <div>
              <span className="whitespace-nowrap text-xs font-semibold tracking-wide text-gray-600 uppercase">
                {categoryName}
              </span>
              <Link href={`/article/${featured.slug}`}>
                <h2 className="text-navy hover:text-coral mt-2 line-clamp-3 text-lg leading-snug font-extrabold capitalize transition-colors">
                  {featured.title}
                </h2>
              </Link>
              <div className="mt-2 flex flex-col gap-0.5">
                {featured.author && (
                  <span className="text-xs text-gray-600">By {featured.author}</span>
                )}
                <span className="text-xs text-gray-600">{featured.date}</span>
              </div>
              {featured.excerpt && (
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-gray-600">
                  {featured.excerpt}
                </p>
              )}
            </div>
            <Link
              href={`/article/${featured.slug}`}
              className="text-navy hover:border-coral hover:text-coral mt-4 inline-flex w-fit items-center gap-2 border border-gray-300 px-4 py-2 text-xs font-semibold tracking-widest uppercase transition-colors"
            >
              Read More <span className="sr-only">about {featured.title}</span>
              <ArrowRight className="size-3" />
            </Link>
          </div>
        </div>

        {/* Right: 3 list items */}
        <div className="mt-6 flex flex-col lg:mt-0 lg:pl-8">
          {listItems.map((article) => (
            <RightItem key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
