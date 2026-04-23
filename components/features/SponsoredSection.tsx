import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import type { NewsArticle } from "@/services/api/news";

interface SponsoredSectionProps {
  articles: NewsArticle[];
}

function SidebarItem({ article }: { article: NewsArticle }) {
  return (
    <article className="group flex gap-4">
      <Link
        href={`/article/${article.slug}`}
        className="relative block size-24 shrink-0 overflow-hidden rounded-sm bg-gray-100"
      >
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="6rem"
          unoptimized
        />
      </Link>
      <div className="min-w-0 flex-1">
        <span className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
          {article.category}
        </span>
        <Link href={`/article/${article.slug}`}>
          <h4 className="text-navy group-hover:text-coral mt-1 line-clamp-2 text-sm leading-snug font-semibold capitalize transition-colors">
            {article.title}
          </h4>
        </Link>
        <span className="mt-1.5 block text-xs text-gray-400">{article.date}</span>
      </div>
    </article>
  );
}

export default function SponsoredSection({ articles }: SponsoredSectionProps) {
  if (articles.length === 0) return null;

  const featured = articles[0];
  const sideItems = articles.slice(1, 5);

  return (
    <section className="w-full border-t border-gray-200 py-10">
      <Container>
        <SectionTitle title="Sponsored Posts" />

        <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-[3fr_2fr]">
          {/* Left: large image on top + category + title + date */}
          <article className="group">
            <Link href={`/article/${featured.slug}`} className="block">
              <div className="relative h-72 w-full overflow-hidden rounded-sm bg-gray-100 lg:h-80">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 60vw"
                  priority
                  unoptimized
                />
              </div>
            </Link>
            <div className="mt-4">
              <span className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
                {featured.category}
              </span>
              <Link href={`/article/${featured.slug}`}>
                <h2 className="text-navy hover:text-coral mt-2 line-clamp-2 text-2xl leading-tight font-extrabold capitalize transition-colors">
                  {featured.title}
                </h2>
              </Link>
              <span className="mt-2 block text-xs text-gray-400">{featured.date}</span>
            </div>
          </article>

          {/* Right: 4 sidebar items with thumbnail */}
          <div className="flex flex-col gap-8 lg:border-l lg:pl-8">
            {sideItems.map((article) => (
              <SidebarItem key={article.id} article={article} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
