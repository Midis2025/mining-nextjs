import { slugify } from "./slugify";

export interface TOCItem {
  id: string;
  title: string;
}

export function extractTOCFromHTML(html: string | null): TOCItem[] {
  if (!html) return [];
  const items: TOCItem[] = [];
  const seen = new Map<string, number>();
  const regex = /<h[23][^>]*?>(.*?)<\/h[23]>/gi;
  let match;

  while ((match = regex.exec(html)) !== null) {
    const title = match[1].replace(/<[^>]+>/g, "").trim();
    if (!title) continue;
    const base = slugify(title);
    const count = seen.get(base) ?? 0;
    const id = count === 0 ? base : `${base}-${count}`;
    seen.set(base, count + 1);
    items.push({ id, title });
  }

  return items;
}

export function injectHeadingIds(html: string | null): string {
  if (!html) return "";
  const seen = new Map<string, number>();

  return html.replace(
    /<h([23])([^>]*)>(.*?)<\/h\1>/gi,
    (match, level, attrs, content) => {
      if (/\bid\s*=/i.test(attrs)) return match;
      const title = content.replace(/<[^>]+>/g, "").trim();
      const base = slugify(title);
      const count = seen.get(base) ?? 0;
      const id = count === 0 ? base : `${base}-${count}`;
      seen.set(base, count + 1);
      return `<h${level}${attrs} id="${id}">${content}</h${level}>`;
    }
  );
}
