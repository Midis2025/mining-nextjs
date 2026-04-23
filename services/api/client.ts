const STRAPI_URL = process.env.STRAPI_API_URL || "http://localhost:1337";

interface FetchOptions {
  params?: Record<string, string | number | boolean>;
  next?: NextFetchRequestConfig;
}

export async function strapiGet<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const url = new URL(`${STRAPI_URL}/api${path}`);

  if (options.params) {
    Object.entries(options.params).forEach(([key, value]) => {
      url.searchParams.set(key, String(value));
    });
  }

  const res = await fetch(url.toString(), {
    headers: { "Content-Type": "application/json" },
    next: options.next ?? { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Strapi API error: ${res.status} on ${path}`);
  }

  return res.json() as Promise<T>;
}

export async function strapiPost<T>(path: string, body: Record<string, unknown>, options: FetchOptions = {}): Promise<T> {
  const url = new URL(`${STRAPI_URL}/api${path}`);

  if (options.params) {
    Object.entries(options.params).forEach(([key, value]) => {
      url.searchParams.set(key, String(value));
    });
  }

  const res = await fetch(url.toString(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    // next configs not usually applied to POST but allowing it just in case
    ...(options.next && { next: options.next }),
  });

  if (!res.ok) {
    throw new Error(`Strapi API error: ${res.status} on POST ${path}`);
  }

  return res.json() as Promise<T>;
}
export function getStrapiImageUrl(url: string | null | undefined): string {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  return `${STRAPI_URL}${url}`;
}
