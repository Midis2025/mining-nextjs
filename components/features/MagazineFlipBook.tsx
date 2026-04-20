"use client";

import React, { useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { ChevronLeft, ChevronRight, Loader2, BookOpen, Download } from "lucide-react";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const HTMLFlipBook = require("react-pageflip").default;
import type { Magazine } from "@/services/api/magazines";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

interface MagazineFlipBookProps {
  magazine: Magazine;
}

interface PageDimensions {
  w: number;
  h: number;
}

const PdfFlipPage = React.forwardRef<
  HTMLDivElement,
  { pageNumber: number; dims: PageDimensions }
>(({ pageNumber, dims }, ref) => (
  <div
    ref={ref}
    className="flex items-start justify-center overflow-hidden bg-white"
    style={{ width: dims.w, height: dims.h }}
  >
    <Page
      pageNumber={pageNumber}
      height={dims.h}
      renderTextLayer
      renderAnnotationLayer={false}
    />
  </div>
));
PdfFlipPage.displayName = "PdfFlipPage";

export default function MagazineFlipBook({ magazine }: MagazineFlipBookProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const bookRef = useRef<any>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [dims, setDims] = useState<PageDimensions>({ w: 480, h: 640 });

  const goNext = () => bookRef.current?.pageFlip()?.flipNext();
  const goPrev = () => bookRef.current?.pageFlip()?.flipPrev();

  if (!magazine.pdfUrl) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <BookOpen className="size-14 text-gray-300" />
        <p className="text-sm text-gray-400">No PDF available for this edition.</p>
        {magazine.buttonLink && (
          <a
            href={magazine.buttonLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-coral hover:underline"
          >
            {magazine.buttonText || "Read Online"}
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {loading && !error && (
        <div className="flex items-center gap-2 text-gray-400">
          <Loader2 className="size-5 animate-spin" />
          <span className="text-sm">Loading magazine PDF…</span>
        </div>
      )}

      {error && (
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <BookOpen className="size-12 text-gray-300" />
          <p className="text-sm text-gray-500">Unable to load the PDF.</p>
          <a
            href={magazine.pdfUrl}
            download
            className="inline-flex items-center gap-2 border border-navy px-4 py-2 text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:border-coral hover:text-coral"
          >
            Download PDF instead
            <Download className="size-3" />
          </a>
        </div>
      )}

      <Document
        file={magazine.pdfUrl}
        onLoadSuccess={async (pdf) => {
          setNumPages(pdf.numPages);
          try {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const firstPage = await (pdf as any).getPage(1);
            const vp = firstPage.getViewport({ scale: 1 });
            const ratio = vp.height / vp.width;
            if (typeof window !== "undefined") {
              // Reserve space: header ~80px + title ~100px + controls ~80px + padding ~60px
              const maxH = Math.floor(window.innerHeight - 320);
              const maxW = Math.floor(window.innerWidth * 0.45);
              // Fit within both width and height constraints
              const byHeight = Math.floor(maxH / ratio);
              const w = Math.min(maxW, byHeight);
              setDims({ w, h: Math.floor(w * ratio) });
            }
          } catch {
            /* keep defaults */
          }
          setLoading(false);
        }}
        onLoadError={() => { setLoading(false); setError(true); }}
        loading={null}
      >
        {!loading && !error && numPages > 0 && (
          <div style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.35))" }}>
            <HTMLFlipBook
              ref={bookRef}
              width={dims.w}
              height={dims.h}
              size="fixed"
              showCover
              mobileScrollSupport={false}
              drawShadow
              flippingTime={650}
              startZIndex={0}
              onFlip={(e: { data: number }) => setCurrentPage(e.data)}
            >
              {Array.from({ length: numPages }, (_, i) => (
                <PdfFlipPage key={i} pageNumber={i + 1} dims={dims} />
              ))}
            </HTMLFlipBook>
          </div>
        )}
      </Document>

      {!loading && !error && numPages > 0 && (
        <>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentPage === 0}
              className="flex size-11 items-center justify-center rounded-full border-2 border-gray-200 transition-colors hover:border-coral hover:bg-coral hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Previous page"
            >
              <ChevronLeft className="size-5" />
            </button>

            <span className="text-sm font-medium text-gray-500">
              Page {currentPage + 1} of {numPages}
            </span>

            <button
              type="button"
              onClick={goNext}
              disabled={currentPage >= numPages - 1}
              className="flex size-11 items-center justify-center rounded-full border-2 border-gray-200 transition-colors hover:border-coral hover:bg-coral hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Next page"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-xs text-gray-400">Click the page edge or use arrows to flip</p>
            <a
              href={magazine.pdfUrl}
              download
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-coral"
            >
              <Download className="size-3" />
              Download
            </a>
          </div>
        </>
      )}
    </div>
  );
}
