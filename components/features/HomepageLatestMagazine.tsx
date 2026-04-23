import Link from "next/link";
import Image from "next/image";
import { BookOpen, Calendar, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { getMagazines } from "@/services/api/magazines";

export default async function HomepageLatestMagazine() {
  const magazines = await getMagazines(4);
  if (magazines.length === 0) return null;

  const [latest, ...rest] = magazines;

  return (
    <section className="w-full py-14">
      <Container>
        <SectionTitle title="Latest Magazine Editions" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Featured latest edition */}
          <Link
            href={`/magazine/${latest.documentId}`}
            className="group col-span-1 flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md lg:col-span-1"
          >
            <div className="relative aspect-3/4 w-full overflow-hidden bg-gray-100">
              {latest.coverImage ? (
                <Image
                  src={latest.coverImage}
                  alt={latest.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <BookOpen className="size-16 text-gray-300" />
                </div>
              )}
              <div className="from-navy/70 absolute inset-0 bg-linear-to-t to-transparent" />
              <div className="absolute right-4 bottom-4 left-4">
                <span className="bg-coral inline-block rounded px-2 py-0.5 text-xs font-bold tracking-wider text-white uppercase">
                  Latest Edition
                </span>
                <h3 className="mt-2 text-lg leading-tight font-extrabold text-white">
                  {latest.title}
                </h3>
                {latest.publishDate && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-white/70">
                    <Calendar className="size-3.5" />
                    {latest.publishDate}
                  </p>
                )}
              </div>
            </div>
          </Link>

          {/* List of remaining editions */}
          <div className="col-span-1 flex flex-col justify-between gap-4 lg:col-span-2">
            {rest.map((mag) => (
              <Link
                key={mag.documentId}
                href={`/magazine/${mag.documentId}`}
                className="group flex items-start gap-4 border-b border-gray-100 pb-4 last:border-b-0 last:pb-0"
              >
                <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded bg-gray-100">
                  {mag.coverImage ? (
                    <Image
                      src={mag.coverImage}
                      alt={mag.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="80px"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <BookOpen className="size-8 text-gray-300" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-bold tracking-wider text-gray-600 uppercase">
                    Magazine
                  </span>
                  <h3 className="text-navy group-hover:text-coral mt-1 line-clamp-2 text-sm leading-snug font-bold transition-colors">
                    {mag.title}
                  </h3>
                  {mag.publishDate && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-gray-600">
                      <Calendar className="size-3.5" />
                      {mag.publishDate}
                    </p>
                  )}
                </div>
              </Link>
            ))}

            <Link
              href="/magazine"
              className="text-coral mt-2 inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
            >
              View all editions <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
