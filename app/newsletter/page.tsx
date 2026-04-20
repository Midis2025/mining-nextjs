import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FileText, Download, Calendar, Tag } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { getNewsCategories } from "@/services/api/news";
import { getPostNewsletters } from "@/services/api/newsletters";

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

  const [categories, newsletters] = await Promise.all([
    getNewsCategories(),
    getPostNewsletters(activeSlug, 24),
  ]);

  return (
    <main className="bg-background">

      {/* ── Hero ── */}
      <section className="bg-navy py-16">
        <Container>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-sand">
            Stay Informed
          </p>
          <h1 className="mt-3 text-4xl font-extrabold text-white md:text-5xl">
            Mining Discovery Newsletter
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70">
            Curated mining news, analysis, and insights delivered to your inbox. Browse past
            issues or subscribe to never miss an update.
          </p>
        </Container>
      </section>

      {/* ── Category Filter Tabs ── */}
      <section className="sticky top-0 z-30 border-b border-gray-200 bg-white shadow-sm">
        <Container>
          <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
            <Link
              href="/newsletter"
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                !activeSlug
                  ? "bg-coral text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-coral/10 hover:text-coral"
              }`}
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/newsletter?category=${cat.slug}`}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeSlug === cat.slug
                    ? "bg-coral text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-coral/10 hover:text-coral"
                }`}
              >
                {cat.category}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Newsletter Grid ── */}
      <section className="py-14">
        <Container>
          <SectionTitle
            title={
              activeSlug
                ? (categories.find((c) => c.slug === activeSlug)?.category ?? "Newsletter")
                : "Latest Issues"
            }
          />

          {newsletters.length === 0 ? (
            <div className="mt-12 flex flex-col items-center gap-3 py-20 text-center">
              <FileText className="size-12 text-gray-300" />
              <p className="text-sm font-semibold text-gray-400">
                No newsletters found{activeSlug ? " for this category" : ""}.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {newsletters.map((post) => (
                <NewsletterCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </Container>
      </section>

    </main>
  );
}

interface NewsletterCardProps {
  post: {
    id: number;
    title: string;
    description: string | null;
    coverImage: string;
    pdfUrl: string | null;
    category: string;
    date: string;
  };
}

function NewsletterCard({ post }: NewsletterCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">

      {/* Cover image */}
      <div className="relative h-48 w-full overflow-hidden bg-gray-100">
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <FileText className="size-12 text-gray-300" />
          </div>
        )}

        {/* Category badge */}
        <span className="absolute left-3 top-3 rounded-full bg-coral px-3 py-1 text-xs font-bold text-white">
          {post.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h2 className="line-clamp-2 text-sm font-extrabold leading-snug text-navy">
          {post.title}
        </h2>

        {post.description && (
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-gray-500">
            {post.description}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between pt-4">
          <div className="flex items-center gap-3 text-xs text-gray-400">
            {post.date && (
              <span className="flex items-center gap-1">
                <Calendar className="size-3" />
                {post.date}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Tag className="size-3" />
              {post.category}
            </span>
          </div>

          {post.pdfUrl && (
            <a
              href={post.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-lg bg-navy px-3 py-1.5 text-xs font-bold text-white transition-opacity hover:opacity-80"
            >
              <Download className="size-3" />
              PDF
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
