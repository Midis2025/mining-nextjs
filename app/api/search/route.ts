import { NextRequest, NextResponse } from "next/server";
import { strapiGet, getStrapiImageUrl } from "@/services/api/client";
import type { StrapiCollectionResponse, StrapiNewsSection } from "@/types/strapi";

export interface SearchResult {
  documentId: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
}

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q")?.trim();

  if (!query || query.length < 2) {
    return NextResponse.json({ results: [] });
  }

  try {
    const data = await strapiGet<StrapiCollectionResponse<StrapiNewsSection>>(
      "/news-sections",
      {
        params: {
          "filters[title][$containsi]": query,
          "populate[image][fields][0]": "url",
          "populate[image][fields][1]": "formats",
          "populate[news_categories][fields][0]": "category",
          "pagination[limit]": 6,
          "sort[0]": "publish_on:desc",
        },
      }
    );

    const results: SearchResult[] = (data.data ?? []).map((item) => {
      const { formats, url } = item.image ?? {};
      const imgUrl = formats?.small?.url || formats?.medium?.url || url;
      return {
        documentId: item.documentId,
        title: item.title,
        excerpt: item.short_description ?? "",
        category: item.news_categories?.[0]?.category ?? "Mining",
        image: imgUrl ? getStrapiImageUrl(imgUrl) : "",
        date: item.publish_on
          ? new Date(item.publish_on).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          : "",
      };
    });

    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ results: [] }, { status: 500 });
  }
}
