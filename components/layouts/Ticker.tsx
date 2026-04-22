import { getMetalPrices } from "@/services/api/metal-prices";
import type { MetalPrice } from "@/services/api/metal-prices";

export default async function Ticker() {
  const metals = await getMetalPrices();
  const precious = metals.filter((m) => m.group === "precious");

  if (precious.length === 0) return null;

  const items = [...precious, ...precious];

  return (
    <div className="flex w-full items-stretch overflow-hidden border-b border-gray-200">
      {/* Pinned label — navy bg, golden text */}
      <div className="bg-navy flex shrink-0 items-center px-5 py-2.5">
        <span className="text-coral whitespace-nowrap text-[10px] font-extrabold uppercase tracking-widest">
          Metals
        </span>
      </div>

      {/* Scrolling strip */}
      <div className="relative flex-1 overflow-hidden bg-navy">
        {/* Left fade */}
        <div className="from-navy pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r to-transparent" />

        <div className="animate-news-ticker flex w-max items-center text-white">
          {items.map((metal, i) => (
            <MetalItem key={`${metal.symbol}-${i}`} metal={metal} />
          ))}
        </div>

        {/* Right fade */}
        <div className="from-navy pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l to-transparent" />
      </div>
    </div>
  );
}

function MetalItem({ metal }: { metal: MetalPrice }) {
  const changeColor =
    metal.direction === "up"
      ? "text-emerald-400"
      : metal.direction === "down"
        ? "text-red-400"
        : "text-white/50";

  return (
    <div className={`flex shrink-0 items-center gap-2 px-5 py-2.5 ${!metal.live ? "opacity-50" : ""}`}>
      <span className="text-white whitespace-nowrap text-xs font-extrabold">{metal.name}</span>
      <span className="text-white/80 whitespace-nowrap text-[10px]">{metal.price}</span>
      {metal.live && metal.changePercent && (
        <span className={`whitespace-nowrap text-[8px] font-bold ${changeColor}`}>
          {metal.changePercent}
        </span>
      )}
      <span className="text-white/20 pl-3 text-xs">|</span>
    </div>
  );
}
