"use client";

import { ChevronLeft, ChevronRight, Play, Calendar, Clock } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import Container from "./ui/Container";
import OptimizedImage from "./ui/OptimizedImage";
import type { NewsArticle } from "@/services/api/news";

interface EditorCard {
  slug: string;
  image: string;
  category: string;
  title: string;
  date: string;
  readTime: string;
  hasVideo?: boolean;
}

interface EditorsPicksProps {
  articles?: NewsArticle[];
}

function EditorCard({
  slug,
  image,
  category,
  title,
  date,
  readTime,
  hasVideo,
  isLast = false,
}: EditorCard & { isLast?: boolean }) {
  return (
    <Link
      href={slug ? `/article/${slug}` : "/"}
      className={`group flex flex-col lg:border-r lg:border-gray-200 lg:pr-6 ${
        isLast ? "lg:border-r-0 lg:pr-0" : ""
      }`}
    >
      <div className="relative h-60 overflow-hidden">
        <OptimizedImage
          src={image}
          alt={title}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {hasVideo && (
          <div className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white">
            <Play className="ml-0.5 size-4 text-coral" fill="currentColor" />
          </div>
        )}
      </div>

      <div className="pt-4">
        <span className="text-gray-500 text-xs font-semibold uppercase tracking-wide">
          {category}
        </span>
        <h3 className="text-navy text-lg font-bold capitalize leading-tight mt-2 group-hover:text-coral transition-colors">
          {title}
        </h3>
        <div className="flex items-center gap-4 mt-3 text-gray-500 text-xs font-semibold uppercase">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{readTime}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

const FALLBACK_EDITOR_ARTICLES: EditorCard[] = [
  {
    slug: "",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400",
    category: "Sports",
    title: "Everything Developers Must Know About Figma",
    date: "27 August, 2024",
    readTime: "20 Mins",
    hasVideo: true,
  },
  {
    slug: "",
    image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=400",
    category: "Tech",
    title: "Phone Numbers For Web Designers",
    date: "27 August, 2024",
    readTime: "20 Mins",
  },
  {
    slug: "",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
    category: "Food",
    title: "How To Create Dynamic Donut Tailwind React",
    date: "27 August, 2024",
    readTime: "20 Mins",
    hasVideo: true,
  },
  {
    slug: "",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400",
    category: "News",
    title: "An Introduction To Context Propagation In JavaScript",
    date: "27 August, 2024",
    readTime: "20 Mins",
  },
];

export default function EditorsPicks({ articles = [] }: EditorsPicksProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const mappedArticles: EditorCard[] =
    articles.length > 0
      ? articles.map((a) => ({
          slug: a.slug,
          image: a.image,
          category: a.category,
          title: a.title,
          date: a.date,
          readTime: a.readTime,
        }))
      : FALLBACK_EDITOR_ARTICLES;

  const displayArticles = mappedArticles;
  const canPaginate = displayArticles.length > 4;
  const visibleArticles = canPaginate
    ? displayArticles.slice(currentIndex, currentIndex + 4)
    : displayArticles;

  const handlePrev = () => {
    if (!canPaginate) {
      return;
    }

    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : displayArticles.length - 4));
  };

  const handleNext = () => {
    if (!canPaginate) {
      return;
    }

    setCurrentIndex((prev) => (prev < displayArticles.length - 4 ? prev + 1 : 0));
  };

  return (
    <section id="editors-picks" className="w-full bg-gray-100 py-16">
      <Container>
        <div className="mb-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-navy text-2xl font-bold capitalize">
              Editors&apos; Picks
            </h2>

            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canPaginate}
                className="group flex size-9 items-center justify-center rounded border-2 border-gray-300 transition-colors hover:border-coral hover:bg-coral"
                aria-label="Previous"
              >
                <ChevronLeft className="w-4 h-4 text-coral group-hover:text-white" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={!canPaginate}
                className="group flex size-9 items-center justify-center rounded border-2 border-gray-300 transition-colors hover:border-coral hover:bg-coral"
                aria-label="Next"
              >
                <ChevronRight className="w-4 h-4 text-coral group-hover:text-white" />
              </button>
            </div>
          </div>

          <div className="relative mt-4 border-t border-b border-gray-200 h-1">
            <div className="absolute left-0 -top-px w-10 h-1 bg-coral" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleArticles.map((article, index) => (
            <EditorCard
              key={index}
              {...article}
              isLast={index === visibleArticles.length - 1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
