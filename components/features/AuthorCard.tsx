import Image from "next/image";
import { Share2 } from "lucide-react";
import Button from "@/components/ui/Button";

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
  return (
    <div className="flex items-center justify-between border-b border-gray-100 pb-6">
      <div className="flex items-center gap-4">
        <div className="relative size-12 overflow-hidden rounded-full">
          <Image
            src={avatarUrl}
            alt={name}
            fill
            className="object-cover"
            sizes="48px"
          />
        </div>
        <div>
          <p className="font-semibold text-brand-ink">{name}</p>
          <p className="text-sm text-gray-500">
            {role} • {date}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-brand-gold hover:text-brand-gold"
          aria-label="Share article"
        >
          <Share2 size={16} />
        </button>
        <Button variant="primary" size="sm">
          Subscribe
        </Button>
      </div>
    </div>
  );
}
