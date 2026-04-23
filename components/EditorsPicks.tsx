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
  excerpt?: string;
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
  excerpt,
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
          <div className="absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white">
            <Play className="text-coral ml-0.5 size-4" fill="currentColor" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <span className="whitespace-nowrap text-xs font-semibold tracking-wide text-gray-600 uppercase">
          {category}
        </span>
        <h3 className="text-navy group-hover:text-coral mt-2 line-clamp-2 text-lg leading-tight font-bold capitalize transition-colors">
          {title}
        </h3>
        {excerpt && (
          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-600">
            {excerpt}
          </p>
        )}
        <div className="mt-3 flex items-center gap-4 text-xs font-semibold text-gray-600 uppercase">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{readTime}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function EditorsPicks({ articles = [] }: EditorsPicksProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!articles || articles.length === 0) {
    return null;
  }

  const mappedArticles: EditorCard[] = articles.map((a) => ({
    slug: a.slug,
    image: a.image,
    category: a.category,
    title: a.title,
    date: a.date,
    readTime: a.readTime,
    excerpt: a.excerpt,
  }));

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
            <h2 className="text-navy text-2xl font-bold">
              Editor&apos;s{" "}
              <span className="text-brand-gold">Picks</span>
            </h2>

            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canPaginate}
                className="group hover:border-coral hover:bg-coral flex size-9 items-center justify-center rounded border-2 border-gray-300 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft className="text-coral h-4 w-4 group-hover:text-white" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={!canPaginate}
                className="group hover:border-coral hover:bg-coral flex size-9 items-center justify-center rounded border-2 border-gray-300 transition-colors"
                aria-label="Next"
              >
                <ChevronRight className="text-coral h-4 w-4 group-hover:text-white" />
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-center">
            <div className="size-2.5 shrink-0 rounded-full bg-brand-gold" />
            <div className="h-px w-40 bg-linear-to-r from-navy to-transparent" />
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleArticles.map((article, index) => (
            <EditorCard key={index} {...article} isLast={index === visibleArticles.length - 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}
