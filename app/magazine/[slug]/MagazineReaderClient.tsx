"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";
import type { Magazine } from "@/services/api/magazines";

const MagazineFlipBook = dynamic(
  () => import("@/components/features/MagazineFlipBook"),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center gap-2 py-24 text-white/40">
        <Loader2 className="size-5 animate-spin" />
        <span className="text-sm">Loading flipbook...</span>
      </div>
    ),
  }
);

export default function MagazineReaderClient({ magazine }: { magazine: Magazine }) {
  return <MagazineFlipBook magazine={magazine} />;
}
