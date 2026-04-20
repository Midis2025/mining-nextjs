import { strapiGet, getStrapiImageUrl } from "./client";
import type {
  StrapiCollectionResponse,
  StrapiAdvertisement,
} from "@/types/strapi";

export interface Advertisement {
  id: number;
  documentId: string;
  image: string;
  altText: string;
  link: string;
}

function toAdvertisement(item: StrapiAdvertisement): Advertisement {
  const img = item.ads_image;
  const best =
    img?.formats?.large?.url ||
    img?.formats?.medium?.url ||
    img?.formats?.small?.url ||
    img?.url ||
    null;

  return {
    id: item.id,
    documentId: item.documentId,
    image: getStrapiImageUrl(best),
    altText: item.alt_text ?? "Advertisement",
    link: item.ad_url ?? "#",
  };
}

export async function getAdvertisements(limit = 10): Promise<Advertisement[]> {
  try {
    const data = await strapiGet<StrapiCollectionResponse<StrapiAdvertisement>>(
      "/advertisements",
      {
        params: {
          "populate[ads_image][fields][0]": "url",
          "populate[ads_image][fields][1]": "formats",
          "pagination[limit]": limit,
        },
      }
    );
    return (data.data ?? [])
      .map(toAdvertisement)
      .filter((ad) => ad.image !== "");
  } catch {
    return [];
  }
}
