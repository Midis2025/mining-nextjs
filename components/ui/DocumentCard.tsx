"use client";

import Image from "next/image";
import { Download, Eye, FileText, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export interface DocumentCardProps {
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  headshot?: string; // specific to CEO
  pdfUrl?: string | null;
  badge?: string;
  isNewsletter?: boolean;
  href: string;
}

export default function DocumentCard({
  title,
  subtitle,
  description,
  image,
  headshot,
  pdfUrl,
  badge,
  isNewsletter,
  href,
}: DocumentCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleCardClick = (e: React.MouseEvent) => {
    // If user clicked inside an a tag directly (like the download button), don't trigger.
    if ((e.target as HTMLElement).closest("a")) return;

    if (isNewsletter) {
      router.push(href);
    } else {
      setIsOpen(true);
    }
  };

  return (
    <>
      <article
        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-lg"
        onClick={handleCardClick}
      >
        <div className="relative aspect-3/4 w-full shrink-0 overflow-hidden bg-gray-100">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          ) : headshot ? (
            <Image
              src={headshot}
              alt={title}
              fill
              className="object-cover object-top"
              sizes="(max-width: 640px) 100vw, 25vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <FileText className="size-16 text-gray-300" />
            </div>
          )}

          {headshot && image && (
            <div className="absolute right-3 bottom-3 size-14 overflow-hidden rounded-full border-2 border-white shadow-md">
              <Image
                src={headshot}
                alt={`${title} headshot`}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
          )}

          {badge && (
            <span className="bg-coral absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold text-white shadow-sm">
              {badge}
            </span>
          )}
        </div>

        <div className="bg-navy shrink-0 px-4 py-3">
          <p className="line-clamp-1 text-sm font-extrabold text-white">{title}</p>
          {subtitle && (
            <p className="text-coral mt-0.5 line-clamp-1 text-xs leading-snug font-semibold">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4">
          {description && (
            <p className="line-clamp-3 text-xs leading-relaxed text-gray-500">{description}</p>
          )}

          <div className="mt-auto flex items-center justify-between pt-4">
            <span className="text-navy hover:text-coral inline-flex items-center gap-1.5 text-xs font-bold transition-colors">
              <Eye className="size-4" /> View Details
            </span>

            {pdfUrl && (
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                download
                className="text-navy hover:text-coral inline-flex items-center gap-1.5 text-xs font-bold transition-colors"
              >
                <Download className="size-4" /> Download
              </a>
            )}
          </div>
        </div>
      </article>

      {/* Modal for CEO/Company profiles to display description + direct PDF link */}
      {!isNewsletter && isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="hover:text-navy absolute top-4 right-4 z-10 rounded-full bg-gray-100 p-2 text-gray-500 transition-colors hover:bg-gray-200"
              onClick={() => setIsOpen(false)}
            >
              <X className="size-5" />
            </button>

            <div className="flex flex-col md:flex-row">
              <div className="relative h-64 shrink-0 bg-gray-100 md:h-auto md:w-2/5">
                {image || headshot ? (
                  <Image
                    src={(image || headshot)!}
                    alt={title}
                    fill
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <FileText className="size-16 text-gray-300" />
                  </div>
                )}
                {badge && (
                  <span className="bg-coral absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-bold text-white shadow-sm">
                    {badge}
                  </span>
                )}
              </div>

              <div className="flex-1 p-6 md:p-8">
                <h2 className="text-navy text-2xl font-extrabold">{title}</h2>
                {subtitle && <p className="text-coral mt-1 text-sm font-semibold">{subtitle}</p>}

                {description && (
                  <div className="prose prose-sm prose-p:leading-relaxed mt-6 max-w-none text-gray-600">
                    {description.split("\n").map((paragraph, i) => (
                      <p key={i} className="mb-4 last:mb-0">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}

                {pdfUrl && (
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href={href}
                      className="bg-navy inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
                    >
                      <Eye className="size-4" /> Open PDF Reader
                    </Link>
                    <a
                      href={pdfUrl}
                      download
                      className="text-navy inline-flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-bold transition-colors hover:bg-gray-50"
                    >
                      <Download className="size-4" /> Download
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
