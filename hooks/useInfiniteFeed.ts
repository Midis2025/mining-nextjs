import { useState, useEffect, useRef, useCallback } from "react";

export interface FeedResult<T> {
  items: T[];
  pageCount: number;
}

export function useInfiniteFeed<T extends { id: string | number }>(
  initialItems: T[],
  initialTotal: number,
  initialPageCount: number,
  fetchFn: (page: number) => Promise<FeedResult<T>>,
  resetDeps: unknown[] = []
) {
  const [items, setItems] = useState<T[]>(initialItems);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialPageCount > 1);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setItems(initialItems);
    setPage(1);
    setHasMore(initialPageCount > 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialItems, ...resetDeps]);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    const nextPage = page + 1;
    try {
      const result = await fetchFn(nextPage);
      setItems((prev) => {
        const existingIds = new Set(prev.map((a) => a.id));
        const fresh = result.items.filter((a) => !existingIds.has(a.id));
        return [...prev, ...fresh];
      });
      setPage(nextPage);
      setHasMore(nextPage < result.pageCount);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }, [loading, hasMore, page, fetchFn]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) void loadMore();
      },
      { rootMargin: "1500px", threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMore]);

  return { items, loading, hasMore, sentinelRef };
}
