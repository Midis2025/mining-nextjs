import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, User } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { getCeoProfileByDocumentId } from "@/services/api/ceo-profiles";
import MagazineReaderClient, {
  type MagazineReaderProps,
} from "@/app/magazine/[slug]/MagazineReaderClient";

interface ReaderProps {
  params: Promise<{ documentId: string }>;
}

export async function generateMetadata({ params }: ReaderProps): Promise<Metadata> {
  const { documentId } = await params;
  const profile = await getCeoProfileByDocumentId(documentId);
  if (!profile) return { title: "CEO Profile Not Found" };
  return {
    title: profile.name,
    description: profile.designation ?? undefined,
  };
}

export default async function CeoProfileReaderPage({ params }: ReaderProps) {
  const { documentId } = await params;
  const profile = await getCeoProfileByDocumentId(documentId);

  if (!profile) {
    return (
      <main className="bg-background min-h-screen py-16">
        <Container>
          <div className="text-center">
            <User className="mx-auto size-16 text-gray-300" />
            <h1 className="text-navy mt-4 text-2xl font-bold">Profile Not Found</h1>
            <p className="mt-2 text-sm text-gray-400">
              This CEO profile doesn&apos;t exist or has been removed.
            </p>
            <Link
              href="/ceo-profiles"
              className="text-coral mt-6 inline-flex items-center gap-2 text-sm font-medium hover:underline"
            >
              <ArrowLeft className="size-4" />
              Back to Profiles
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  const dummyMagazine: MagazineReaderProps = {
    pdfUrl: profile.pdfUrl,
    buttonLink: null,
    buttonText: null,
  };

  return (
    <main className="bg-background min-h-screen">
      <Container className="py-10">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/ceo-profiles"
            className="hover:text-coral inline-flex items-center gap-2 text-sm text-gray-500 transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to Profiles
          </Link>
        </div>

        <SectionTitle title={profile.name} as="h1" />
        <p className="text-coral mt-2 text-center text-sm font-bold">{profile.designation}</p>

        <div className="mt-8 flex justify-center">
          <MagazineReaderClient magazine={dummyMagazine} />
        </div>
      </Container>
    </main>
  );
}
