"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Advertisement } from "@/services/api/advertisements";
import { cn } from "@/lib/utils";

interface AnimatedAdBannerProps {
  ads: Advertisement[];
  className?: string;
}

export default function AnimatedAdBanner({ ads, className = "" }: AnimatedAdBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (ads.length <= 1) return;

    const interval = setInterval(() => {
      setIsExiting(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % ads.length);
        setIsExiting(false);
      }, 450);
    }, 3000);

    return () => clearInterval(interval);
  }, [ads.length]);

  if (ads.length === 0) return null;

  const visibleCount = Math.min(ads.length, 3);

  return (
    <div
      className={`relative w-full ${className}`}
      style={{ paddingBottom: `${(visibleCount - 1) * 10}px` }}
    >
      <div className="relative h-full">
        {ads.map((ad, index) => {
          const offset = (index - currentIndex + ads.length) % ads.length;

          if (offset >= 3) return null;

          const isTop = offset === 0;
          const isMid = offset === 1;

          const translateX = isTop ? "0px" : isMid ? "8px" : "16px";
          const translateY = isTop ? "0px" : isMid ? "8px" : "16px";
          const scale = isTop ? 1 : isMid ? 0.97 : 0.94;
          const opacity = isTop ? (isExiting ? 0 : 1) : isMid ? 0.75 : 0.5;
          const zIndex = isTop ? 30 : isMid ? 20 : 10;

          return (
            <div
              key={ad.id}
              className={cn("absolute inset-0 overflow-hidden rounded-lg shadow-md", {
                "pointer-events-none": !isTop
              })}
              style={{
                zIndex,
                transform: `translateX(${translateX}) translateY(${translateY}) scale(${scale})`,
                opacity,
                transition: isTop
                  ? "transform 450ms cubic-bezier(0.4,0,0.2,1), opacity 450ms ease"
                  : "transform 450ms cubic-bezier(0.4,0,0.2,1), opacity 450ms ease",
                transformOrigin: "left center",
              }}
            >
              <a
                href={ad.link !== "#" ? ad.link : undefined}
                target={ad.link !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="relative block h-full w-full"
                aria-label={ad.altText}
                tabIndex={isTop ? 0 : -1}
                aria-hidden={!isTop}
              >
                <Image
                  src={ad.image}
                  alt={ad.altText}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 48rem"
                  priority={isTop}
                />
              </a>
            </div>
          );
        })}
      </div>

      {ads.length > 1 && (
        <div className="absolute right-3 bottom-2 z-40 flex max-w-[80%] flex-wrap justify-end gap-1.5">
          {ads.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to ad ${i + 1}`}
              onClick={() => {
                setIsExiting(true);
                setTimeout(() => {
                  setCurrentIndex(i);
                  setIsExiting(false);
                }, 450);
              }}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center"
            >
              <span
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === currentIndex ? "1.5rem" : "0.375rem",
                  backgroundColor:
                    i === currentIndex ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.45)",
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
