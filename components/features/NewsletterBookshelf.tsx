"use client";

import { useCallback } from "react";
import { useInfiniteFeed } from "@/hooks/useInfiniteFeed";
import { fetchMoreNewsletters } from "@/app/actions/documents";
import type { NewsletterPost } from "@/services/api/newsletters";
import BookshelfBase from "./BookshelfBase";
import type { BookshelfItem } from "./BookshelfBase";

interface NewsletterBookshelfProps {
  initialItems: NewsletterPost[];
  initialTotal: number;
  initialPageCount: number;
  categorySlug?: string;
}

function toBookshelfItem(n: NewsletterPost): BookshelfItem {
  return {
    id: n.id,
    documentId: n.documentId,
    title: n.title,
    coverImage: n.coverImage ?? null,
    date: n.date,
    badge: n.category ?? null,
    href: `/newsletter/${n.documentId}`,
  };
}

const PAGE_SIZE = 12;

export default function NewsletterBookshelf({
  initialItems,
  initialTotal,
  initialPageCount,
  categorySlug,
}: NewsletterBookshelfProps) {
  const fetchFn = useCallback(
    async (page: number) => {
      const res = await fetchMoreNewsletters(page, PAGE_SIZE, categorySlug);
      return { items: res.newsletters, pageCount: res.pageCount };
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
      emptyMessage="No issues on the shelf yet."
      totalCount={initialTotal}
      sentinelRef={sentinelRef}
      loading={loading}
      hasMore={hasMore}
    />
  );
}
