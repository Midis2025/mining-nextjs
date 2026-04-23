"use client";

import Image from "next/image";
import { Share2 } from "lucide-react";

interface AuthorCardProps {
  name: string;
  role: string;
  date: string;
  avatarUrl?: string;
}

export default function AuthorCard({
  name,
  role,
  date,
  avatarUrl = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
}: AuthorCardProps) {
  const handleShare = async () => {
    if (typeof window === "undefined") return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          url: window.location.href,
        });
      } catch (err) {
        console.error("Share failed:", err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <div className="flex items-center justify-between border-b border-gray-100 pb-6">
      <div className="flex items-center gap-4">
        <div className="relative size-12 overflow-hidden rounded-full">
          <Image src={avatarUrl} alt={name} fill className="object-cover" sizes="48px" />
        </div>
        <div>
          <p className="text-brand-ink font-semibold">{name}</p>
          <p className="text-sm text-gray-600">
            {role} • {date}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleShare}
          className="hover:border-brand-gold hover:text-brand-gold flex size-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-colors"
          aria-label="Share article"
        >
          <Share2 size={16} />
        </button>
      </div>
    </div>
  );
}
