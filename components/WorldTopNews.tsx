"use client";

import { ArrowRight, BookOpen, Calendar, Clock, FileText, Layers } from "lucide-react";

import Link from "next/link";
import Image from "next/image";
import SectionTitle from "./ui/SectionTitle";
import Container from "./ui/Container";
import OptimizedImage from "./ui/OptimizedImage";
import NewsletterCard from "./ui/NewsletterCard";
import AnimatedAdBanner from "@/components/features/AnimatedAdBanner";
import type { NewsArticle, CategoryWithArticles } from "@/services/api/news";
import type { Advertisement } from "@/services/api/advertisements";
import type { Magazine } from "@/services/api/magazines";
import type { Project } from "@/services/api/projects";
import type { Report } from "@/services/api/reports";

// Small Article Card
interface SmallArticleProps {
  slug: string;
  image: string;
  category: string;
  title: string;
  date: string;
}

function SmallArticleCard({ slug, image, category, title, date }: SmallArticleProps) {
  return (
    <Link href={`/news/${slug}`} className="group flex gap-4">
      <div className="relative size-[100px] shrink-0 overflow-hidden rounded-sm bg-gray-100">
        <OptimizedImage
          src={image}
          alt={title}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="100px"
        />
      </div>
      <div className="min-w-0 flex-1">
        <span className="text-brand-meta text-mini font-semibold tracking-wide uppercase">
          {category}
        </span>
        <h3 className="text-navy group-hover:text-coral mt-1 line-clamp-2 text-fluid-base leading-[1.4] font-semibold capitalize transition-colors">
          {title}
        </h3>
        <div className="text-brand-meta mt-1.5 flex items-center gap-1 text-mini font-semibold tracking-wide uppercase">
          <Calendar className="size-3.5 shrink-0" />
          <span>{date}</span>
        </div>
      </div>
    </Link>
  );
}

// Sports List Item
// Business Sidebar Item
interface BusinessItemProps {
  slug: string;
  category: string;
  title: string;
  date: string;
  image?: string;
}

function BusinessSidebarItem({ slug, category, title, date, image }: BusinessItemProps) {
  return (
    <Link href={`/news/${slug}`} className="group block border-b border-gray-200 pb-6">
      {image && (
        <div className="relative mb-4 h-56 overflow-hidden rounded">
          <OptimizedImage
            src={image}
            alt={title}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 24rem"
          />
        </div>
      )}
      <span className="whitespace-nowrap text-xs font-semibold tracking-wide text-gray-600 uppercase">
        {category}
      </span>
      <h3 className="text-navy group-hover:text-coral mt-2 text-lg leading-tight font-bold capitalize transition-colors">
        {title}
      </h3>
      <div className="text-brand-meta mt-3 flex items-center gap-1 text-xs uppercase">
        <Calendar className="h-4 w-4" />
        <span>{date}</span>
      </div>
    </Link>
  );
}

interface WorldTopNewsProps {
  categoryData?: CategoryWithArticles[];
  articles?: NewsArticle[];
  ads?: Advertisement[];
  magazines?: Magazine[];
  projects?: Project[];
  reports?: Report[];
}

export default function WorldTopNews({
  categoryData = [],
  ads = [],
  magazines = [],
  projects = [],
  reports = [],
}: WorldTopNewsProps) {
  const mainCategories = categoryData.slice(0, -1);
  const sidebarCategory = categoryData[categoryData.length - 1];
  const regularCategories = mainCategories.slice(0, -1);
  const sponsoredCategory = mainCategories[mainCategories.length - 1];
  const horizontalAds = ads.filter((ad) => !ad.verticalBanner);

  return (
    <section id="world-news" className="w-full py-12">
      <Container>
        <SectionTitle title="Latest By Category" />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-10">
          <div className="space-y-12 lg:col-span-7">
            {/* Regular categories — Figma 2074-122: image left + text right + 3 bottom mini cards */}
            {regularCategories.map((cat) => {
              const hero = cat.articles[0];
              const bottomCards = cat.articles.slice(1, 4);
              if (!hero) return null;
              return (
                <div key={cat.category.id}>
                  <SectionTitle title={cat.category.category} />

                  {/* Featured: image left, text right */}
                  <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-[5fr_6fr]">
                    {/* Left: image */}
                    <Link href={`/news/${hero.slug}`} className="group relative block">
                      <div className="relative h-80 overflow-hidden rounded-sm bg-gray-100">
                        <OptimizedImage
                          src={hero.image}
                          alt={hero.title}
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 45vw"
                        />
                      </div>
                    </Link>

                    {/* Right: text */}
                    <div className="flex flex-col justify-center">
                      <span className="whitespace-nowrap text-mini font-semibold tracking-wide text-gray-600 uppercase">
                        {cat.category.category}
                      </span>
                      <Link href={`/news/${hero.slug}`}>
                        <h2 className="text-navy hover:text-coral mt-2 line-clamp-2 text-2xl leading-[1.3] font-bold capitalize transition-colors">
                          {hero.title}
                        </h2>
                      </Link>
                      <div className="mt-3 flex items-center gap-5 text-mini font-semibold tracking-wide text-gray-600 uppercase">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="size-3.5 shrink-0" />
                          <span>{hero.date}</span>
                        </div>
                        {hero.readTime && (
                          <div className="flex items-center gap-1.5">
                            <Clock className="size-3.5 shrink-0" />
                            <span>{hero.readTime}</span>
                          </div>
                        )}
                      </div>
                      {hero.excerpt && (
                        <p className="mt-4 line-clamp-4 text-base leading-7 text-gray-600">
                          {hero.excerpt}
                        </p>
                      )}
                      <Link
                        href={`/news/${hero.slug}`}
                        className="text-navy hover:border-coral hover:text-coral mt-5 inline-flex w-fit items-center gap-2 rounded-sm border border-gray-300 px-[17px] py-2.5 text-sm font-medium tracking-wider uppercase transition-colors"
                      >
                        Read More <span className="sr-only">about {hero.title}</span>
                        <ArrowRight className="size-2.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Bottom: 3 mini cards — text left + image right */}
                  {bottomCards.length > 0 && (
                    <div className="mt-8 grid grid-cols-1 gap-6 border-t border-gray-200 pt-6 sm:grid-cols-3">
                      {bottomCards.map((article) => (
                        <Link
                          key={article.id}
                          href={`/news/${article.slug}`}
                          className="group flex items-start gap-4"
                        >
                          <div className="min-w-0 flex-1">
                            <span className="whitespace-nowrap text-mini font-semibold tracking-wide text-gray-600 uppercase">
                              {cat.category.category}
                            </span>
                            <h3 className="text-navy group-hover:text-coral mt-1 line-clamp-2 text-fluid-base leading-[1.4] font-semibold capitalize transition-colors">
                              {article.title}
                            </h3>
                            <div className="mt-1.5 flex items-center gap-1.5 text-mini font-semibold tracking-wide text-gray-600 uppercase">
                              <Calendar className="size-3.5 shrink-0" />
                              <span>{article.date}</span>
                            </div>
                          </div>
                          <div className="relative size-[100px] shrink-0 overflow-hidden rounded-sm bg-gray-100">
                            <OptimizedImage
                              src={article.image}
                              alt={article.title}
                              className="object-cover"
                              sizes="100px"
                            />
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {categoryData.length === 0 && (
              <p className="text-sm text-gray-600">No categories found.</p>
            )}

            {/* Ad banner between regular categories and sponsored post */}
            {horizontalAds.length > 0 && regularCategories.length > 0 && sponsoredCategory && (
              <div className="h-28">
                <AnimatedAdBanner ads={horizontalAds} className="h-28" />
              </div>
            )}

            {/* Sponsored Posts — last category, Figma 2072-71: full hero image on top + 4 sidebar thumbs */}
            {sponsoredCategory &&
              (() => {
                const hero = sponsoredCategory.articles[0];
                const sideItems = sponsoredCategory.articles.slice(1, 5);
                if (!hero) return null;
                return (
                  <div
                    key={sponsoredCategory.category.id}
                    className="border-t border-gray-200 pt-10"
                  >
                    <SectionTitle title={sponsoredCategory.category.category} />
                    <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-[2fr_1fr]">
                      {/* Left: large image on top + text below */}
                      <article className="group">
                        <Link href={`/news/${hero.slug}`} className="block">
                          <div className="relative aspect-square sm:aspect-video md:aspect-[4/3] lg:h-[360px] w-full overflow-hidden rounded-sm bg-gray-100">
                            <OptimizedImage
                              src={hero.image}
                              alt={hero.title}
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, 60vw"
                            />
                          </div>
                        </Link>
                        <div className="mt-4">
                          <span className="whitespace-nowrap text-mini font-semibold tracking-wide text-gray-600 uppercase">
                            {sponsoredCategory.category.category}
                          </span>
                          <Link href={`/news/${hero.slug}`}>
                            <h2 className="text-navy hover:text-coral mt-2 line-clamp-2 text-2xl leading-tight font-extrabold capitalize transition-colors">
                              {hero.title}
                            </h2>
                          </Link>
                          <div className="mt-2 flex flex-col gap-0.5">
                            {hero.author && (
                              <span className="text-xs text-gray-600">By {hero.author}</span>
                            )}
                            <span className="text-xs text-gray-600">{hero.date}</span>
                          </div>
                        </div>
                      </article>

                      {/* Right: 4 thumbnail sidebar items */}
                      <div className="flex flex-col gap-[26px]">
                        {sideItems.map((article) => (
                          <SmallArticleCard
                            key={article.id}
                            slug={article.slug}
                            image={article.image}
                            category={article.category}
                            title={article.title}
                            date={article.date}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })()}
          </div>

          <div className="border-gray-200 lg:col-span-3 lg:border-l lg:pl-6">
            <div className="lg:sticky lg:top-[150px]">
            {/* Newsletter */}
            <NewsletterCard />

            {sidebarCategory && (
              <>
                <SectionTitle title={sidebarCategory.category.category} />
                <div className="mt-6 space-y-6">
                  {sidebarCategory.articles.slice(0, 3).map((article) => (
                    <BusinessSidebarItem
                      key={article.id}
                      slug={article.slug}
                      image={article.image}
                      category={sidebarCategory.category.category}
                      title={article.title}
                      date={article.date}
                    />
                  ))}
                </div>
              </>
            )}

            {magazines.length > 0 && (
              <div className="mt-8">
                <SectionTitle title="Latest Magazine" />
                <div className="mt-4 space-y-4">
                  {magazines.map((mag) => (
                    <Link
                      key={mag.documentId}
                      href={`/magazine/${mag.documentId}`}
                      className="group flex items-start gap-3"
                    >
                      <div className="relative size-16 shrink-0 overflow-hidden rounded bg-gray-100">
                        {mag.coverImage ? (
                          <Image
                            src={mag.coverImage}
                            alt={mag.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            sizes="64px"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <BookOpen className="size-6 text-gray-300" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold tracking-wider text-gray-600 uppercase">
                          Magazine
                        </span>
                        <h3 className="text-navy group-hover:text-coral mt-0.5 line-clamp-2 text-sm leading-snug font-bold transition-colors">
                          {mag.title}
                        </h3>
                        {mag.publishDate && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-gray-600">
                            <Calendar className="size-3" />
                            {mag.publishDate}
                          </p>
                        )}
                      </div>
                    </Link>
                  ))}
                  <Link
                    href="/magazine"
                    className="text-navy inline-flex items-center gap-1 text-xs font-bold hover:underline"
                  >
                    View all editions <ArrowRight className="size-3" />
                  </Link>
                </div>
              </div>
            )}

            {projects.length > 0 && (
              <div className="mt-8">
                <SectionTitle title="Projects" />
                <div className="mt-4 space-y-4">
                  {projects.map((p) => (
                    <div key={p.documentId} className="flex items-start gap-3">
                      <div className="relative size-16 shrink-0 overflow-hidden rounded bg-gray-100">
                        {p.image ? (
                          <Image
                            src={p.image}
                            alt={p.title}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <Layers className="size-6 text-gray-300" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold tracking-wider text-gray-600 uppercase">
                          Project
                        </span>
                        <h3 className="text-navy mt-0.5 line-clamp-2 text-sm leading-snug font-bold">
                          {p.title}
                        </h3>
                        {p.description && (
                          <p className="mt-0.5 line-clamp-2 text-xs text-gray-600">
                            {p.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {reports.length > 0 && (
              <div className="mt-8">
                <SectionTitle title="Reports" />
                <div className="mt-4 space-y-4">
                  {reports.map((r) => (
                    <div key={r.documentId} className="flex items-start gap-3">
                      <div className="relative size-16 shrink-0 overflow-hidden rounded bg-gray-100">
                        {r.image ? (
                          <Image
                            src={r.image}
                            alt={r.title}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <FileText className="size-6 text-gray-300" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold tracking-wider text-gray-600 uppercase">
                          Report
                        </span>
                        <h4 className="text-navy mt-0.5 line-clamp-2 text-sm leading-snug font-bold">
                          {r.title}
                        </h4>
                        {r.date && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-gray-600">
                            <Calendar className="size-3" />
                            {r.date}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
