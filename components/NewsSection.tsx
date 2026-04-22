import Link from "next/link";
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
      <Link href={`/article/${slug}`} className="block">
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
      <Link href={`/article/${slug}`} className="block">
        <div className="relative h-80 overflow-hidden rounded-sm">
          <OptimizedImage
            src={image}
            alt={title}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 40rem"
            priority
          />
        </div>
        <div className="pt-6 text-center">
          <span className="border-navy text-navy inline-block border px-4 py-1.5 text-xs font-semibold tracking-wide uppercase">
            {category}
          </span>
          <h2 className="text-navy group-hover:text-coral mt-4 text-2xl leading-tight font-bold capitalize transition-colors">
            {title}
          </h2>
          <ArticleMeta author={author} date={date} readTime={readTime} justify="center" />
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-gray-500">{excerpt}</p>
          <div className="mx-auto mt-7 inline-flex items-center gap-3 rounded-full bg-navy px-8 py-3 text-xs font-bold tracking-widest text-white uppercase shadow-md transition-all duration-300 group-hover:bg-brand-gold group-hover:scale-105 group-hover:shadow-xl">
            Read Full Story <span className="transition-transform group-hover:translate-x-1">→</span>
          </div>
        </div>
      </Link>
    </article>
  );
}

function SidebarStoryCard({ slug, category, title, date, image }: SidebarStory) {
  return (
    <Link
      href={`/article/${slug}`}
      className="group mb-2 flex gap-4 border-b border-gray-100 pb-5 pt-3 px-3 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg last:border-b-0"
    >
      <div className="min-w-0 flex-1">
        <span className="text-brand-meta text-xs font-semibold tracking-wide uppercase">
          {category}
        </span>
        <h4 className="text-navy group-hover:text-coral mt-1 text-sm leading-snug font-bold capitalize transition-colors">
          {title}
        </h4>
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
    <Link href={`/article/${slug}`} className="group bg-surface-muted flex gap-4 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:bg-white border border-transparent hover:border-gray-100">
      <span className="text-2xl leading-none font-semibold text-gray-400">{number}.</span>
      <div className="flex-1">
        <h4 className="text-navy group-hover:text-coral text-base leading-snug font-semibold capitalize transition-colors">
          {title}
        </h4>
        <ArticleMeta date={date} />
      </div>
    </Link>
  );
}

const FALLBACK_LEFT_ARTICLES: LeftArticle[] = [
  {
    slug: "",
    image: "https://www.figma.com/api/mcp/asset/30dd1d61-8364-4807-b71c-1953421a8480",
    category: "Business",
    title: "A Pragmatist's Guide To Theire Lean User Research",
    author: "Admin",
    date: "27 August, 2024",
  },
  {
    slug: "",
    image: "https://www.figma.com/api/mcp/asset/7599163b-188b-4ca0-8b0c-2e1a49fd8774",
    category: "Tech",
    title: "Five Data-Loading Patterns To Boost Web Performance",
    author: "Admin",
    date: "27 August, 2024",
  },
];

const FALLBACK_FEATURED: FeaturedArticle = {
  slug: "",
  image: "https://www.figma.com/api/mcp/asset/853930b3-c2c5-4c7b-83f9-b62ba5462bf2",
  category: "Politics",
  title: "Beyond Algorithms Skills Of Designers That AI Can't Replicate",
  author: "Admin",
  date: "27 August, 2024",
  readTime: "20 Mins",
  excerpt:
    "Browned Butter And Brown Sugar Caramelly Goodness, Crispy Edgend Software Centers And Melty Little Puddles Of Chocolate First Favorite.",
};

const FALLBACK_SIDEBAR: SidebarStory[] = [
  {
    slug: "",
    category: "Politics",
    title: "Lessons Learned As A Designer-Founder",
    date: "27 August, 2024",
    image: "https://www.figma.com/api/mcp/asset/a5906e7d-98df-45b2-bf80-892e316c30a0",
  },
  {
    slug: "",
    category: "Modern",
    title: "A Complete Guide To Live Validation UX",
    date: "27 August, 2024",
    image: "https://www.figma.com/api/mcp/asset/4da424d4-5e7a-4c18-b1ae-1d66c3a95787",
  },
  {
    slug: "",
    category: "Sports",
    title: "Building A Retro Draggable Web",
    date: "27 August, 2024",
    image: "https://www.figma.com/api/mcp/asset/b41dd751-60c1-4255-aa87-50a9573626e0",
  },
  {
    slug: "",
    category: "Fashion",
    title: "Rethinking Star Ratings For Readers",
    date: "27 August, 2024",
    image: "https://www.figma.com/api/mcp/asset/acddac1f-78e8-4a3b-88ea-97310d97bcdd",
  },
];

const FALLBACK_NUMBERED: NumberedStory[] = [
  { slug: "", number: 1, title: "Awersing Instagram Tawo Promote Your", date: "27 August, 2024" },
  { slug: "", number: 2, title: "Rethinking Star Ratings For Readers", date: "27 August, 2024" },
  { slug: "", number: 3, title: "Headless In Times Of Accessibility", date: "27 August, 2024" },
  {
    slug: "",
    number: 4,
    title: "Making S WAI-ARIA A Comprehensive Guide",
    date: "27 August, 2024",
  },
  { slug: "", number: 5, title: "UX Checklists For Interface Designers", date: "27 August, 2024" },
];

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
  const hasData = articles.length > 0;

  const leftArticles: LeftArticle[] = hasData
    ? articles.slice(0, 2).map(mapApiToLeftArticle)
    : FALLBACK_LEFT_ARTICLES;

  const featuredArticle: FeaturedArticle =
    hasData && articles[2]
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
      : FALLBACK_FEATURED;

  const sidebarStories: SidebarStory[] = hasData
    ? articles.slice(3, 7).map(mapApiToSidebarStory)
    : FALLBACK_SIDEBAR;

  const numberedStories: NumberedStory[] = hasData
    ? articles.slice(7, 12).map(mapApiToNumberedStory)
    : FALLBACK_NUMBERED;

  return (
    <section id="top-stories" className="w-full py-12">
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
                <FeaturedArticleCard {...featuredArticle} />
              </div>
            </div>

            {ads.length > 0 && (
              <div className="mt-10 h-28">
                <AnimatedAdBanner ads={ads} className="h-28" />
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
            <div className="sticky top-24 border-gray-200 lg:border-l lg:pl-6">
              <SectionTitle title="Top Stories" />
              <div className="mt-6 space-y-0">
                {sidebarStories.map((story, index) => (
                  <SidebarStoryCard key={index} {...story} />
                ))}
              </div>

              {ads.length > 0 && (
                <div className="mt-8 h-60">
                  <AnimatedAdBanner ads={ads} className="h-60" />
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
