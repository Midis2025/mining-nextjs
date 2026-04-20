import { ArrowRight } from "lucide-react";
import SectionTitle from "./ui/SectionTitle";
import Button from "./ui/Button";
import ArticleMeta from "./ui/ArticleMeta";
import OptimizedImage from "./ui/OptimizedImage";

interface ArticleListItem {
  title: string;
  date: string;
}

export default function PoliticsSection() {
  const featuredArticle = {
    image: "https://www.figma.com/api/mcp/asset/c96eae18-a1cf-4744-bbb5-a74e088ed77a",
    category: "Politics",
    title: "Warns Financial Institutions To Be On Watch For Russian",
    author: "Admin",
    date: "27 August, 2024",
    excerpt:
      "Browned butter browa melly ness crispy edgend software centers puddles of chocolate.",
  };

  const sideArticles: ArticleListItem[] = [
    {
      title: "UX Checklists For Interface Designers",
      date: "27 August, 2024",
    },
    {
      title: "The Realities And Myths Of Contrast And Color",
      date: "27 August, 2024",
    },
    {
      title: "Designing Better Error Messages UX",
      date: "27 August, 2024",
    },
  ];

  return (
    <section className="w-full py-12">
      <SectionTitle title="Politics" />

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <article className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="group cursor-pointer">
              <div className="relative h-80 overflow-hidden rounded-sm">
                <OptimizedImage
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 28rem"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                {featuredArticle.category}
              </span>
              <h2 className="mt-3 text-2xl font-bold capitalize leading-tight text-navy transition-colors hover:text-coral">
                {featuredArticle.title}
              </h2>
              <ArticleMeta
                author={featuredArticle.author}
                date={featuredArticle.date}
                justify="between"
              />
              <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500">
                {featuredArticle.excerpt}
              </p>

              <Button
                variant="outline"
                size="md"
                className="mt-3 self-start gap-2 rounded-none border-gray-200 px-5 py-3 text-xs tracking-widest"
              >
                Read More
                <ArrowRight className="size-3" />
              </Button>
            </div>
          </article>
        </div>

        <div className="border-gray-200 lg:col-span-5 lg:border-l lg:pl-6">
          <div className="space-y-0">
            {sideArticles.map((article, index) => (
              <article
                key={index}
                className="group flex gap-4 border-b border-gray-200 py-6 first:pt-0 last:border-b-0 last:pb-0"
              >
                <span className="shrink-0 text-3xl font-semibold leading-none text-gray-400">
                  {index + 1}.
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold capitalize leading-snug text-navy transition-colors group-hover:text-coral">
                    {article.title}
                  </h3>
                  <ArticleMeta date={article.date} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
