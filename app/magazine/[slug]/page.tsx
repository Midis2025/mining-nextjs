import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { getMagazineByDocumentId } from "@/services/api/magazines";
import MagazineReaderClient from "./MagazineReaderClient";

interface MagazineReaderProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: MagazineReaderProps): Promise<Metadata> {
  const { slug } = await params;
  const magazine = await getMagazineByDocumentId(slug);
  if (!magazine) return { title: "Magazine Not Found" };
  return {
    title: magazine.title,
    description: magazine.description ?? undefined,
  };
}

export default async function MagazineReaderPage({ params }: MagazineReaderProps) {
  const { slug } = await params;
  const magazine = await getMagazineByDocumentId(slug);

  if (!magazine) {
    return (
      <main className="min-h-screen bg-background py-16">
        <Container>
          <div className="text-center">
            <BookOpen className="mx-auto size-16 text-gray-300" />
            <h1 className="mt-4 text-2xl font-bold text-navy">Edition Not Found</h1>
            <p className="mt-2 text-sm text-gray-400">
              This magazine edition doesn&apos;t exist or has been removed.
            </p>
            <Link
              href="/magazine"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-coral hover:underline"
            >
              <ArrowLeft className="size-4" />
              Back to Magazine
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className="bg-background">
      <Container className="py-10">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/magazine"
            className="inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-coral"
          >
            <ArrowLeft className="size-4" />
            Back to Magazine
          </Link>
          <p className="text-xs text-gray-400">
            {magazine.publishDate && `Published ${magazine.publishDate}`}
          </p>
        </div>

        <SectionTitle title={magazine.title} as="h1" />

        <div className="flex justify-center">
          <MagazineReaderClient magazine={magazine} />
        </div>
      </Container>
    </main>
  );
}
