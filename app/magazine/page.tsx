import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, BookOpen, ExternalLink } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import PageHero from "@/components/ui/PageHero";
import MagazineCarousel from "@/components/features/MagazineCarousel";
import { getMagazines } from "@/services/api/magazines";
import type { Magazine } from "@/services/api/magazines";

export const metadata: Metadata = {
  title: "Magazine",
  description: "Browse the latest Mining Discovery magazine editions.",
};

function LatestEdition({ magazine }: { magazine: Magazine }) {
  const ctaLabel = magazine.buttonText || "Read Latest Edition";

  return (
    <article className="grid grid-cols-1 gap-8 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md lg:grid-cols-[300px_1fr]">
      <div className="relative min-h-80 overflow-hidden bg-gray-100 lg:min-h-full">
        {magazine.coverImage ? (
          <Image
            src={magazine.coverImage}
            alt={magazine.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 300px"
          />
        ) : (
          <div className="flex h-full min-h-80 items-center justify-center">
            <BookOpen className="size-20 text-gray-300" />
          </div>
        )}
      </div>

      <div className="flex flex-col justify-center p-8">
        <span className="bg-coral inline-block self-start rounded px-3 py-1 text-xs font-extrabold tracking-widest text-white uppercase">
          Latest Edition
        </span>

        <h2 className="text-navy mt-4 text-3xl leading-tight font-extrabold lg:text-4xl">
          {magazine.title}
        </h2>

        {magazine.publishDate && (
          <span className="mt-3 flex items-center gap-2 text-sm text-gray-400">
            <Calendar className="size-4" />
            {magazine.publishDate}
          </span>
        )}

        {magazine.description && (
          <p className="mt-4 line-clamp-4 text-base leading-relaxed text-gray-600">
            {magazine.description}
          </p>
        )}

        {magazine.features && (
          <p className="mt-3 line-clamp-2 text-sm text-gray-400 italic">{magazine.features}</p>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={`/magazine/${magazine.documentId}`}
            className="bg-navy hover:bg-coral inline-flex items-center gap-2 px-6 py-3 text-sm font-bold tracking-wider text-white uppercase transition-colors"
          >
            {ctaLabel}
            <ExternalLink className="size-4" />
          </Link>
          {magazine.pdfUrl && (
            <a
              href={magazine.pdfUrl}
              download
              className="border-navy text-navy hover:border-coral hover:text-coral inline-flex items-center gap-2 border px-6 py-3 text-sm font-bold tracking-wider uppercase transition-colors"
            >
              Download PDF
              <ExternalLink className="size-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default async function MagazinePage() {
  const magazines = await getMagazines(20);

  const [latest, ...rest] = magazines;

  return (
    <main className="bg-background min-h-screen">
      {/* ── Hero header ── */}
      <PageHero
        eyebrow="Mining Discovery"
        title="Magazine"
        description="In-depth analysis, exclusive interviews, and expert insight on the global mining industry — available in print and digital editions."
      />

      <section className="py-12">
        <Container>
          {magazines.length === 0 ? (
            <div className="py-24 text-center">
              <BookOpen className="mx-auto size-16 text-gray-300" />
              <p className="mt-4 text-sm text-gray-400">No magazine editions published yet.</p>
            </div>
          ) : (
            <>
              <SectionTitle title="Latest Edition" />
              <div className="mt-8">
                <LatestEdition magazine={latest} />
              </div>

              {rest.length > 0 && (
                <div className="mt-14">
                  <SectionTitle title="Previous Editions" />
                  <MagazineCarousel magazines={rest} />
                </div>
              )}
            </>
          )}
        </Container>
      </section>
    </main>
  );
}
