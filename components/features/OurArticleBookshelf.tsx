"use client";

import { useCallback } from "react";
import { useInfiniteFeed } from "@/hooks/useInfiniteFeed";
import { fetchMoreOurArticles } from "@/app/actions/our-articles";
import type { OurArticle } from "@/services/api/our-articles";
import BookshelfBase from "./BookshelfBase";
import type { BookshelfItem } from "./BookshelfBase";

interface OurArticleBookshelfProps {
  initialItems: OurArticle[];
  initialTotal: number;
  initialPageCount: number;
}

function toBookshelfItem(a: OurArticle): BookshelfItem {
  return {
    id: a.id,
    documentId: a.documentId,
    title: a.title,
    coverImage: a.image ?? null,
    date: a.date,
    badge: a.category ?? null,
    href: `/article/${a.documentId}`,
  };
}

const PAGE_SIZE = 12;

export default function OurArticleBookshelf({
  initialItems,
  initialTotal,
  initialPageCount,
}: OurArticleBookshelfProps) {
  const fetchFn = useCallback(async (page: number) => {
    const res = await fetchMoreOurArticles(page, PAGE_SIZE);
    return { items: res.articles, pageCount: res.pageCount };
  }, []);

  const { items, loading, hasMore, sentinelRef } = useInfiniteFeed(
    initialItems,
    initialTotal,
    initialPageCount,
    fetchFn,
    [],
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
