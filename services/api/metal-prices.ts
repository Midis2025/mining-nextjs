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

interface MetalApiResponse {
  success: boolean;
  base: string;
  timestamp: number;
  rates: Record<string, number>;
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

const FREE_CURRENCIES = Object.entries(METAL_META)
  .filter(([, m]) => m.free)
  .map(([sym]) => sym)
  .join(",");

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

function yesterdayDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

function extractPrice(rates: Record<string, number>, symbol: string): number {
  const directKey = `USD${symbol}`;
  if (rates[directKey] && rates[directKey] > 0) return rates[directKey];
  if (rates[symbol] && rates[symbol] > 0) return 1 / rates[symbol];
  return 0;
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
  const apiKey = process.env.METAL_PRICE_API_KEY;
  if (!apiKey) return fallback();

  try {
    const yesterday = yesterdayDateString();

    const [todayRes, yestRes] = await Promise.all([
      fetch(
        `https://api.metalpriceapi.com/v1/latest?api_key=${apiKey}&base=USD&currencies=${FREE_CURRENCIES}`,
        { next: { revalidate: 43200 } } // 12 h → 60 req/month
      ),
      fetch(
        `https://api.metalpriceapi.com/v1/${yesterday}?api_key=${apiKey}&base=USD&currencies=${FREE_CURRENCIES}`,
        { next: { revalidate: 86400 } } // 24 h → 30 req/month
      ),
    ]);

    if (!todayRes.ok) return fallback();

    const todayData: MetalApiResponse = await todayRes.json();
    if (!todayData.success || !todayData.rates) return fallback();

    const yestRates: Record<string, number> = yestRes.ok
      ? (((await yestRes.json()) as MetalApiResponse).rates ?? {})
      : {};

    return Object.entries(METAL_META).map(([symbol, meta]) => {
      const price = extractPrice(todayData.rates, symbol);
      const prevPrice = extractPrice(yestRates, symbol);

      const diff = price > 0 && prevPrice > 0 ? price - prevPrice : null;
      const pct = diff !== null && prevPrice > 0 ? (diff / prevPrice) * 100 : null;

      return {
        name: meta.name,
        symbol,
        element: meta.element,
        atomicNumber: meta.atomicNumber,
        price: price > 0 ? formatPrice(price) : "—",
        unit: meta.unit,
        bgColor: meta.bgColor,
        textColor: meta.textColor,
        live: meta.free && price > 0,
        group: meta.group,
        change: diff !== null ? (diff >= 0 ? "+" : "") + formatPrice(diff) : null,
        changePercent: pct !== null ? (pct >= 0 ? "+" : "") + pct.toFixed(2) + "%" : null,
        direction: diff === null ? "neutral" : diff > 0 ? "up" : diff < 0 ? "down" : "neutral",
      };
    });
  } catch {
    return fallback();
  }
}
