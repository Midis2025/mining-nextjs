import { strapiGet, getStrapiImageUrl } from "./client";
import { slugify } from "@/lib/slugify";
import type {
  StrapiCollectionResponse,
  StrapiNewsSection,
  StrapiNewsCategory,
} from "@/types/strapi";

export interface NewsCategory {
  id: number;
  documentId: string;
  category: string;
  slug: string;
}

export interface CategoryWithArticles {
  category: NewsCategory;
  articles: NewsArticle[];
}

export interface NewsArticle {
  id: number;
  documentId: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
  categorySlug: string;
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function resolveImage(section: StrapiNewsSection): string {
  if (!section.image) return "https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?w=800";
  const { formats, url } = section.image;
  const best = formats?.large?.url || formats?.medium?.url || formats?.small?.url || url;
  return getStrapiImageUrl(best);
}

function toNewsArticle(item: StrapiNewsSection): NewsArticle {
  const category = item.news_categories?.[0]?.category ?? "Mining";
  const categorySlug = item.news_categories?.[0]?.slug ?? "mining";
  return {
    id: item.id,
    documentId: item.documentId,
    slug: slugify(item.title),
    title: item.title,
    excerpt: item.short_description ?? "",
    author: (item.author ?? "Mining Discovery").replace(/^by\s*:?\s*/i, "").trim(),
    date: formatDate(item.publish_on ?? item.publishedAt),
    readTime: "5 Mins",
    image: resolveImage(item),
    category,
    categorySlug,
  };
}

function prioritizeTodayArticles(articles: NewsArticle[]): NewsArticle[] {
  const todayStr = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return [...articles].sort((a, b) => {
    const isAToday = a.date === todayStr;
    const isBToday = b.date === todayStr;

    if (isAToday && !isBToday) return -1;
    if (!isAToday && isBToday) return 1;

    const timeA = new Date(a.date).getTime();
    const timeB = new Date(b.date).getTime();
    const todayTime = new Date(todayStr).getTime();

    const isAFuture = timeA > todayTime;
    const isBFuture = timeB > todayTime;

    if (isAFuture && isBFuture) {
      return timeA - timeB;
    } else if (isAFuture && !isBFuture) {
      return -1;
    } else if (!isAFuture && isBFuture) {
      return 1;
    } else {
      return timeB - timeA;
    }
  });
}

export interface PaginatedArticles {
  articles: NewsArticle[];
  total: number;
  pageCount: number;
}

export async function getNewsArticlesPaginated(
  page = 1,
  pageSize = 10,
  categorySlug?: string
): Promise<PaginatedArticles> {
  try {
    const params: Record<string, string | number | boolean> = {
      "populate[image][fields][0]": "url",
      "populate[image][fields][1]": "formats",
      "populate[news_categories][fields][0]": "category",
      "populate[news_categories][fields][1]": "slug",
      "pagination[page]": page,
      "pagination[pageSize]": pageSize,
      "sort[0]": "publish_on:desc",
    };
    if (categorySlug) {
      params["filters[news_categories][slug][$eq]"] = categorySlug;
    }
    const data = await strapiGet<StrapiCollectionResponse<StrapiNewsSection>>("/news-sections", {
      params,
      next: { revalidate: 60 },
    });
    return {
      articles: prioritizeTodayArticles((data.data ?? []).map(toNewsArticle)),
      total: data.meta?.pagination?.total ?? 0,
      pageCount: data.meta?.pagination?.pageCount ?? 1,
    };
  } catch {
    return { articles: [], total: 0, pageCount: 0 };
  }
}

export async function getNewsArticles(limit = 10): Promise<NewsArticle[]> {
  try {
    const data = await strapiGet<StrapiCollectionResponse<StrapiNewsSection>>("/news-sections", {
      params: {
        "populate[image][fields][0]": "url",
        "populate[image][fields][1]": "formats",
        "populate[news_categories][fields][0]": "category",
        "populate[news_categories][fields][1]": "slug",
        "pagination[limit]": limit,
        "sort[0]": "publish_on:desc",
      },
    });
    return prioritizeTodayArticles((data.data ?? []).map(toNewsArticle));
  } catch {
    return [];
  }
}

export async function getNewsByCategory(categorySlug: string, limit = 5): Promise<NewsArticle[]> {
  try {
    const data = await strapiGet<StrapiCollectionResponse<StrapiNewsSection>>("/news-sections", {
      params: {
        "populate[image][fields][0]": "url",
        "populate[image][fields][1]": "formats",
        "populate[news_categories][fields][0]": "category",
        "populate[news_categories][fields][1]": "slug",
        "filters[news_categories][slug][$eq]": categorySlug,
        "pagination[limit]": limit,
        "sort[0]": "publish_on:desc",
      },
    });
    return prioritizeTodayArticles((data.data ?? []).map(toNewsArticle));
  } catch {
    return [];
  }
}

export async function getNewsCategories(): Promise<NewsCategory[]> {
  try {
    const data = await strapiGet<StrapiCollectionResponse<StrapiNewsCategory>>("/news-categories", {
      params: {
        "fields[0]": "category",
        "fields[1]": "slug",
        "pagination[limit]": 20,
        "sort[0]": "category:asc",
      },
    });
    return (data.data ?? []).map((item) => ({
      id: item.id,
      documentId: item.documentId,
      category: item.category,
      slug: item.slug,
    }));
  } catch {
    return [];
  }
}

export async function getArticleByDocumentId(
  documentId: string
): Promise<(NewsArticle & { body: string | null }) | null> {
  try {
    const data = await strapiGet<{ data: StrapiNewsSection }>(`/news-sections/${documentId}`, {
      params: {
        "populate[image][fields][0]": "url",
        "populate[image][fields][1]": "formats",
        "populate[news_categories][fields][0]": "category",
        "populate[news_categories][fields][1]": "slug",
      },
    });
    if (!data.data) return null;
    return { ...toNewsArticle(data.data), body: data.data.description ?? null };
  } catch {
    return null;
  }
}

export async function getAllCategoryData(articlesPerCategory = 5): Promise<CategoryWithArticles[]> {
  const categories = await getNewsCategories();
  if (categories.length === 0) return [];

  const results = await Promise.all(
    categories.map(async (category) => ({
      category,
      articles: await getNewsByCategory(category.slug, articlesPerCategory),
    }))
  );

  return results.filter((c) => c.articles.length > 0);
}

function normalizeSlugForComparison(slug: string): string {
  // Remove common stop words and normalize for flexible matching
  return slug
    .toLowerCase()
    .replace(/-\d+-/g, "-") // Remove numbers surrounded by hyphens
    .replace(/-\d+$/g, "") // Remove trailing numbers
    .replace(/[^a-z0-9]/g, ""); // Remove all non-alphanumeric chars
}

export async function getArticleBySlug(
  slug: string
): Promise<(NewsArticle & { body: string | null }) | null> {
  try {
    // Decode incoming slug (handle encoded characters)
    const incoming = decodeURIComponent(slug || "");

    // Fetch all articles to find the one with matching slug
    const data = await strapiGet<StrapiCollectionResponse<StrapiNewsSection>>("/news-sections", {
      params: {
        "populate[image][fields][0]": "url",
        "populate[image][fields][1]": "formats",
        "populate[news_categories][fields][0]": "category",
        "populate[news_categories][fields][1]": "slug",
        "pagination[limit]": 1000,
        "sort[0]": "publish_on:desc",
      },
      next: { revalidate: 60 },
    });

    const articles = (data.data ?? []).map(toNewsArticle);
    const normalizedSearchSlug = normalizeSlugForComparison(incoming);

    // Try exact match first
    let matchingArticle = articles.find((article) => article.slug === incoming);

    // If no exact match, try normalized match
    if (!matchingArticle) {
      matchingArticle = articles.find(
        (article) => normalizeSlugForComparison(article.slug) === normalizedSearchSlug
      );
    }

    // If still no match, try matching by checking if the URL slug contains the article slug or vice versa
    if (!matchingArticle) {
      matchingArticle = articles.find((article) => {
        const articleSlugNorm = normalizeSlugForComparison(article.slug);
        const searchSlugNorm = normalizedSearchSlug;
        // Check if one contains the other (for truncated slugs)
        return (
          articleSlugNorm.includes(searchSlugNorm.slice(0, 30)) ||
          searchSlugNorm.includes(articleSlugNorm.slice(0, 30))
        );
      });
    }

    // If we still don't have a match from the in-memory list, attempt direct lookups against Strapi
    if (!matchingArticle) {
      try {
        // 1) If the incoming slug is actually a documentId, fetch by documentId
        const byId = await strapiGet<StrapiCollectionResponse<StrapiNewsSection>>("/news-sections", {
          params: {
            "filters[documentId][$eq]": incoming,
            "populate[image][fields][0]": "url",
            "populate[image][fields][1]": "formats",
            "populate[news_categories][fields][0]": "category",
            "populate[news_categories][fields][1]": "slug",
            "pagination[limit]": 1,
          },
          next: { revalidate: 60 },
        });
        if (byId.data && byId.data.length > 0) {
          const full = byId.data[0];
          return { ...toNewsArticle(full), body: full.description ?? null };
        }

        // 2) Try searching by title containing parts of the slug (fallback)
        const titleFilter = incoming.replace(/-/g, " ").slice(0, 40);
        const byTitle = await strapiGet<StrapiCollectionResponse<StrapiNewsSection>>("/news-sections", {
          params: {
            "filters[title][$containsi]": titleFilter,
            "populate[image][fields][0]": "url",
            "populate[image][fields][1]": "formats",
            "populate[news_categories][fields][0]": "category",
            "populate[news_categories][fields][1]": "slug",
            "pagination[limit]": 3,
            "sort[0]": "publish_on:desc",
          },
          next: { revalidate: 60 },
        });
        if (byTitle.data && byTitle.data.length > 0) {
          const candidate = byTitle.data[0];
          return { ...toNewsArticle(candidate), body: candidate.description ?? null };
        }
      } catch {
        // ignore and fall through to returning null
      }

      return null;
    }

    // Now fetch the full article with body using documentId
    const fullData = await strapiGet<{ data: StrapiNewsSection }>(
      `/news-sections/${matchingArticle.documentId}`,
      {
        params: {
          "populate[image][fields][0]": "url",
          "populate[image][fields][1]": "formats",
          "populate[news_categories][fields][0]": "category",
          "populate[news_categories][fields][1]": "slug",
        },
        next: { revalidate: 60 },
      }
    );

    if (!fullData.data) return null;
    return { ...toNewsArticle(fullData.data), body: fullData.data.description ?? null };
  } catch {
    // If the above approach failed (e.g. slug matching from an outdated list),
    // attempt direct lookups:
    try {
      // 1) If the incoming slug is actually a documentId, fetch by documentId
      const byId = await strapiGet<StrapiCollectionResponse<StrapiNewsSection>>("/news-sections", {
        params: {
          "filters[documentId][$eq]": slug,
          "populate[image][fields][0]": "url",
          "populate[image][fields][1]": "formats",
          "populate[news_categories][fields][0]": "category",
          "populate[news_categories][fields][1]": "slug",
          "pagination[limit]": 1,
        },
      });
      if (byId.data && byId.data.length > 0) {
        const full = byId.data[0];
        return { ...toNewsArticle(full), body: full.description ?? null };
      }

      // 2) Try searching by title containing parts of the slug (fallback)
      const titleFilter = slug.replace(/-/g, " ").slice(0, 40);
      const byTitle = await strapiGet<StrapiCollectionResponse<StrapiNewsSection>>("/news-sections", {
        params: {
          "filters[title][$containsi]": titleFilter,
          "populate[image][fields][0]": "url",
          "populate[image][fields][1]": "formats",
          "populate[news_categories][fields][0]": "category",
          "populate[news_categories][fields][1]": "slug",
          "pagination[limit]": 3,
          "sort[0]": "publish_on:desc",
        },
      });
      if (byTitle.data && byTitle.data.length > 0) {
        const candidate = byTitle.data[0];
        return { ...toNewsArticle(candidate), body: candidate.description ?? null };
      }
    } catch {
      // final fallback: give up and return null
    }

    return null;
  }
}
