export interface MetalPrice {
  name: string;
  symbol: string;
  element: string;
  atomicNumber: number;
  price: string;
  unit: string;
  bgColor: string;
  textColor: string;
  live: boolean;
  group: "precious" | "industrial" | "rare";
  change: string | null;
  changePercent: string | null;
  direction: "up" | "down" | "neutral";
}

interface RapidApiEntry {
  current?: number;
  prev?: number;
  open?: number;
  high?: number;
  low?: number;
}

interface RapidApiResponse {
  success?: boolean;
  rates?: Record<string, RapidApiEntry>;
}

interface MetalMeta {
  name: string;
  unit: string;
  element: string;
  atomicNumber: number;
  bgColor: string;
  textColor: string;
  free: boolean;
  group: "precious" | "industrial" | "rare";
}

const METAL_META: Record<string, MetalMeta> = {
  /* ── Precious ── */
  XAU: {
    name: "Gold",
    unit: "/ oz",
    element: "Au",
    atomicNumber: 79,
    bgColor: "#D97706",
    textColor: "#FEF3C7",
    free: true,
    group: "precious",
  },
  XAG: {
    name: "Silver",
    unit: "/ oz",
    element: "Ag",
    atomicNumber: 47,
    bgColor: "#6B7280",
    textColor: "#F9FAFB",
    free: true,
    group: "precious",
  },
  XPT: {
    name: "Platinum",
    unit: "/ oz",
    element: "Pt",
    atomicNumber: 78,
    bgColor: "#334155",
    textColor: "#E2E8F0",
    free: true,
    group: "precious",
  },
  XPD: {
    name: "Palladium",
    unit: "/ oz",
    element: "Pd",
    atomicNumber: 46,
    bgColor: "#1E40AF",
    textColor: "#DBEAFE",
    free: true,
    group: "precious",
  },
  /* ── Industrial ── */
  XCU: {
    name: "Copper",
    unit: "/ lb",
    element: "Cu",
    atomicNumber: 29,
    bgColor: "#B45309",
    textColor: "#FEF3C7",
    free: false,
    group: "industrial",
  },
  XAL: {
    name: "Aluminum",
    unit: "/ lb",
    element: "Al",
    atomicNumber: 13,
    bgColor: "#9CA3AF",
    textColor: "#1F2937",
    free: false,
    group: "industrial",
  },
  XNI: {
    name: "Nickel",
    unit: "/ lb",
    element: "Ni",
    atomicNumber: 28,
    bgColor: "#4B5563",
    textColor: "#F9FAFB",
    free: false,
    group: "industrial",
  },
  XZN: {
    name: "Zinc",
    unit: "/ lb",
    element: "Zn",
    atomicNumber: 30,
    bgColor: "#4B5563",
    textColor: "#D1D5DB",
    free: false,
    group: "industrial",
  },
  XPB: {
    name: "Lead",
    unit: "/ lb",
    element: "Pb",
    atomicNumber: 82,
    bgColor: "#374151",
    textColor: "#D1D5DB",
    free: false,
    group: "industrial",
  },
  XSN: {
    name: "Tin",
    unit: "/ lb",
    element: "Sn",
    atomicNumber: 50,
    bgColor: "#6B7280",
    textColor: "#F3F4F6",
    free: false,
    group: "industrial",
  },
  /* ── Rare / Specialty ── */
  XRH: {
    name: "Rhodium",
    unit: "/ oz",
    element: "Rh",
    atomicNumber: 45,
    bgColor: "#1D4ED8",
    textColor: "#DBEAFE",
    free: false,
    group: "rare",
  },
  XIR: {
    name: "Iridium",
    unit: "/ oz",
    element: "Ir",
    atomicNumber: 77,
    bgColor: "#312E81",
    textColor: "#E0E7FF",
    free: false,
    group: "rare",
  },
  XRU: {
    name: "Ruthenium",
    unit: "/ oz",
    element: "Ru",
    atomicNumber: 44,
    bgColor: "#065F46",
    textColor: "#D1FAE5",
    free: false,
    group: "rare",
  },
  XOS: {
    name: "Osmium",
    unit: "/ oz",
    element: "Os",
    atomicNumber: 76,
    bgColor: "#1F2937",
    textColor: "#F3F4F6",
    free: false,
    group: "rare",
  },
};

// Maps RapidAPI symbol names → our METAL_META keys
const SYMBOL_MAP: Record<string, string> = {
  XAU: "XAU",
  XAG: "XAG",
  XPD: "XPD",
  XPT: "XPT",
  XCU: "XCU",
  NI: "XNI",
  ZNC: "XZN",
  ALU: "XAL",
};

const RAPIDAPI_SYMBOLS = Object.keys(SYMBOL_MAP).join(",");

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

function fallback(): MetalPrice[] {
  return Object.entries(METAL_META).map(([symbol, meta]) => ({
    name: meta.name,
    symbol,
    element: meta.element,
    atomicNumber: meta.atomicNumber,
    price: "—",
    unit: meta.unit,
    bgColor: meta.bgColor,
    textColor: meta.textColor,
    live: false,
    group: meta.group,
    change: null,
    changePercent: null,
    direction: "neutral" as const,
  }));
}

export async function getMetalPrices(): Promise<MetalPrice[]> {
  const apiKey = process.env.RAPIDAPI_METALS_KEY;
  if (!apiKey) return fallback();

  try {
    const res = await fetch(
      `https://metals-apised.p.rapidapi.com/v1/market-data?symbols=${RAPIDAPI_SYMBOLS}&base=USD`,
      {
        headers: {
          "Content-Type": "application/json",
          "x-rapidapi-host": "metals-apised.p.rapidapi.com",
          "x-rapidapi-key": apiKey,
        },
        // 4-hour cache → 6 calls/day × 30 days = 180 calls/month (within 200 limit)
        next: { revalidate: 14400 },
      }
    );

    if (!res.ok) return fallback();

    const json: RapidApiResponse = await res.json();
    if (!json.success || !json.rates) return fallback();

    const entries = json.rates;

    return Object.entries(SYMBOL_MAP).map(([apiSymbol, metaKey]) => {
      const meta = METAL_META[metaKey];
      if (!meta) return null;

      const entry = entries[apiSymbol];
      const price = entry?.current ?? 0;
      const prev = entry?.prev ?? 0;

      const rawChange = price > 0 && prev > 0 ? price - prev : null;
      const pct = rawChange !== null && prev > 0 ? (rawChange / prev) * 100 : null;

      return {
        name: meta.name,
        symbol: metaKey,
        element: meta.element,
        atomicNumber: meta.atomicNumber,
        price: price > 0 ? formatPrice(price) : "—",
        unit: meta.unit,
        bgColor: meta.bgColor,
        textColor: meta.textColor,
        live: price > 0,
        group: meta.group,
        change:
          rawChange !== null
            ? (rawChange >= 0 ? "+" : "") + formatPrice(rawChange)
            : null,
        changePercent:
          pct !== null ? (pct >= 0 ? "+" : "") + pct.toFixed(2) + "%" : null,
        direction:
          rawChange === null
            ? "neutral"
            : rawChange > 0
              ? "up"
              : rawChange < 0
                ? "down"
                : "neutral",
      } satisfies MetalPrice;
    }).filter((m): m is MetalPrice => m !== null);
  } catch {
    return fallback();
  }
}
