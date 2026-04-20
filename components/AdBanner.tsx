import Link from "next/link";
import Button from "./ui/Button";
import OptimizedImage from "./ui/OptimizedImage";

interface AdBannerProps {
  title: string;
  buttonText: string;
  buttonLink?: string;
  image: string;
}

export default function AdBanner({ 
  title = "Modern Technology Fest Here", 
  buttonText = "See Details",
  buttonLink = "#",
  image = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600"
}: AdBannerProps) {
  const titleWords = title.split(" ");
  const firstLine = titleWords.slice(0, 2).join(" ");
  const secondLine = titleWords.slice(2).join(" ");

  return (
    <div className="w-full max-w-6xl mx-auto h-32 rounded-lg overflow-hidden relative">
      <OptimizedImage
        src={image}
        alt={title}
        className="object-cover"
        sizes="(max-width: 1280px) 100vw, 72rem"
      />
      
      <div className="absolute inset-0 bg-gradient-to-r from-amber-50 via-amber-50/80 to-transparent" />
      
      <div className="relative h-full flex items-center px-6 sm:px-8">
        <div className="flex items-center gap-6 sm:gap-8">
          <h3 className="text-navy text-xl sm:text-2xl font-bold leading-tight">
            {firstLine}
            {secondLine ? <br /> : null}
            {secondLine}
          </h3>
          
          <Link href={buttonLink}>
            <Button variant="primary" size="md" rounded="full">
              {buttonText}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
