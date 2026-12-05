import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUp,
  CheckCircle2,
  Heart,
  PackageSearch,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";
import {
  BUDGET_OPTIONS,
  getProductCategory,
  getTier,
  matchesSearch,
  type BudgetFilter,
  type SortOption,
} from "@/lib/product-utils";
import { cn } from "@/lib/utils";
import type { ProductCategory } from "@/types/product";

/* ============================================================
   PROFIL
   ============================================================ */
const PROFILE = {
  name: "checkoutdulu",
  username: "@checkoutaja_dulu",
  bio: "Racun Shopee worth it per budget 🛒 | Rekomendasi di bawah 20rb, 50rb, & 200rb",
  avatar: "/logo_checkoutdulu.png",
  threadsUrl: "https://www.threads.com/@checkoutdulu__",
};

const WISHLIST_STORAGE_KEY = "checkoutdulu:wishlist:v1";

const SORT_LABELS: Record<SortOption, string> = {
  newest: "Terbaru",
  "price-asc": "Termurah",
  "price-desc": "Termahal",
};

function readWishlist(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is number => typeof item === "number")
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [query, setQuery] = useState("");
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | ProductCategory>(
    "all",
  );
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [savedIds, setSavedIds] = useState<number[]>(() => readWishlist());
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(savedIds),
      );
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [savedIds]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 360);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const categories = useMemo(() => {
    const unique = new Set<ProductCategory>();
    for (const product of PRODUCTS) {
      unique.add(getProductCategory(product));
    }
    return Array.from(unique);
  }, []);

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);

  const toggleSave = useCallback(
    (id: number) => {
      setSavedIds((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
        showToast(
          exists ? "Dihapus dari daftar tersimpan" : "Disimpan ke wishlist",
        );
        return next;
      });
    },
    [showToast],
  );

  const copyProductLink = useCallback(
    async (url: string, name: string) => {
      try {
        await navigator.clipboard.writeText(url);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`Link "${name.slice(0, 28)}${name.length > 28 ? "…" : ""}" tersalin!`);
    },
    [showToast],
  );

  const filtered = useMemo(() => {
    const result = PRODUCTS.filter((product, index) => {
      const matchQuery = matchesSearch(product, index + 1, query);
      const matchBudget =
        budgetFilter === "all"
          ? true
          : budgetFilter === "saved"
            ? savedSet.has(product.id)
            : getTier(product.price) === budgetFilter;
      const matchCategory =
        categoryFilter === "all" ||
        getProductCategory(product) === categoryFilter;

      return matchQuery && matchBudget && matchCategory;
    });

    if (sortBy === "price-asc") {
      return [...result].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...result].sort((a, b) => b.price - a.price);
    }
    return [...result].sort((a, b) => b.id - a.id);
  }, [query, budgetFilter, categoryFilter, sortBy, savedSet]);

  const hasActiveFilter =
    query.trim() !== "" || budgetFilter !== "all" || categoryFilter !== "all";

  const resetFilters = () => {
    setQuery("");
    setBudgetFilter("all");
    setCategoryFilter("all");
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 via-orange-50/40 to-background">
      <div className="mx-auto w-full max-w-md px-4 pb-20 pt-8 md:max-w-2xl">
        {/* Header Profil */}
        <header className="flex flex-col items-center text-center">
          <Avatar className="h-20 w-20 border-4 border-white shadow-md sm:h-24 sm:w-24">
            <AvatarImage src={PROFILE.avatar} alt={PROFILE.name} />
            <AvatarFallback className="bg-orange-100 text-xl font-bold text-orange-700">
              CD
            </AvatarFallback>
          </Avatar>

          <h1 className="mt-3 text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {PROFILE.name}
          </h1>

          <a
            href={PROFILE.threadsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 inline-flex min-h-[36px] items-center"
          >
            <Badge
              variant="secondary"
              className="cursor-pointer rounded-full bg-white/90 px-3 py-1 text-xs font-medium shadow-xs ring-1 ring-orange-100 hover:bg-white"
            >
              {PROFILE.username}
            </Badge>
          </a>

          <a
            href="https://yapp.ink/adisalafudin"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 max-w-xs text-xs leading-relaxed text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
          >
            <p>{PROFILE.bio}</p>
          </a>
        </header>

        {/* Sticky Search & Filter Bar */}
        <section
          aria-label="Pencarian dan filter produk"
          className="sticky top-0 z-30 -mx-4 mt-5 space-y-2.5 border-b border-orange-100/80 bg-orange-50/90 px-4 py-3 backdrop-blur-md"
        >
          {/* Search Input */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama atau #nomor produk (misal: #102)..."
              className="h-11 rounded-full border-orange-200/80 bg-white pl-10 pr-10 text-sm shadow-xs focus-visible:ring-orange-400"
              aria-label="Cari produk"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Hapus pencarian"
                className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Budget Pills + Wishlist */}
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {BUDGET_OPTIONS.map((option) => {
              const active = budgetFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setBudgetFilter(option.value)}
                  className={cn(
                    "inline-flex min-h-[38px] shrink-0 items-center rounded-full px-3.5 text-xs font-semibold transition-all active:scale-95",
                    active
                      ? "bg-orange-500 text-white shadow-xs"
                      : "bg-white text-neutral-700 ring-1 ring-orange-200/70 hover:bg-orange-100/60",
                  )}
                >
                  {option.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() =>
                setBudgetFilter((prev) => (prev === "saved" ? "all" : "saved"))
              }
              className={cn(
                "inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-full px-3.5 text-xs font-semibold transition-all active:scale-95",
                budgetFilter === "saved"
                  ? "bg-rose-500 text-white shadow-xs"
                  : "bg-white text-neutral-700 ring-1 ring-orange-200/70 hover:bg-rose-50",
              )}
            >
              <Heart
                className={cn(
                  "h-3.5 w-3.5",
                  budgetFilter === "saved" && "fill-current",
                )}
              />
              <span>Tersimpan</span>
              {savedIds.length > 0 && (
                <span
                  className={cn(
                    "ml-0.5 rounded-full px-1.5 py-0.2 text-[10px]",
                    budgetFilter === "saved"
                      ? "bg-white/25 text-white"
                      : "bg-rose-100 text-rose-600",
                  )}
                >
                  {savedIds.length}
                </span>
              )}
            </button>
          </div>

          {/* Category Pills */}
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setCategoryFilter("all")}
              className={cn(
                "inline-flex min-h-[32px] shrink-0 items-center rounded-lg px-2.5 text-[11px] font-medium transition-colors",
                categoryFilter === "all"
                  ? "bg-neutral-900 text-white"
                  : "bg-white/80 text-neutral-600 ring-1 ring-neutral-200 hover:bg-white",
              )}
            >
              Semua Kategori
            </button>
            {categories.map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={cn(
                    "inline-flex min-h-[32px] shrink-0 items-center rounded-lg px-2.5 text-[11px] font-medium transition-colors",
                    active
                      ? "bg-neutral-900 text-white"
                      : "bg-white/80 text-neutral-600 ring-1 ring-neutral-200 hover:bg-white",
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>

        {/* Results Count & Sort Bar */}
        <div className="mt-4 flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            Menampilkan{" "}
            <span className="font-semibold text-foreground">
              {filtered.length}
            </span>{" "}
            dari {PRODUCTS.length} produk
          </p>

          <label className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-2xs ring-1 ring-orange-200/70">
            <SlidersHorizontal className="h-3.5 w-3.5 text-orange-500" />
            <span className="sr-only">Urutkan produk</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Urutkan produk"
              className="cursor-pointer bg-transparent text-xs font-medium text-neutral-800 focus:outline-none"
            >
              {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => (
                <option key={option} value={option}>
                  {SORT_LABELS[option]}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Daftar Produk */}
        {filtered.length > 0 ? (
          <section className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isSaved={savedSet.has(product.id)}
                onToggleSave={toggleSave}
                onCopyLink={copyProductLink}
              />
            ))}
          </section>
        ) : (
          <div className="mt-12 flex flex-col items-center rounded-2xl bg-white/80 px-6 py-12 text-center ring-1 ring-orange-100">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600">
              <PackageSearch className="h-6 w-6" />
            </div>
            <p className="mt-3 text-sm font-semibold text-neutral-800">
              {budgetFilter === "saved" && savedIds.length === 0
                ? "Belum ada produk tersimpan"
                : "Produk tidak ditemukan"}
            </p>
            <p className="mt-1 max-w-xs text-xs text-muted-foreground">
              {budgetFilter === "saved" && savedIds.length === 0
                ? "Ketuk ikon hati pada produk favoritmu untuk menyimpannya di sini."
                : "Coba ubah kata kunci pencarian, kategori, atau filter budget lainnya."}
            </p>
            {hasActiveFilter && (
              <Button
                type="button"
                onClick={resetFilters}
                className="mt-4 min-h-[44px] rounded-full bg-orange-500 px-5 text-xs font-semibold text-white hover:bg-orange-600"
              >
                <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                Reset semua filter
              </Button>
            )}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 space-y-1 text-center text-xs text-muted-foreground">
          <p>Link mengandung afiliasi, harga tidak berubah untukmu</p>
          <p>
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </footer>
      </div>

      {/* Floating Back to Top */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Kembali ke atas"
          className="fixed bottom-5 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-neutral-900/90 text-white shadow-lg backdrop-blur-sm transition hover:bg-neutral-900 active:scale-95"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-neutral-900 px-4 py-2.5 text-xs font-medium text-white shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span className="whitespace-nowrap">{toastMessage}</span>
        </div>
      )}
    </main>
  );
}
