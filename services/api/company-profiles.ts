import { strapiGet, getStrapiImageUrl } from "./client";
import type { StrapiCollectionResponse, StrapiCompanyProfile } from "@/types/strapi";

export interface CompanyProfile {
  id: number;
  documentId: string;
  title: string;
  bio: string;
  coverImage: string;
  pdfUrl: string | null;
}

function toCompanyProfile(item: StrapiCompanyProfile): CompanyProfile {
  const coverImg = item.cover_image?.[0];
  const coverUrl =
    coverImg?.formats?.large?.url ??
    coverImg?.formats?.medium?.url ??
    coverImg?.url ??
    null;

  const pdfUrl = item.companyPdf?.[0]?.url ?? null;

  return {
    id: item.id,
    documentId: item.documentId,
    title: item.title,
    bio: item.shortDescription?.trim() ?? "",
    coverImage: getStrapiImageUrl(coverUrl),
    pdfUrl: pdfUrl ? getStrapiImageUrl(pdfUrl) : null,
  };
}

export async function getCompanyProfiles(limit = 25): Promise<CompanyProfile[]> {
  try {
    const data = await strapiGet<StrapiCollectionResponse<StrapiCompanyProfile>>(
      "/company-profiles",
      {
        params: {
          "populate[companyPdf][fields][0]": "url",
          "populate[companyPdf][fields][1]": "name",
          "populate[cover_image][fields][0]": "url",
          "populate[cover_image][fields][1]": "formats",
          "pagination[limit]": limit,
          "sort[0]": "publishedAt:desc",
        },
      }
    );
    return (data.data ?? []).map(toCompanyProfile);
  } catch {
    return [];
  }
}
