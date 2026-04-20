import { strapiGet, getStrapiImageUrl } from "./client";
import type { StrapiCollectionResponse, StrapiCeoProfile } from "@/types/strapi";

export interface CeoProfile {
  id: number;
  documentId: string;
  name: string;
  designation: string;
  bio: string;
  headshot: string;
  coverImage: string;
  pdfUrl: string | null;
}

function toCeoProfile(item: StrapiCeoProfile): CeoProfile {
  const coverImg = item.cover_image?.[0];
  const coverUrl =
    coverImg?.formats?.large?.url ??
    coverImg?.formats?.medium?.url ??
    coverImg?.url ??
    null;

  const headshotUrl = item.ceo_image?.url ?? null;
  const pdfUrl = item.ceo_pdf?.[0]?.url ?? null;

  return {
    id: item.id,
    documentId: item.documentId,
    name: item.name,
    designation: item.designation,
    bio: item.shortDescription?.trim() ?? "",
    headshot: getStrapiImageUrl(headshotUrl),
    coverImage: getStrapiImageUrl(coverUrl),
    pdfUrl: pdfUrl ? getStrapiImageUrl(pdfUrl) : null,
  };
}

export async function getCeoProfiles(limit = 25): Promise<CeoProfile[]> {
  try {
    const data = await strapiGet<StrapiCollectionResponse<StrapiCeoProfile>>(
      "/ceo-profiles",
      {
        params: {
          "populate[ceo_image][fields][0]": "url",
          "populate[ceo_image][fields][1]": "formats",
          "populate[ceo_pdf][fields][0]": "url",
          "populate[ceo_pdf][fields][1]": "name",
          "populate[cover_image][fields][0]": "url",
          "populate[cover_image][fields][1]": "formats",
          "pagination[limit]": limit,
          "sort[0]": "publishedAt:desc",
        },
      }
    );
    return (data.data ?? []).map(toCeoProfile);
  } catch {
    return [];
  }
}
