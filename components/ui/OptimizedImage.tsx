import Image from "next/image";

const FIGMA_ASSET_PREFIX = "https://www.figma.com/api/mcp/asset/";

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  unoptimized?: boolean;
  loading?: "eager" | "lazy";
}

export default function OptimizedImage({
  src,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
  unoptimized,
  loading,
}: OptimizedImageProps) {
  const shouldSkipOptimization = unoptimized ?? src.startsWith(FIGMA_ASSET_PREFIX);
  // When priority is set, default loading to "eager" per Next.js LCP guidance
  const loadingProp = loading ?? (priority ? "eager" : undefined);

  return (
    <Image
      fill
      src={src}
      alt={alt}
      sizes={sizes}
      priority={priority}
      loading={loadingProp}
      unoptimized={shouldSkipOptimization}
      className={className}
    />
  );
}
