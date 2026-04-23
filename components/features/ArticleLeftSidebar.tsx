"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Share2,
  FileText,
  Target,
  Lightbulb,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";
import TableOfContents from "./TableOfContents";
import type { TOCItem } from "@/lib/toc";

function getIconForTitle(title: string): React.ReactNode {
  const t = title.toLowerCase();
  if (t.includes("intro")) return <FileText size={12} />;
  if (t.includes("drill") || t.includes("strategic") || t.includes("campaign"))
    return <Target size={12} />;
  if (t.includes("thesis") || t.includes("key") || t.includes("idea"))
    return <Lightbulb size={12} />;
  if (t.includes("financial") || t.includes("analysis"))
    return <TrendingUp size={12} />;
  if (t.includes("risk")) return <AlertTriangle size={12} />;
  if (t.includes("conclusion")) return <CheckCircle size={12} />;
  return <FileText size={12} />;
}

interface ArticleLeftSidebarProps {
  author: string;
  role?: string;
  date: string;
  avatarUrl?: string;
  tocItems: TOCItem[];
}

export default function ArticleLeftSidebar({
  author,
  role = "Mining Analyst",
  date,
  avatarUrl = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
  tocItems,
}: ArticleLeftSidebarProps) {
  const handleShare = async () => {
    if (typeof window === "undefined") return;
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url: window.location.href });
      } catch { }
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  const sections = tocItems.map((item) => ({
    id: item.id,
    title: item.title,
    icon: getIconForTitle(item.title),
  }));

  return (
    <div className="sticky top-24">
      {/* Author info */}
      <div className="flex items-start gap-3 pb-5">
        <div className="relative size-10 shrink-0 overflow-hidden rounded-full">
          <Image
            src={avatarUrl}
            alt={author}
            fill
            className="object-cover"
            sizes="40px"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-navy">{author}</p>
          <p className="text-xs text-gray-600">{role}</p>
          <p className="mt-0.5 text-xs text-gray-600">{date}</p>
        </div>
      </div>

      {/* Share + Subscribe */}
      <div className="flex items-center gap-3 border-b border-gray-100 pb-6">
        <button
          type="button"
          onClick={handleShare}
          aria-label="Share article"
          className="flex size-9 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-colors hover:border-coral hover:text-coral"
        >
          <Share2 size={15} />
        </button>
        <Link
          href="/newsletter"
          className="flex-1 rounded-sm bg-navy py-2 text-center text-[10px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-coral"
        >
          Subscribe
        </Link>
      </div>

      {/* Table of Contents */}
      {sections.length > 0 && (
        <div className="pt-6">
          <TableOfContents sections={sections} />
        </div>
      )}
    </div>
  );
}
