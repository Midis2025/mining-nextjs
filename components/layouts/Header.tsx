import Link from "next/link";
import { TrendingUp, ChevronDown } from "lucide-react";
import BrandLogo from "./BrandLogo";
import Container from "../ui/Container";
import { NAVIGATION_LINKS, SOCIAL_LINKS, SUBMIT_NEWS_LINK } from "@/config/constants";
import { getNewsCategories, getNewsArticles } from "@/services/api/news";
import VerticalTicker from "@/components/features/VerticalTicker";
import ArticleSearch from "@/components/features/ArticleSearch";
import MobileNav from "@/components/layouts/MobileNav";
import { getSocialIcon } from "@/config/content/social-icons";

export default async function Header() {
  const [categories, trendingArticles] = await Promise.all([
    getNewsCategories(),
    getNewsArticles(8),
  ]);
  return (
    <header className="sticky top-0 z-50 w-full flex flex-col">
      {/* ── Top bar: Trending / Royal Blue (#081121) ── */}
      <div className="bg-brand-navy w-full">
        <Container className="flex h-12 items-center justify-between gap-2 sm:gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-4">
            <div className="flex shrink-0 items-center gap-2">
              <div className="bg-coral flex size-7 items-center justify-center rounded-full">
                <TrendingUp className="size-3 text-white" />
              </div>
              <span className="text-xs font-semibold text-white uppercase">Trending</span>
            </div>

            {trendingArticles.length > 0 && (
              <div className="hidden min-w-0 flex-1 overflow-hidden md:block">
                <VerticalTicker
                  items={trendingArticles.map((a) => ({ slug: a.slug, title: a.title }))}
                />
              </div>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <span className="text-brand-meta hidden text-xs font-bold tracking-wider uppercase sm:block">
              Follow Us:
            </span>
            <div className="flex items-center gap-2 sm:gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-coral text-white transition-colors p-3 -m-3 min-h-[44px] min-w-[44px] inline-flex items-center justify-center"
                  aria-label={social.label}
                >
                  {getSocialIcon(social.key, 14)}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <div className="w-full h-20 border-b border-gray-200 bg-white">
        <Container className="flex h-full items-center justify-between gap-3 sm:gap-6">
          <BrandLogo
            className="w-32 shrink-0 sm:w-40 lg:w-44"
            imageClassName="drop-shadow-md max-h-[60px] object-contain"
            preload
          />

          <nav className="hidden flex-1 items-center justify-center lg:flex">
            {NAVIGATION_LINKS.map((link) => {
              if (link.href === "/news") {
                return (
                  <div key={link.href} className="group relative flex h-16 items-center">
                    <Link
                      href={link.href}
                      className="text-navy hover:text-coral group-hover:text-coral flex h-full items-center gap-1 px-2 xl:px-3 text-xs xl:text-sm font-bold whitespace-nowrap transition-colors"
                    >
                      {link.label}
                      <ChevronDown className="size-3.5 transition-transform duration-200 group-hover:rotate-180" />
                    </Link>

                    <div
                      className="invisible absolute top-full left-1/2 z-50 -translate-x-1/2 rounded-b-lg border border-t-0 border-gray-100 bg-white opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:opacity-100"
                      style={{ minWidth: "220px" }}
                    >
                      <div className="max-h-72 overflow-y-auto overscroll-contain space-y-1 px-2 py-3">
                        <Link
                          href="/news"
                          className="text-navy hover:text-coral block rounded-md px-4 py-2 text-xs font-extrabold tracking-widest uppercase transition-colors hover:bg-gray-50"
                        >
                          View All
                        </Link>
                        {categories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/news?category=${cat.slug}`}
                            className="text-navy hover:text-coral block rounded-md px-4 py-2 text-xs font-extrabold tracking-widest uppercase transition-colors hover:bg-gray-50"
                          >
                            {cat.category}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              if (link.href === "/magazine") {
                return (
                  <div key={link.href} className="group relative flex h-16 items-center">
                    <Link
                      href={link.href}
                      className="text-navy hover:text-coral group-hover:text-coral flex h-full items-center gap-1 px-2 xl:px-3 text-xs xl:text-sm font-bold whitespace-nowrap transition-colors"
                    >
                      {link.label}
                      <ChevronDown className="size-3.5 transition-transform duration-200 group-hover:rotate-180" />
                    </Link>

                    <div
                      className="invisible absolute top-full left-1/2 z-50 -translate-x-1/2 rounded-b-lg border border-t-0 border-gray-100 bg-white opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:opacity-100"
                      style={{ minWidth: "220px" }}
                    >
                      <div className="max-h-72 overflow-y-auto overscroll-contain space-y-1 px-2 py-3">
                        <Link
                          href="/magazine"
                          className="text-navy hover:text-coral block rounded-md px-4 py-2 text-xs font-extrabold tracking-widest uppercase transition-colors hover:bg-gray-50"
                        >
                          Magazine
                        </Link>
                        <Link
                          href="/newsletter"
                          className="text-navy hover:text-coral block rounded-md px-4 py-2 text-xs font-extrabold tracking-widest uppercase transition-colors hover:bg-gray-50"
                        >
                          Newsletter
                        </Link>
                        <Link
                          href="/article"
                          className="text-navy hover:text-coral block rounded-md px-4 py-2 text-xs font-extrabold tracking-widest uppercase transition-colors hover:bg-gray-50"
                        >
                          Article
                        </Link>
                        <Link
                          href="/ceo-profiles"
                          className="text-navy hover:text-coral block rounded-md px-4 py-2 text-xs font-extrabold tracking-widest uppercase transition-colors hover:bg-gray-50"
                        >
                          CEO Profiles
                        </Link>
                        <Link
                          href="/company-profiles"
                          className="text-navy hover:text-coral block rounded-md px-4 py-2 text-xs font-extrabold tracking-widest uppercase transition-colors hover:bg-gray-50"
                        >
                          Company Profile
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-navy hover:text-coral flex h-16 items-center px-2 xl:px-3 text-xs xl:text-sm font-bold whitespace-nowrap transition-colors"
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden sm:block">
            <ArticleSearch />
          </div>

          <Link
            href={SUBMIT_NEWS_LINK.href}
            className="bg-coral hover:bg-coral/80 hidden shrink-0 items-center rounded-sm px-3 py-1.5 text-[10px] xl:px-4 xl:py-2 xl:text-xs font-bold tracking-wider text-white uppercase transition-colors lg:flex"
          >
            <span className="xl:hidden">Submit PR</span>
            <span className="hidden xl:inline">{SUBMIT_NEWS_LINK.label}</span>
          </Link>



          <MobileNav categories={categories} />
        </Container>
      </div>
    </header>
  );
}
