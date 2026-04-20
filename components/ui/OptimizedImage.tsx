import Image from "next/image";

const FIGMA_ASSET_PREFIX = "https://www.figma.com/api/mcp/asset/";

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  unoptimized?: boolean;
}

export default function OptimizedImage({
  src,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
  unoptimized,
}: OptimizedImageProps) {
  const shouldSkipOptimization = unoptimized ?? src.startsWith(FIGMA_ASSET_PREFIX);

  return (
    <Image
      fill
      src={src}
      alt={alt}
      sizes={sizes}
      priority={priority}
      unoptimized={shouldSkipOptimization}
      className={className}
    />
  );
}
