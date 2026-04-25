import Link from "next/link";
import Container from "@/components/ui/Container";
import type { NewsCategory } from "@/services/api/news";

interface CategoryTabBarProps {
  /** List of categories to render as tabs. */
  categories: NewsCategory[];
  /** The currently active category slug (undefined = "All"). */
  activeSlug: string | undefined;
  /** The page route this bar lives on, e.g. "/news" or "/newsletter". */
  basePath: string;
  /** Label for the "show everything" tab. Defaults to "All". */
  allLabel?: string;
}

/**
 * Sticky horizontal pill-tab bar for filtering content by category.
 * Used on both the News page and the Newsletter page to ensure
 * a uniform design system across the site.
 */
export default function CategoryTabBar({
  categories,
  activeSlug,
  basePath,
  allLabel = "All",
}: CategoryTabBarProps) {
  const pillBase =
    "rounded-full px-4 py-1.5 text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap";
  const pillActive = "bg-coral text-white";
  const pillInactive =
    "bg-gray-100 text-gray-600 hover:bg-coral/10 hover:text-coral";

  return (
    <section
      aria-label="Category filter"
      className="sticky top-[128px] z-30 border-b border-gray-200 bg-white shadow-sm"
    >
      <Container>
        {/*
          flex-wrap   → pills wrap onto a second line when they overflow.
          gap-x-1.5  → horizontal gap between pills.
          gap-y-2    → vertical gap between the two rows.
          py-3       → top/bottom padding that applies to the whole block.
          Two rows max is a natural result of the container width; no JS needed.
        */}
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2 py-3">
          {/* "All" tab */}
          <Link
            href={basePath}
            className={`${pillBase} ${!activeSlug ? pillActive : pillInactive}`}
          >
            {allLabel}
          </Link>

          {/* Per-category tabs */}
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`${basePath}?category=${cat.slug}`}
              className={`${pillBase} ${
                activeSlug === cat.slug ? pillActive : pillInactive
              }`}
            >
              {cat.category}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
