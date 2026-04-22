import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import Container from "../ui/Container";
import { getMetalPrices } from "@/services/api/metal-prices";
import type { MetalPrice } from "@/services/api/metal-prices";

export default async function Ticker() {
  const metals = await getMetalPrices();
  const precious = metals.filter((m) => m.group === "precious");

  return (
    <section className="scrollbar-hide w-full overflow-x-auto border-b border-gray-200 bg-gray-50">
      <Container>
        <div className="flex min-w-max items-center gap-8 py-3">
          {precious.map((metal) => (
            <MetalItem key={metal.symbol} metal={metal} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ElementBadge({
  element,
  atomicNumber,
  bgColor,
  textColor,
  dimmed,
}: {
  element: string;
  atomicNumber: number;
  bgColor: string;
  textColor: string;
  dimmed: boolean;
}) {
  return (
    <svg
      width="55"
      height="55"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
      style={{ opacity: dimmed ? 0.45 : 1 }}
    >
      <rect width="36" height="36" rx="5" fill={bgColor} />
      <text
        x="18"
        y="12"
        textAnchor="middle"
        fill={textColor}
        fontSize="6.5"
        fontFamily="system-ui,sans-serif"
        opacity="0.75"
      >
        {atomicNumber}
      </text>
      <text
        x="18"
        y="25"
        textAnchor="middle"
        fill={textColor}
        fontSize="13"
        fontWeight="bold"
        fontFamily="system-ui,sans-serif"
      >
        {element}
      </text>
    </svg>
  );
}

function DirectionIcon({ direction }: { direction: MetalPrice["direction"] }) {
  if (direction === "up") return <TrendingUp className="size-3 text-emerald-500" />;
  if (direction === "down") return <TrendingDown className="size-3 text-red-500" />;
  return <Minus className="size-3 text-gray-400" />;
}

function MetalItem({ metal }: { metal: MetalPrice }) {
  const changeColor =
    metal.direction === "up"
      ? "text-emerald-600"
      : metal.direction === "down"
        ? "text-red-500"
        : "text-gray-400";

  return (
    <div className={`flex shrink-0 gap-2 ${!metal.live ? "opacity-60" : ""}`}>
      <ElementBadge
        element={metal.element}
        atomicNumber={metal.atomicNumber}
        bgColor={metal.bgColor}
        textColor={metal.textColor}
        dimmed={!metal.live}
      />
      <div className="flex flex-col gap-0.5">
        <span className="text-navy text-xs leading-tight font-bold">{metal.name}</span>
        <span className={`text-xs font-semibold ${metal.live ? "text-gray-800" : "text-gray-400"}`}>
          {metal.price}
        </span>
        {metal.live && (
          <div className="flex items-center gap-0.5">
            <DirectionIcon direction={metal.direction} />
            {metal.changePercent && (
              <span className={`text-[10px] font-bold ${changeColor}`}>{metal.changePercent}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
