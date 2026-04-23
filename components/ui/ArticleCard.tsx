import Link from "next/link";
import ArticleMeta from "./ArticleMeta";
import OptimizedImage from "./OptimizedImage";
import { slugify } from "@/lib/slugify";

interface ArticleCardProps {
  image: string;
  category: string;
  title: string;
  author?: string;
  date: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function ArticleCard({
  image,
  category,
  title,
  author,
  date,
  size = "md",
  className = "",
}: ArticleCardProps) {
  const imageHeights = {
    sm: "h-40",
    md: "h-48",
    lg: "h-72",
  };

  const titleSizes = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-2xl",
  };

  const slug = slugify(title);

  return (
    <article className={`flex flex-col ${className}`}>
      <Link href={`/article/${slug}`} className="block">
        <div className={`relative overflow-hidden ${imageHeights[size]}`}>
          <OptimizedImage
            src={image}
            alt={title}
            className="object-cover transition-transform duration-300 hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      </Link>

      <div className="pt-3">
        <span className="text-xs font-semibold tracking-wide text-gray-600 uppercase">
          {category}
        </span>
        <Link href={`/article/${slug}`}>
          <h3
            className={`text-navy ${titleSizes[size]} hover:text-coral mt-2 cursor-pointer leading-tight font-bold capitalize transition-colors`}
          >
            {title}
          </h3>
        </Link>
        <ArticleMeta
          author={author}
          date={date}
          justify={author ? "between" : "start"}
          className="text-xs tracking-wide text-gray-600"
        />
      </div>
    </article>
  );
}
