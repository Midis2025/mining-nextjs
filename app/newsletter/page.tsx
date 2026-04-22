import type { Metadata } from "next";
import { FileText } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import CategoryTabBar from "@/components/ui/CategoryTabBar";
import { getNewsCategories } from "@/services/api/news";
import { getPostNewslettersPaginated } from "@/services/api/newsletters";
import InfiniteFeed from "@/components/features/InfiniteFeed";

export const metadata: Metadata = {
  title: "Newsletter",
  description:
    "Browse Mining Discovery's newsletter archive — explore issues by category and stay up to date with the mining industry.",
};

interface PageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function NewsletterPage({ searchParams }: PageProps) {
  const { category: activeSlug } = await searchParams;

  const [categories, { newsletters, total, pageCount }] = await Promise.all([
    getNewsCategories(),
    getPostNewslettersPaginated(1, 12, activeSlug),
  ]);

  return (
    <main className="bg-background">
      {/* ── Hero ── */}
      <PageHero
        eyebrow="Stay Informed"
        title="Mining Discovery Newsletter"
        description="Curated mining news, analysis, and insights delivered to your inbox. Browse past issues or subscribe to never miss an update."
      />

      {/* ── Category Filter Tabs ── */}
      <CategoryTabBar
        categories={categories}
        activeSlug={activeSlug}
        basePath="/newsletter"
      />

      {/* ── Newsletter Grid ── */}
      <section className="py-14">
        <Container>
          <h2 className="text-navy text-3xl font-extrabold">
            {activeSlug
              ? (categories.find((c) => c.slug === activeSlug)?.category ?? "Newsletter")
              : "Latest Issues"}
          </h2>

          {newsletters.length === 0 ? (
            <div className="mt-12 flex flex-col items-center gap-3 py-20 text-center">
              <FileText className="size-12 text-gray-300" />
              <p className="text-sm font-semibold text-gray-400">
                No newsletters found{activeSlug ? " for this category" : ""}.
              </p>
            </div>
          ) : (
            <InfiniteFeed
              type="newsletter"
              initialItems={newsletters}
              initialTotal={total}
              initialPageCount={pageCount}
              categorySlug={activeSlug}
            />
          )}
        </Container>
      </section>
    </main>
  );
}
