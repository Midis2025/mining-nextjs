"use client";

import { useCallback } from "react";
import { useInfiniteFeed } from "@/hooks/useInfiniteFeed";
import { fetchMoreArticles } from "@/app/actions/news";
import type { NewsArticle } from "@/services/api/news";
import BookshelfBase from "./BookshelfBase";
import type { BookshelfItem } from "./BookshelfBase";

interface ArticleBookshelfProps {
  initialItems: NewsArticle[];
  initialTotal: number;
  initialPageCount: number;
  categorySlug?: string;
}

function toBookshelfItem(a: NewsArticle): BookshelfItem {
  return {
    id: a.id,
    documentId: a.documentId,
    title: a.title,
    coverImage: a.image ?? null,
    date: a.date,
    badge: a.category ?? null,
    href: `/news/${a.slug}`,
  };
}

const PAGE_SIZE = 12;

export default function ArticleBookshelf({
  initialItems,
  initialTotal,
  initialPageCount,
  categorySlug,
}: ArticleBookshelfProps) {
  const fetchFn = useCallback(
    async (page: number) => {
      const res = await fetchMoreArticles(page, PAGE_SIZE, categorySlug);
      return { items: res.articles, pageCount: res.pageCount };
    },
    [categorySlug],
  );

  const { items, loading, hasMore, sentinelRef } = useInfiniteFeed(
    initialItems,
    initialTotal,
    initialPageCount,
    fetchFn,
    [categorySlug],
  );

  return (
    <BookshelfBase
      items={items.map(toBookshelfItem)}
      variant="newsletter"
      mode="grouped"
      groupBy="month"
      emptyMessage="No articles on the shelf yet."
      totalCount={initialTotal}
      sentinelRef={sentinelRef}
      loading={loading}
      hasMore={hasMore}
    />
  );
}
