"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, BookOpen, ExternalLink } from "lucide-react";
import type { Magazine } from "@/services/api/magazines";

interface MagazineCarouselProps {
  magazines: Magazine[];
}

function CarouselCard({ magazine }: { magazine: Magazine }) {
  return (
    <Link href={`/magazine/${magazine.documentId}`} className="group flex w-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-3/4 overflow-hidden bg-gray-100">
        {magazine.coverImage ? (
          <Image
            src={magazine.coverImage}
            alt={magazine.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <BookOpen className="size-10 text-gray-300" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-coral">{magazine.publishDate}</p>
        <h3 className="mt-1 text-sm font-bold capitalize leading-snug text-navy transition-colors group-hover:text-coral line-clamp-2">
          {magazine.title}
        </h3>
        <p className="mt-auto pt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy transition-colors group-hover:text-coral">
          Read Now
          <ExternalLink className="size-3" />
        </p>
      </div>
    </Link>
  );
}

export default function MagazineCarousel({ magazines }: MagazineCarouselProps) {
  const perPage = 4;
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(0, magazines.length - perPage);

  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(maxIndex, i + 1));

  const visible = magazines.slice(index, index + perPage);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={prev}
            disabled={index === 0}
            className="group flex size-9 items-center justify-center rounded border-2 border-gray-200 transition-colors hover:border-coral hover:bg-coral disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Previous"
          >
            <ChevronLeft className="size-4 text-navy group-hover:text-white group-disabled:text-navy" />
          </button>
          <button
            type="button"
            onClick={next}
            disabled={index >= maxIndex}
            className="group flex size-9 items-center justify-center rounded border-2 border-gray-200 transition-colors hover:border-coral hover:bg-coral disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Next"
          >
            <ChevronRight className="size-4 text-navy group-hover:text-white group-disabled:text-navy" />
          </button>
        </div>
        <span className="text-xs text-gray-400">
          {index + 1}–{Math.min(index + perPage, magazines.length)} of {magazines.length}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {visible.map((magazine) => (
          <CarouselCard key={magazine.id} magazine={magazine} />
        ))}
      </div>

      <div className="mt-5 flex justify-center gap-1.5">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-6 bg-coral" : "w-1.5 bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to page ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
