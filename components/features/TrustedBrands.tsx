import { cn } from "@/lib/utils";
import { Marquee } from "@/components/ui/Marquee";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const brands = [
  { name: "Barrick Gold", ticker: "GOLD" },
  { name: "Newmont", ticker: "NEM" },
  { name: "Rio Tinto", ticker: "RIO" },
  { name: "BHP Group", ticker: "BHP" },
  { name: "Glencore", ticker: "GLEN" },
  { name: "Anglo American", ticker: "AAL" },
  { name: "Kinross Gold", ticker: "KGC" },
  { name: "First Majestic", ticker: "AG" },
  { name: "Pan American Silver", ticker: "PAAS" },
  { name: "Wheaton Precious", ticker: "WPM" },
  { name: "Agnico Eagle", ticker: "AEM" },
  { name: "Freeport-McMoRan", ticker: "FCX" },
];

const firstRow = brands.slice(0, brands.length / 2);
const secondRow = brands.slice(brands.length / 2);

function BrandCard({ name, ticker }: { name: string; ticker: string }) {
  return (
    <figure
      className={cn(
        "relative flex h-16 w-48 cursor-default select-none items-center justify-center gap-3 overflow-hidden rounded-xl border px-5 py-3",
        "border-gray-200 bg-white hover:border-brand-sand hover:bg-amber-50 transition-colors"
      )}
    >
      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-sand/20 text-xs font-extrabold text-brand-bronze">
        {ticker.slice(0, 2)}
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-bold text-navy line-clamp-1">{name}</span>
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{ticker}</span>
      </div>
    </figure>
  );
}

export default function TrustedBrands() {
  return (
    <section className="w-full border-t border-gray-200 bg-gray-50 py-14">
      <Container>
        <SectionTitle title="Our Trusted Brands" />
      </Container>

      <div className="relative flex flex-col gap-4 overflow-hidden">
        <Marquee pauseOnHover gap="1rem" className="[--duration:30s]">
          {firstRow.map((brand) => (
            <BrandCard key={brand.ticker} {...brand} />
          ))}
        </Marquee>

        <Marquee reverse pauseOnHover gap="1rem" className="[--duration:25s]">
          {secondRow.map((brand) => (
            <BrandCard key={brand.ticker} {...brand} />
          ))}
        </Marquee>

        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-gray-50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l from-gray-50 to-transparent" />
      </div>
    </section>
  );
}
