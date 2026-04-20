import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, BookOpen, ExternalLink } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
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
        <span className="inline-block rounded bg-coral px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-white self-start">
          Latest Edition
        </span>

        <h2 className="mt-4 text-3xl font-extrabold leading-tight text-navy lg:text-4xl">
          {magazine.title}
        </h2>

        {magazine.publishDate && (
          <span className="mt-3 flex items-center gap-2 text-sm text-gray-400">
            <Calendar className="size-4" />
            {magazine.publishDate}
          </span>
        )}

        {magazine.description && (
          <p className="mt-4 text-base leading-relaxed text-gray-600 line-clamp-4">
            {magazine.description}
          </p>
        )}

        {magazine.features && (
          <p className="mt-3 text-sm italic text-gray-400 line-clamp-2">
            {magazine.features}
          </p>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={`/magazine/${magazine.documentId}`}
            className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-coral"
          >
            {ctaLabel}
            <ExternalLink className="size-4" />
          </Link>
          {magazine.pdfUrl && (
            <a
              href={magazine.pdfUrl}
              download
              className="inline-flex items-center gap-2 border border-navy px-6 py-3 text-sm font-bold uppercase tracking-wider text-navy transition-colors hover:border-coral hover:text-coral"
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
    <main className="min-h-screen bg-background">

      {/* ── Hero header ── */}
      <section className="bg-navy py-16">
        <Container>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-sand">
            Mining Discovery
          </p>
          <h1 className="mt-3 text-4xl font-extrabold text-white md:text-5xl">
            Magazine
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70">
            In-depth analysis, exclusive interviews, and expert insight on the global mining
            industry — available in print and digital editions.
          </p>
        </Container>
      </section>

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
