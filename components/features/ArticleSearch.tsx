"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Search, Loader2, X } from "lucide-react";
import { useDebounce } from "@/hooks/useDebounce";
import type { SearchResult } from "@/app/api/search/route";

interface ArticleSearchProps {
  onNavigate?: () => void;
}

export default function ArticleSearch({ onNavigate }: ArticleSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debouncedQuery = useDebounce(query, 350);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (debouncedQuery.length < 2) {
      // Reset is handled by the derived open flag — no setState needed here
      setResults([]);
      setOpen(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    async function search() {
      try {
        const r = await fetch(`/api/search?q=${encodeURIComponent(debouncedQuery)}`);
        const { results: data }: { results: SearchResult[] } = await r.json();
        if (!cancelled) {
          setResults(data);
          setOpen(true);
        }
      } catch {
        // swallow network errors silently
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void search();

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        inputRef.current?.blur();
      }
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  function handleSelect(documentId: string) {
    setOpen(false);
    setQuery("");
    onNavigate?.();
    router.push(`/news/${documentId}`);
  }

  function handleClear() {
    setQuery("");
    setResults([]);
    setOpen(false);
    inputRef.current?.focus();
  }

  return (
    <div ref={containerRef} className="relative w-full sm:w-auto">
      <div className="flex items-center gap-2 border-b border-gray-300 pb-2 transition-colors focus-within:border-brand-gold">
        {loading ? (
          <Loader2 className="size-4 shrink-0 animate-spin text-gray-400" />
        ) : (
          <Search size={16} className="shrink-0 text-gray-400" />
        )}
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles..."
          aria-label="Search articles"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none sm:w-40 sm:flex-none"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="shrink-0 text-gray-400 hover:text-gray-600"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {open && (
        <div className="absolute top-full left-0 z-50 mt-2 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl sm:w-80">
          {results.length === 0 ? (
            <p className="px-4 py-4 text-center text-sm text-gray-500">
              No articles found for &ldquo;{query}&rdquo;
            </p>
          ) : (
            <>
              <ul className="max-h-64 overflow-y-auto overscroll-contain divide-y divide-gray-100">
                {results.slice(0, 4).map((article) => (
                  <li key={article.documentId}>
                    <button
                      type="button"
                      onClick={() => handleSelect(article.documentId)}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-gray-50"
                    >
                      {article.image && (
                        <div className="relative size-10 shrink-0 overflow-hidden rounded-md bg-gray-100">
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-coral text-[10px] font-bold tracking-wider uppercase">
                          {article.category}
                        </p>
                        <p className="text-navy mt-0.5 line-clamp-1 text-sm font-semibold leading-snug">
                          {article.title}
                        </p>
                        {article.date && (
                          <p className="mt-0.5 text-xs text-gray-400">{article.date}</p>
                        )}
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
              {results.length > 4 && (
                <div className="border-t border-gray-100 px-4 py-2.5 text-center">
                  <span className="text-xs text-gray-400">
                    Showing 4 of {results.length} results
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
