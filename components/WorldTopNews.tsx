"use client";

import { ArrowRight, BookOpen, Calendar, Clock, FileText, Layers, User } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SectionTitle from "./ui/SectionTitle";
import Container from "./ui/Container";
import Button from "./ui/Button";
import OptimizedImage from "./ui/OptimizedImage";
import type { CategoryWithArticles } from "@/services/api/news";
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
    <Link href={`/article/${slug}`} className="group flex gap-4">
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded">
        <OptimizedImage
          src={image}
          alt={title}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="96px"
        />
      </div>
      <div className="flex-1">
        <span className="text-gray-500 text-xs font-semibold uppercase tracking-wide">{category}</span>
        <h4 className="text-navy text-base font-bold capitalize leading-tight mt-1 group-hover:text-coral transition-colors">
          {title}
        </h4>
        <div className="flex items-center gap-1 mt-2 text-gray-500 text-xs uppercase">
          <Calendar className="w-4 h-4" />
          <span>{date}</span>
        </div>
      </div>
    </Link>
  );
}

// Sports List Item
interface SportsItemProps {
  slug: string;
  image: string;
  category: string;
  title: string;
  date: string;
}

function SportsListItem({ slug, image, category, title, date }: SportsItemProps) {
  return (
    <Link href={`/article/${slug}`} className="group flex gap-4 pb-4 border-b border-gray-200 last:border-b-0">
      <div className="relative size-20 shrink-0 overflow-hidden rounded">
        <OptimizedImage src={image} alt={title} className="object-cover" sizes="80px" />
      </div>
      <div className="flex-1">
        <span className="text-gray-500 text-xs font-semibold uppercase tracking-wide">{category}</span>
        <h4 className="text-navy text-sm font-semibold capitalize leading-tight mt-1 group-hover:text-coral transition-colors">
          {title}
        </h4>
        <div className="flex items-center gap-1 mt-2 text-gray-500 text-xs">
          <Calendar className="w-3 h-3" />
          <span>{date}</span>
        </div>
      </div>
    </Link>
  );
}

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
    <Link href={`/article/${slug}`} className="group block pb-6 border-b border-gray-200">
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
      <span className="text-gray-500 text-xs font-semibold uppercase tracking-wide">{category}</span>
      <h4 className="text-navy text-lg font-bold capitalize leading-tight mt-2 group-hover:text-coral transition-colors">
        {title}
      </h4>
      <div className="flex items-center gap-1 mt-3 text-gray-500 text-xs uppercase">
        <Calendar className="w-4 h-4" />
        <span>{date}</span>
      </div>
    </Link>
  );
}

interface WorldTopNewsProps {
  categoryData?: CategoryWithArticles[];
  magazines?: Magazine[];
  projects?: Project[];
  reports?: Report[];
}

export default function WorldTopNews({
  categoryData = [],
  magazines = [],
  projects = [],
  reports = [],
}: WorldTopNewsProps) {
  const [email, setEmail] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail("");
    setAgreedToTerms(false);
  };

  const mainCategories = categoryData.slice(0, -1);
  const sidebarCategory = categoryData[categoryData.length - 1];

  return (
    <section id="world-news" className="w-full py-12">
      <Container>
        <SectionTitle title="Latest By Category" />

        <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 mt-8">
          <div className="lg:col-span-7 space-y-12">
            {mainCategories.map((cat) => {
              const [featured, ...rest] = cat.articles;
              if (!featured) return null;
              return (
                <div key={cat.category.id}>
                  <SectionTitle title={cat.category.category} />
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
                    <div className="lg:col-span-5">
                      <Link href={`/article/${featured.slug}`} className="group block">
                        <div className="relative h-72 overflow-hidden rounded">
                          <OptimizedImage
                            src={featured.image}
                            alt={featured.title}
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            sizes="(max-width: 1024px) 100vw, 28rem"
                          />
                        </div>
                      </Link>
                    </div>
                    <div className="lg:col-span-7">
                      <span className="text-gray-500 text-xs font-semibold uppercase tracking-wide">
                        {featured.category}
                      </span>
                      <Link href={`/article/${featured.slug}`}>
                        <h2 className="text-navy text-xl font-bold capitalize leading-tight mt-2 hover:text-coral transition-colors cursor-pointer">
                          {featured.title}
                        </h2>
                      </Link>
                      <div className="flex items-center gap-4 mt-3 text-gray-500 text-xs font-semibold uppercase">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{featured.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{featured.readTime}</span>
                        </div>
                      </div>
                      {featured.excerpt && (
                        <p className="text-gray-600 text-sm leading-relaxed mt-3 line-clamp-3">
                          {featured.excerpt}
                        </p>
                      )}
                      <Link href={`/article/${featured.slug}`}>
                        <Button variant="outline" size="md" className="mt-4 gap-2">
                          Read More
                          <ArrowRight className="w-3 h-3" />
                        </Button>
                      </Link>
                    </div>
                  </div>

                  {rest.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                      {rest.slice(0, 3).map((article) => (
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
                  )}
                </div>
              );
            })}

            {categoryData.length === 0 && (
              <p className="text-gray-400 text-sm">No categories found.</p>
            )}
          </div>

          <div className="border-gray-200 lg:col-span-3 lg:border-l lg:pl-6 lg:self-start lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
            <div className="bg-navy p-8 rounded mb-8">
              <div className="flex justify-center mb-4">
                <User className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-white text-xl font-extrabold text-center mb-2">Daily Newsletter</h3>
              <p className="text-white text-base text-center mb-6 capitalize">
                Get all the top stories from Blogs to keep track.
              </p>
              <form onSubmit={handleSubscribe} className="space-y-4">
                <input
                  type="email"
                  name="sidebar-email"
                  autoComplete="email"
                  placeholder="Enter your e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded px-5 py-3 text-sm text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sand"
                />
                <Button type="submit" variant="primary" size="md" className="w-full">
                  Subscribe Now
                </Button>
                <label className="flex items-start gap-2 text-blue-300 text-xs">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="mt-1"
                  />
                  <span>I agree to the terms & conditions</span>
                </label>
              </form>
            </div>

            {sidebarCategory && (
              <>
                <SectionTitle title={sidebarCategory.category.category} />
                <div className="space-y-6 mt-6">
                  {sidebarCategory.articles.slice(0, 3).map((article) => (
                    <BusinessSidebarItem
                      key={article.id}
                      slug={article.slug}
                      image={article.image}
                      category={article.category}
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
                          <Image src={mag.coverImage} alt={mag.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="64px" />
                        ) : (
                          <div className="flex h-full items-center justify-center"><BookOpen className="size-6 text-gray-300" /></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Magazine</span>
                        <h4 className="mt-0.5 line-clamp-2 text-sm font-bold leading-snug text-navy transition-colors group-hover:text-coral">{mag.title}</h4>
                        {mag.publishDate && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-gray-400"><Calendar className="size-3" />{mag.publishDate}</p>
                        )}
                      </div>
                    </Link>
                  ))}
                  <Link href="/magazine" className="inline-flex items-center gap-1 text-xs font-bold text-coral hover:underline">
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
                          <Image src={p.image} alt={p.title} fill className="object-cover" sizes="64px" />
                        ) : (
                          <div className="flex h-full items-center justify-center"><Layers className="size-6 text-gray-300" /></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Project</span>
                        <h4 className="mt-0.5 line-clamp-2 text-sm font-bold leading-snug text-navy">{p.title}</h4>
                        {p.description && <p className="mt-0.5 line-clamp-2 text-xs text-gray-500">{p.description}</p>}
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
                          <Image src={r.image} alt={r.title} fill className="object-cover" sizes="64px" />
                        ) : (
                          <div className="flex h-full items-center justify-center"><FileText className="size-6 text-gray-300" /></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Report</span>
                        <h4 className="mt-0.5 line-clamp-2 text-sm font-bold leading-snug text-navy">{r.title}</h4>
                        {r.date && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-gray-400"><Calendar className="size-3" />{r.date}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
