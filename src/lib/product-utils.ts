import type { Product, ProductCategory } from "@/types/product";

export type Tier = "20" | "50" | "100" | "200" | "200+";
export type BudgetFilter = "all" | "saved" | Tier;
export type SortOption = "newest" | "price-asc" | "price-desc";

export const TIER_LABEL: Record<Tier, string> = {
  "20": "< 20rb",
  "50": "< 50rb",
  "100": "< 100rb",
  "200": "< 200rb",
  "200+": "> 200rb",
};

export const BUDGET_OPTIONS: { value: BudgetFilter; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "20", label: "< 20rb" },
  { value: "50", label: "< 50rb" },
  { value: "100", label: "< 100rb" },
  { value: "200", label: "< 200rb" },
  { value: "200+", label: "> 200rb" },
];

export const getTier = (price: number): Tier => {
  if (price < 20000) return "20";
  if (price < 50000) return "50";
  if (price < 100000) return "100";
  if (price < 200000) return "200";
  return "200+";
};

export const formatRupiah = (n: number): string =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

const PRESERVED_ACRONYMS = new Set([
  "PVC",
  "USB",
  "LED",
  "BPOM",
  "3D",
  "BY",
  "PRO",
  "MAX",
  "TV",
  "DRY",
  "FIT",
]);

/**
 * Normalizes shouty ALL-CAPS product names into readable Title Case
 * while keeping common acronyms and mixed-case brand names intact.
 */
export const formatProductTitle = (name: string): string => {
  const trimmed = name.trim();
  const letters = trimmed.replace(/[^a-zA-Z]/g, "");
  const upperCount = (letters.match(/[A-Z]/g) ?? []).length;
  const isMostlyUpper = letters.length > 0 && upperCount / letters.length > 0.7;

  if (!isMostlyUpper) return trimmed;

  return trimmed
    .split(/\s+/)
    .map((word) => {
      const clean = word.replace(/[^a-zA-Z0-9]/g, "");
      if (PRESERVED_ACRONYMS.has(clean.toUpperCase()) && clean.length <= 4) {
        return word.toUpperCase();
      }
      if (/^[a-zA-Z]/.test(word)) {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      }
      return word;
    })
    .join(" ");
};

export const getProductCategory = (product: Product): ProductCategory =>
  product.category ?? "Lainnya";

export const matchesSearch = (
  product: Product,
  displayNumber: number,
  rawQuery: string,
): boolean => {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const cleanNumberQuery = q.replace(/^#/, "");
  const paddedIndex = String(displayNumber).padStart(2, "0");
  const idStr = String(product.id);

  return (
    product.name.toLowerCase().includes(q) ||
    idStr === cleanNumberQuery ||
    idStr.includes(cleanNumberQuery) ||
    paddedIndex === cleanNumberQuery ||
    String(displayNumber) === cleanNumberQuery
  );
};
