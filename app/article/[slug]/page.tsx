import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import Container from "@/components/ui/Container";
import RecommendedReading from "@/components/features/RecommendedReading";
import ArticleNewsletterBox from "@/components/features/ArticleNewsletterBox";
import AuthorCard from "@/components/features/AuthorCard";
import { getArticleByDocumentId, getNewsArticles } from "@/services/api/news";
import SectionTitle from "@/components/ui/SectionTitle";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleByDocumentId(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt || "",
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const [article, moreArticles] = await Promise.all([
    getArticleByDocumentId(slug),
    getNewsArticles(5),
  ]);

  if (!article) {
    return (
      <main className="py-16">
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-navy">Article Not Found</h1>
            <p className="mt-4 text-gray-500">
              The article you&apos;re looking for doesn&apos;t exist.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 text-coral hover:underline"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className="py-8">
      <Container>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-coral"
        >
          <ArrowLeft size={16} />
          Back to Articles
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-9">
            {article.category && (
              <span className="inline-block rounded bg-coral px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                {article.category}
              </span>
            )}

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-navy md:text-4xl lg:text-5xl">
              {article.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-500">
              {article.date && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="size-4" />
                  {article.date}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <Clock className="size-4" />
                {article.readTime} read
              </span>
            </div>

            {article.image && (
              <div className="mt-6 overflow-hidden rounded-lg bg-gray-100 shadow-md">
                <div className="relative aspect-video">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 900px"
                  />
                </div>
              </div>
            )}

            <div className="mt-8">
              <AuthorCard
                name={article.author || "Mining Discovery"}
                role="Contributor"
                date={article.date}
              />
            </div>

            {article.excerpt && (
              <p className="mt-6 text-lg font-medium leading-relaxed text-gray-600 border-l-4 border-coral pl-4">
                {article.excerpt}
              </p>
            )}

            {article.body ? (
              <div
                className="prose prose-lg mt-8 max-w-none prose-headings:font-bold prose-headings:text-navy prose-a:text-coral prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg"
                dangerouslySetInnerHTML={{ __html: article.body }}
              />
            ) : (
              <p className="mt-8 text-gray-400 italic">No article body available.</p>
            )}

            <footer className="mt-12 border-t border-gray-200 pt-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-coral transition-colors hover:opacity-75"
              >
                <ArrowLeft size={16} />
                Back to Articles
              </Link>
            </footer>
          </div>

          <aside className="lg:col-span-3">
            <div className="sticky top-6 space-y-8">
              <div>
                <SectionTitle title="More Stories" />
                {moreArticles
                  .filter((a) => a.documentId !== slug)
                  .slice(0, 4)
                  .map((a) => (
                    <article key={a.id} className="group border-b border-gray-200 py-4 last:border-b-0">
                      <span className="text-xs text-gray-400">{a.date}</span>
                      <Link href={`/article/${a.slug}`}>
                        <h4 className="mt-1 text-sm font-bold capitalize leading-snug text-navy transition-colors group-hover:text-coral">
                          {a.title}
                        </h4>
                      </Link>
                    </article>
                  ))}
              </div>
              <RecommendedReading />
              <ArticleNewsletterBox />
            </div>
          </aside>
        </div>
      </Container>
    </main>
  );
}
