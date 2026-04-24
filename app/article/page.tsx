import type { Metadata } from "next";
import { FileText } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import CategoryTabBar from "@/components/ui/CategoryTabBar";
import SectionTitle from "@/components/ui/SectionTitle";
import { getNewsCategories, getNewsArticlesPaginated } from "@/services/api/news";
import ArticleBookshelf from "@/components/features/ArticleBookshelf";

export const metadata: Metadata = {
    title: "Articles",
    description:
        "Browse Mining Discovery's articles — explore by category and stay up to date with the mining industry.",
};

interface PageProps {
    searchParams: Promise<{ category?: string }>;
}

export default async function ArticlePage({ searchParams }: PageProps) {
    const { category: activeSlug } = await searchParams;

    const [categories, { articles, total, pageCount }] = await Promise.all([
        getNewsCategories(),
        getNewsArticlesPaginated(1, 12, activeSlug),
    ]);

    const heading = activeSlug
        ? (categories.find((c) => c.slug === activeSlug)?.category ?? "Articles")
        : "All Articles";

    return (
        <main className="bg-background">
            {/* ── Hero ── */}
            <PageHero title="Mining Discovery Articles" />

            {/* ── Category Filter Tabs ── */}
            <CategoryTabBar
                categories={categories}
                activeSlug={activeSlug}
                basePath="/article"
            />

            {/* ── Bookshelf ── */}
            <section className="py-14">
                <Container>
                    <SectionTitle title={heading} />

                    {articles.length === 0 ? (
                        <div className="mt-12 flex flex-col items-center gap-3 py-20 text-center">
                            <FileText className="size-12 text-gray-300" />
                            <p className="text-sm font-semibold text-gray-600">
                                No articles found{activeSlug ? " for this category" : ""}.
                            </p>
                        </div>
                    ) : (
                        <div className="mt-8">
                            <ArticleBookshelf
                                initialItems={articles}
                                initialTotal={total}
                                initialPageCount={pageCount}
                                categorySlug={activeSlug}
                            />
                        </div>
                    )}
                </Container>
            </section>
        </main>
    );
}