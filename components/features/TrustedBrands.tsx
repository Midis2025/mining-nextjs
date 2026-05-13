import Image from "next/image";
import { Marquee } from "@/components/ui/Marquee";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const brands = [
  { name: "Arras Minerals", src: "/trustedbrands/ARRAS Minerals LOGO.png" },
  { name: "Afrikor", src: "/trustedbrands/Afrikor LOGO.png" },
  { name: "Arizona Gold & Silver", src: "/trustedbrands/Arizona Gold & Silver LOGO.png" },
  { name: "Astra Exploration", src: "/trustedbrands/Astra Exploration LOGO.png" },
  { name: "Aurion Resources", src: "/trustedbrands/Aurion Resources LOGO.png" },
  { name: "Bluenergies", src: "/trustedbrands/BBluenergies LOGO.png" },
  { name: "Bactech", src: "/trustedbrands/Bactech LOGO.png" },
  { name: "Digipower X", src: "/trustedbrands/DIGIPOWER X LOGO.png" },
  { name: "Gold Hunter Resources", src: "/trustedbrands/Gold Hunter Resources LOGO.png" },
  { name: "Golkor", src: "/trustedbrands/Golkor LOGO.png" },
  { name: "Guanajuato", src: "/trustedbrands/Guanajuato LOGO.png" },
  { name: "Harfang", src: "/trustedbrands/Harfang LOGO.png" },
  { name: "He Capital", src: "/trustedbrands/He Capital LOGO.png" },
  { name: "Kodiak Copper", src: "/trustedbrands/Kodiak Copper LOGO.png" },
  { name: "Leviathan", src: "/trustedbrands/Leviathan LOGO.png" },
  { name: "Loyalist", src: "/trustedbrands/Loyalist LOGO.png" },
  { name: "Mining Investment Event", src: "/trustedbrands/Mining Investment Event LOGO.png" },
  { name: "Noble Plains", src: "/trustedbrands/Noble Plains LOGO.png" },
  { name: "Pan Global", src: "/trustedbrands/Pan Global LOGO.png" },
  { name: "Phenom Resources", src: "/trustedbrands/Phenom Resources LOGO.png" },
  { name: "Power Metallic", src: "/trustedbrands/Power Metallic LOGO.png" },
  { name: "SilverWolf", src: "/trustedbrands/SilverWolf LOGO.png" },
  { name: "Spacekor", src: "/trustedbrands/Spacekor LOGO.png" },
  { name: "US Gold", src: "/trustedbrands/US GOLD LOGO.png" },
  { name: "USDC", src: "/trustedbrands/USDC LOGO.png" },
  { name: "Vivio Power", src: "/trustedbrands/Vivio Power LOGO.png" },
  { name: "West Red Lake", src: "/trustedbrands/West Red Lake LOGO.png" },
];

const firstRow = brands.slice(0, Math.ceil(brands.length / 2));
const secondRow = brands.slice(Math.ceil(brands.length / 2));

function BrandCard({ name, src }: { name: string; src: string }) {
  return (
    <Image
      src={src}
      alt={name}
      width={120}
      height={48}
      className="h-16 w-auto object-contain mix-blend-multiply sm:h-20 lg:h-24"
      unoptimized
      loading="lazy"
    />
  );
}

export default function TrustedBrands() {
  return (
    <section className="w-full border-t border-gray-200 bg-white py-10">
      <Container>
        <SectionTitle title="Our Trusted Brands" />
      </Container>

      <div className="relative flex flex-col gap-3 overflow-hidden" style={{ contain: "layout paint" }}>
        <Marquee gap="1.5rem" className="[--duration:40s]">
          {firstRow.map((brand) => (
            <BrandCard key={brand.name} {...brand} />
          ))}
        </Marquee>

        <Marquee reverse gap="1.5rem" className="[--duration:35s]">
          {secondRow.map((brand) => (
            <BrandCard key={brand.name} {...brand} />
          ))}
        </Marquee>

        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-white to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-white to-transparent sm:w-24" />
      </div>
    </section>
  );
}
