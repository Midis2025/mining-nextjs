import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionTitle from "./ui/SectionTitle";
import Container from "./ui/Container";
import ArticleMeta from "./ui/ArticleMeta";
import OptimizedImage from "./ui/OptimizedImage";
import type { NewsArticle, CategoryWithArticles } from "@/services/api/news";
import type { Advertisement } from "@/services/api/advertisements";
import CategorySection from "@/components/features/CategorySection";
import AnimatedAdBanner from "@/components/features/AnimatedAdBanner";

// =============================================================================
// TYPES
// =============================================================================

interface LeftArticle {
  slug: string;
  image: string;
  category: string;
  title: string;
  author: string;
  date: string;
}

interface FeaturedArticle {
  slug: string;
  image: string;
  category: string;
  title: string;
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
}

interface SidebarStory {
  slug: string;
  category: string;
  title: string;
  date: string;
  image: string;
}

interface NumberedStory {
  slug: string;
  number: number;
  title: string;
  date: string;
}

// =============================================================================
// SUB-COMPONENTS
// =============================================================================

function LeftArticleCard({ slug, image, category, title, author, date }: LeftArticle) {
  return (
    <article className="group relative transition-transform duration-300 hover:-translate-y-1">
      <Link href={`/news/${slug}`} className="block">
        <div className="relative h-44 overflow-hidden rounded-sm">
          <OptimizedImage
            src={image}
            alt={title}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 20rem"
          />
        </div>
        <div className="pt-3">
          <span className="text-brand-meta text-xs font-semibold tracking-wide uppercase">
            {category}
          </span>
          <h3 className="text-navy group-hover:text-coral mt-2 text-lg leading-snug font-bold capitalize transition-colors">
            {title}
          </h3>
          <ArticleMeta author={author} date={date} justify="between" />
        </div>
      </Link>
    </article>
  );
}

function FeaturedArticleCard({
  slug,
  image,
  category,
  title,
  author,
  date,
  readTime,
  excerpt,
}: FeaturedArticle) {
  return (
    <article className="group relative transition-all duration-300 hover:-translate-y-1.5">
      <Link href={`/news/${slug}`} className="block">
        <div className="relative h-80 overflow-hidden rounded-sm">
          <OptimizedImage
            src={image}
            alt={title}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 40rem"
            priority
          />
        </div>
      </Link>
      <div className="pt-6">
        <span className="border-navy text-navy inline-block border px-4 py-1.5 text-xs font-semibold tracking-wide uppercase">
          {category}
        </span>
        <h2 className="text-navy group-hover:text-coral mt-4 text-2xl leading-tight font-bold capitalize transition-colors">
          <Link href={`/news/${slug}`}>{title}</Link>
        </h2>
        <ArticleMeta author={author} date={date} readTime={readTime} />
        <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-600">{excerpt}</p>
        <Link
          href={`/news/${slug}`}
          className="text-navy hover:border-coral hover:text-coral mt-7 inline-flex w-fit items-center gap-2 rounded-sm border border-gray-300 px-[17px] py-2.5 text-sm font-medium tracking-wider uppercase transition-colors"
        >
          Read Full Story <span className="sr-only">about {title}</span>
          <ArrowRight className="size-2.5" />
        </Link>
      </div>
    </article>
  );
}

function SidebarStoryCard({ slug, category, title, date, image }: SidebarStory) {
  return (
    <Link
      href={`/news/${slug}`}
      className="group mb-2 flex gap-4 border-b border-gray-100 pb-5 pt-3 px-3 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg last:border-b-0"
    >
      <div className="min-w-0 flex-1">
        <span className="text-brand-meta text-xs font-semibold tracking-wide uppercase">
          {category}
        </span>
        <h3 className="text-navy group-hover:text-coral mt-1 text-sm leading-snug font-bold capitalize transition-colors">
          {title}
        </h3>
        <ArticleMeta date={date} />
      </div>
      <div className="relative size-20 shrink-0 overflow-hidden rounded-full">
        <OptimizedImage
          src={image}
          alt={title}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="80px"
        />
      </div>
    </Link>
  );
}

function NumberedStoryCard({ slug, number, title, date }: NumberedStory) {
  return (
    <Link href={`/news/${slug}`} className="group bg-surface-muted flex gap-4 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:bg-white border border-transparent hover:border-gray-100">
      <div className="flex items-start gap-4">
        <span className="text-2xl leading-none font-semibold text-gray-600">{number}.</span>
        <div className="min-w-0 flex-1">
          <h3 className="text-navy group-hover:text-coral text-base leading-snug font-semibold capitalize transition-colors">
            {title}
          </h3>
          <ArticleMeta date={date} />
        </div>
      </div>
    </Link>
  );
}



interface NewsSectionProps {
  articles?: NewsArticle[];
  categoryData?: CategoryWithArticles[];
  ads?: Advertisement[];
}

function mapApiToLeftArticle(article: NewsArticle): LeftArticle {
  return {
    slug: article.slug,
    image: article.image,
    category: article.category,
    title: article.title,
    author: article.author,
    date: article.date,
  };
}

function mapApiToSidebarStory(article: NewsArticle): SidebarStory {
  return {
    slug: article.slug,
    category: article.category,
    title: article.title,
    date: article.date,
    image: article.image,
  };
}

function mapApiToNumberedStory(article: NewsArticle, index: number): NumberedStory {
  return {
    slug: article.slug,
    number: index + 1,
    title: article.title,
    date: article.date,
  };
}

export default function NewsSection({
  articles = [],
  categoryData = [],
  ads = [],
}: NewsSectionProps) {
  if (!articles || articles.length === 0) {
    return null;
  }

  const leftArticles: LeftArticle[] = articles.slice(0, 2).map(mapApiToLeftArticle);

  const featuredArticle: FeaturedArticle | null =
    articles[2]
      ? {
        slug: articles[2].slug,
        image: articles[2].image,
        category: articles[2].category,
        title: articles[2].title,
        author: articles[2].author,
        date: articles[2].date,
        readTime: articles[2].readTime,
        excerpt: articles[2].excerpt,
      }
      : null;

  const sidebarStories: SidebarStory[] = articles.slice(3, 7).map(mapApiToSidebarStory);
  const numberedStories: NumberedStory[] = articles.slice(7, 12).map((a, i) => mapApiToNumberedStory(a, i));
  const horizontalAds = ads.filter((ad) => !ad.verticalBanner);
  const verticalAds = ads.filter((ad) => ad.verticalBanner);

  return (
    <section id="top-stories" className="w-full py-12">
      <h2 className="sr-only">Top Stories</h2>
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-8">
              <div className="relative lg:col-span-3">
                <div className="absolute top-0 right-0 bottom-0 hidden w-px bg-gray-200 lg:block" />

                <div className="space-y-0 lg:pr-6">
                  {leftArticles.map((article, index) => (
                    <div
                      key={index}
                      className={index === 0 ? "mb-6 border-b border-gray-200 pb-6" : ""}
                    >
                      <LeftArticleCard {...article} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                {featuredArticle && <FeaturedArticleCard {...featuredArticle} />}
              </div>
            </div>

            {horizontalAds.length > 0 && (
              <div className="mt-10 h-28">
                <AnimatedAdBanner ads={horizontalAds} className="h-28" />
              </div>
            )}
            <div>
              {categoryData.length > 0
                ? categoryData.map((cat) => (
                  <CategorySection
                    key={cat.category.id}
                    categoryName={cat.category.category}
                    categorySlug={cat.category.slug}
                    articles={cat.articles}
                  />
                ))
                : null}
            </div>
          </div>

          <aside className="lg:col-span-3">
            <div className="sticky top-[150px] border-gray-200 lg:border-l lg:pl-6">
              <SectionTitle title="Top Stories" />
              <div className="mt-6 space-y-0">
                {sidebarStories.map((story, index) => (
                  <SidebarStoryCard key={index} {...story} />
                ))}
              </div>

              {verticalAds.length > 0 && (
                <div className="mt-8">
                  <AnimatedAdBanner
                    ads={verticalAds}
                    imageClassName="object-contain"
                    sizes="(max-width: 1024px) 100vw, 20rem"
                    fitToImage
                    fallbackAspectRatio="9 / 16"
                  />
                </div>
              )}

              <div className="mt-10">
                <SectionTitle title="Top Stories" />
                <div className="mt-6 space-y-3">
                  {numberedStories.map((story) => (
                    <NumberedStoryCard key={story.number} {...story} />
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
