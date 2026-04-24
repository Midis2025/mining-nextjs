"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { NAVIGATION_LINKS, SUBMIT_NEWS_LINK } from "@/config/constants";
import type { NewsCategory } from "@/services/api/news";
import ArticleSearch from "@/components/features/ArticleSearch";

interface MobileNavProps {
  categories: NewsCategory[];
}

export default function MobileNav({ categories }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className="flex items-center gap-3 lg:hidden">
      {/* Mobile Search Toggle */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="bg-brand-sand hover:bg-brand-gold flex size-10 shrink-0 items-center justify-center rounded-full text-white transition-all hover:scale-105 active:scale-95 sm:hidden"
        aria-label="Search"
      >
        <Search size={18} />
      </button>

      {/* Mobile Menu Toggle */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex size-10 items-center justify-center rounded-full bg-gray-100 transition-all hover:bg-gray-200 active:scale-95"
        aria-label="Open navigation"
      >
        <div className="flex flex-col gap-1.5">
          <div className="h-0.5 w-5 rounded-full bg-navy" />
          <div className="h-0.5 w-5 rounded-full bg-navy" />
          <div className="h-0.5 w-5 rounded-full bg-navy" />
        </div>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-50 flex w-[85vw] max-w-[320px] sm:w-[320px] flex-col transform bg-white p-6 shadow-2xl transition-transform duration-400 cubic-bezier(0.4, 0, 0.2, 1) ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
          <h2 className="text-navy text-xl font-black tracking-widest uppercase">Navigation</h2>
          <button
            onClick={closeMenu}
            className="hover:text-coral rounded-full p-3 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-gray-600 transition-all hover:bg-red-50 hover:rotate-90 active:scale-95"
            aria-label="Close menu"
          >
            <X className="size-6" />
          </button>
        </div>

        <div className="mb-6 block sm:hidden">
          <ArticleSearch onNavigate={closeMenu} />
        </div>

        <nav
          className="flex flex-col space-y-4 overflow-y-auto"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) {
              closeMenu();
            }
          }}
        >
          {NAVIGATION_LINKS.map((link) => {
            if (link.href === "/news") {
              return (
                <div key={link.href} className="flex flex-col space-y-2">
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="text-navy hover:text-coral text-lg font-bold transition-colors"
                  >
                    {link.label}
                  </Link>
                  <div className="ml-4 flex flex-col space-y-2 border-l-2 border-gray-100 py-2 pl-4">
                    {categories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/news?category=${cat.slug}`}
                        onClick={closeMenu}
                        className="hover:text-coral text-sm font-semibold text-gray-600 transition-colors"
                      >
                        {cat.category}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            if (link.href === "/magazine") {
              return (
                <div key={link.href} className="flex flex-col space-y-2">
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="text-navy hover:text-coral text-lg font-bold transition-colors"
                  >
                    {link.label}
                  </Link>
                  <div className="ml-4 flex flex-col space-y-2 border-l-2 border-gray-100 py-2 pl-4">
                    <Link
                      href="/magazine"
                      onClick={closeMenu}
                      className="hover:text-coral text-sm font-semibold text-gray-600 transition-colors"
                    >
                      Magazine
                    </Link>
                    <Link
                      href="/newsletter"
                      onClick={closeMenu}
                      className="hover:text-coral text-sm font-semibold text-gray-600 transition-colors"
                    >
                      Newsletter
                    </Link>
                    <Link
                      href="/article"
                      onClick={closeMenu}
                      className="hover:text-coral text-sm font-semibold text-gray-600 transition-colors"
                    >
                      Article
                    </Link>
                    <Link
                      href="/ceo-profiles"
                      onClick={closeMenu}
                      className="hover:text-coral text-sm font-semibold text-gray-600 transition-colors"
                    >
                      CEO Profiles
                    </Link>
                    <Link
                      href="/company-profiles"
                      onClick={closeMenu}
                      className="hover:text-coral text-sm font-semibold text-gray-600 transition-colors"
                    >
                      Company Profile
                    </Link>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="text-navy hover:text-coral text-lg font-bold transition-colors"
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-gray-100 pt-6">
          <Link
            href={SUBMIT_NEWS_LINK.href}
            onClick={closeMenu}
            className="bg-navy hover:bg-brand-gold flex w-full items-center justify-center rounded-sm px-4 py-4 text-sm font-black tracking-widest text-white uppercase shadow-lg transition-all active:scale-95"
          >
            {SUBMIT_NEWS_LINK.label}
          </Link>
        </div>
      </div>
    </div>
  );
}
