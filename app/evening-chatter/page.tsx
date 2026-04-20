import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { getNewsByCategory, getNewsArticles } from "@/services/api/news";
import { getProjects } from "@/services/api/projects";
import { getAdvertisements } from "@/services/api/advertisements";
import AnimatedAdBanner from "@/components/features/AnimatedAdBanner";
import type { NewsArticle } from "@/services/api/news";
import type { Project } from "@/services/api/projects";

export const metadata: Metadata = {
  title: "Evening Chatter",
  description: "The latest Evening Chatter news from Mining Discovery.",
};

function ArticleRow({ article }: { article: NewsArticle }) {
  return (
    <article className="group grid grid-cols-[200px_1fr] gap-6 border-b border-gray-200 py-7 last:border-b-0">
      <Link href={`/article/${article.slug}`} className="block shrink-0">
        <div className="relative h-44 w-full overflow-hidden rounded-sm bg-gray-100">
          {article.image ? (
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="200px"
            />
          ) : (
            <div className="h-full w-full bg-gray-100" />
          )}
        </div>
      </Link>

      <div className="flex min-w-0 flex-col">
        <h3 className="border-b border-gray-200 pb-2 text-base font-bold text-navy transition-colors group-hover:text-coral">
          <Link href={`/article/${article.slug}`}>{article.title}</Link>
        </h3>

        {article.excerpt && (
          <p className="mt-3 text-sm leading-relaxed text-gray-700">
            {article.excerpt}
          </p>
        )}

        <span className="mt-2 text-sm font-semibold text-coral">{article.date}</span>

        <p className="mt-2 text-sm text-gray-600">By: {article.author || "Mining Discovery"}</p>
      </div>
    </article>
  );
}

function MoreNewsItem({ article }: { article: NewsArticle }) {
  return (
    <article className="group border-b border-gray-200 py-4 last:border-b-0">
      <span className="text-xs text-gray-400">{article.date}</span>
      <Link href={`/article/${article.slug}`}>
        <h4 className="mt-1 text-sm font-bold capitalize leading-snug text-navy transition-colors group-hover:text-coral">
          {article.title}
        </h4>
      </Link>
      {article.excerpt && (
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-500">
          {article.excerpt}
        </p>
      )}
    </article>
  );
}

function ProjectItem({ project }: { project: Project }) {
  return (
    <div className="group flex items-start gap-3 border-b border-gray-200 py-4 last:border-b-0">
      {project.image && (
        <div className="relative size-14 shrink-0 overflow-hidden rounded-sm bg-gray-100">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            sizes="56px"
          />
        </div>
      )}
      <div className="min-w-0">
        <h4 className="text-sm font-bold capitalize leading-snug text-navy transition-colors group-hover:text-coral">
          {project.title}
        </h4>
        {project.description && (
          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-gray-500">
            {project.description.replace(/<[^>]*>/g, "")}
          </p>
        )}
      </div>
    </div>
  );
}

export default async function EveningChatterPage() {
  const [articles, latestNews, projects, ads] = await Promise.all([
    getNewsByCategory("evening-chatter", 20),
    getNewsArticles(8),
    getProjects(5),
    getAdvertisements(6),
  ]);

  return (
    <main className="min-h-screen bg-background">
      <Container className="py-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <SectionTitle title="Evening Chatter" as="h1" />

            {articles.length === 0 ? (
              <p className="py-16 text-center text-sm text-gray-400">
                No articles published yet.
              </p>
            ) : (
              articles.map((article) => (
                <ArticleRow key={article.id} article={article} />
              ))
            )}
          </div>

          <aside className="sticky top-4 space-y-8 lg:border-l lg:pl-8">
            <div>
              <SectionTitle title="More News" />
              {latestNews.map((article) => (
                <MoreNewsItem key={article.id} article={article} />
              ))}
            </div>

            {projects.length > 0 && (
              <div>
                <SectionTitle title="Projects" />
                {projects.map((project) => (
                  <ProjectItem key={project.id} project={project} />
                ))}
              </div>
            )}

            {ads.length > 0 && (
              <div className="relative h-56 w-full">
                <AnimatedAdBanner ads={ads} className="h-56" />
              </div>
            )}
          </aside>
        </div>
      </Container>
    </main>
  );
}
