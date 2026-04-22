import { Play } from "lucide-react";
import SectionTitle from "./ui/SectionTitle";
import ArticleMeta from "./ui/ArticleMeta";
import OptimizedImage from "./ui/OptimizedImage";

interface HotSpotArticle {
  image: string;
  category: string;
  title: string;
  author: string;
  date: string;
  hasVideo?: boolean;
}

export default function TodaysHotSpot() {
  const articles: HotSpotArticle[] = [
    {
      image: "https://www.figma.com/api/mcp/asset/b4388eba-180a-40bc-b14f-2d714130a32b",
      category: "Sports",
      title: "Designing Better Error Messages UX",
      author: "Admin",
      date: "27 August, 2024",
    },
    {
      image: "https://www.figma.com/api/mcp/asset/cb929f1f-969b-4ac8-9094-90736608054a",
      category: "Tech",
      title: "Implementing A Reset Password Feature With Dynamic Routes",
      author: "Admin",
      date: "27 August, 2024",
      hasVideo: true,
    },
    {
      image: "https://www.figma.com/api/mcp/asset/b6d279f3-51b9-4301-ac49-8c41c4ad4dac",
      category: "Politics",
      title: "An Introduction To Context Propagation In JavaScript",
      author: "Admin",
      date: "27 August, 2024",
    },
  ];

  return (
    <section className="w-full py-12">
      <SectionTitle title="Today's Hot Spot" />

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article, index) => (
          <article
            key={index}
            className="relative lg:border-r lg:border-gray-200 lg:pr-6 lg:last:border-r-0 lg:last:pr-0"
          >
            <div className="group relative mb-4 h-48 overflow-hidden rounded">
              <OptimizedImage
                src={article.image}
                alt={article.title}
                className="object-cover transition-transform duration-300 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              {article.hasVideo && (
                <button
                  type="button"
                  className="absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white transition-all hover:bg-white/90"
                  aria-label={`Play ${article.title}`}
                >
                  <Play className="text-coral ml-0.5 size-4" fill="currentColor" />
                </button>
              )}
            </div>

            <span className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
              {article.category}
            </span>

            <h3 className="text-navy hover:text-coral mt-2 text-lg leading-tight font-bold capitalize transition-colors">
              {article.title}
            </h3>

            <ArticleMeta
              author={article.author}
              date={article.date}
              justify="between"
              className="text-gray-500"
            />
          </article>
        ))}
      </div>
    </section>
  );
}
