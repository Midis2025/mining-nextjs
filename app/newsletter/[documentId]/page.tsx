import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { getNewsletterByDocumentId } from "@/services/api/newsletters";
import MagazineReaderClient from "@/app/magazine/[slug]/MagazineReaderClient";
import type { MagazineReaderProps } from "@/app/magazine/[slug]/MagazineReaderClient";

interface ReaderProps {
  params: Promise<{ documentId: string }>;
}

export async function generateMetadata({ params }: ReaderProps): Promise<Metadata> {
  const { documentId } = await params;
  const newsletter = await getNewsletterByDocumentId(documentId);
  if (!newsletter) return { title: "Newsletter Not Found" };
  return {
    title: newsletter.title,
    description: newsletter.description ?? undefined,
  };
}

export default async function NewsletterReaderPage({ params }: ReaderProps) {
  const { documentId } = await params;
  const newsletter = await getNewsletterByDocumentId(documentId);

  if (!newsletter) {
    return (
      <main className="bg-background min-h-screen py-16">
        <Container>
          <div className="text-center">
            <BookOpen className="mx-auto size-16 text-gray-300" />
            <h1 className="text-navy mt-4 text-2xl font-bold">Newsletter Not Found</h1>
            <p className="mt-2 text-sm text-gray-400">
              This newsletter doesn&apos;t exist or has been removed.
            </p>
            <Link
              href="/newsletter"
              className="text-coral mt-6 inline-flex items-center gap-2 text-sm font-medium hover:underline"
            >
              <ArrowLeft className="size-4" />
              Back to Newsletters
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  const dummyMagazine: MagazineReaderProps = {
    pdfUrl: newsletter.pdfUrl,
    buttonLink: null,
    buttonText: null,
  };

  return (
    <main className="bg-background min-h-screen">
      <Container className="py-10">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/newsletter"
            className="hover:text-coral inline-flex items-center gap-2 text-sm text-gray-500 transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to Newsletters
          </Link>
          <p className="text-xs text-gray-400">
            {newsletter.date && `Published ${newsletter.date}`}
          </p>
        </div>

        <SectionTitle title={newsletter.title} as="h1" />

        <div className="mt-8 flex justify-center">
          <MagazineReaderClient magazine={dummyMagazine} />
        </div>
      </Container>
    </main>
  );
}
