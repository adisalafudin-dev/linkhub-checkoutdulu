import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Heart,
  PackageSearch,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  bio: "Racun Shopee worth it per budget · Rekomendasi di bawah 20rb, 50rb, & 200rb",
  avatar: "/logo_checkoutdulu.png",
  threadsUrl: "https://www.threads.com/@checkoutdulu__",
  bioUrl: "https://yapp.ink/adisalafudin",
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
      showToast(
        `Link "${name.slice(0, 28)}${name.length > 28 ? "…" : ""}" tersalin!`,
      );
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
    <div className="min-h-screen bg-background text-ink">
      {/* Header Profil */}
      <header className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 pb-5 pt-7 text-center sm:px-6 sm:pt-9">
        <Avatar className="h-20 w-20 border-2 border-border-warm bg-surface shadow-[0_6px_18px_-10px_rgba(28,25,23,0.22)] sm:h-24 sm:w-24">
          <AvatarImage src={PROFILE.avatar} alt={PROFILE.name} />
          <AvatarFallback className="bg-brand-soft text-xl font-bold text-brand-soft-foreground">
            CD
          </AvatarFallback>
        </Avatar>

        <h1 className="mt-3.5 text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[1.75rem]">
          {PROFILE.name}
        </h1>

        <a
          href={PROFILE.threadsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1.5 inline-flex min-h-[36px] items-center gap-1 rounded-full border border-border-warm bg-surface px-3.5 py-1 text-xs font-medium text-ink transition-colors hover:border-brand/40 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          <span>{PROFILE.username}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
        </a>

        <a
          href={PROFILE.bioUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 max-w-md rounded-lg px-2 py-0.5 text-xs leading-relaxed text-ink-muted underline decoration-border-warm underline-offset-4 transition-colors hover:text-ink hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:text-sm"
        >
          {PROFILE.bio}
        </a>
      </header>

      {/* Full-bleed Sticky Search & Filter Bar */}
      <section
        aria-label="Pencarian dan filter produk"
        className="sticky top-0 z-30 w-full border-y border-border-warm bg-background/95 backdrop-blur-md"
      >
        <div className="mx-auto w-full max-w-5xl space-y-2.5 px-4 py-3 sm:px-6">
          {/* Row 1: Search Input + Pinned Wishlist Button */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari produk atau #102..."
                className="h-11 rounded-xl border-border-warm bg-surface pl-10 pr-10 text-sm text-ink placeholder:text-ink-muted/80 shadow-none focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/25"
                aria-label="Cari produk"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Hapus pencarian"
                  className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                setBudgetFilter((prev) => (prev === "saved" ? "all" : "saved"))
              }
              aria-pressed={budgetFilter === "saved"}
              aria-label={
                savedIds.length > 0
                  ? `Tersimpan (${savedIds.length} produk)`
                  : "Tersimpan"
              }
              className={cn(
                "inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 motion-safe:active:scale-[0.97] sm:px-3.5",
                budgetFilter === "saved"
                  ? "border-saved bg-saved text-white"
                  : "border-border-warm bg-surface text-ink hover:border-saved/40 hover:bg-saved-soft/50",
              )}
            >
              <Heart
                className={cn(
                  "h-4 w-4 shrink-0",
                  budgetFilter === "saved" ? "fill-current" : "text-saved",
                )}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Tersimpan</span>
              {savedIds.length > 0 && (
                <span
                  className={cn(
                    "inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums leading-none",
                    budgetFilter === "saved"
                      ? "bg-white/20 text-white"
                      : "bg-saved-soft text-saved",
                  )}
                >
                  {savedIds.length}
                </span>
              )}
            </button>
          </div>

          {/* Row 2: Budget Pills */}
          <div className="scroll-fade-right no-scrollbar -mx-4 flex items-center gap-1.5 overflow-x-auto px-4 pb-0.5 sm:mx-0 sm:px-0 md:[mask-image:none]">
            {BUDGET_OPTIONS.map((option) => {
              const active = budgetFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setBudgetFilter(option.value)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex min-h-[38px] shrink-0 items-center rounded-full border px-3.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1 motion-safe:active:scale-[0.97]",
                    active
                      ? "border-brand bg-brand text-brand-foreground"
                      : "border-border-warm bg-surface text-ink hover:border-brand/40 hover:bg-surface-subtle",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {/* Row 3: Category Pills */}
          <div className="scroll-fade-right no-scrollbar -mx-4 flex items-center gap-1.5 overflow-x-auto px-4 pb-0.5 sm:mx-0 sm:px-0 md:[mask-image:none]">
            <button
              type="button"
              onClick={() => setCategoryFilter("all")}
              aria-pressed={categoryFilter === "all"}
              className={cn(
                "inline-flex min-h-[34px] shrink-0 items-center rounded-full border px-3 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1",
                categoryFilter === "all"
                  ? "border-ink bg-ink text-white"
                  : "border-border-warm bg-surface text-ink-muted hover:border-ink/30 hover:text-ink",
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
                  aria-pressed={active}
                  className={cn(
                    "inline-flex min-h-[34px] shrink-0 items-center rounded-full border px-3 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1",
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-border-warm bg-surface text-ink-muted hover:border-ink/30 hover:text-ink",
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Catalog Content */}
      <main className="mx-auto w-full max-w-5xl px-4 pb-20 pt-5 sm:px-6">
        {/* Results Count, Inline Reset & Sort Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <div className="flex items-center gap-2">
            <p className="tabular-nums">
              Menampilkan{" "}
              <span className="font-semibold text-ink">{filtered.length}</span>{" "}
              dari {PRODUCTS.length} produk
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-[32px] items-center gap-1 rounded-full border border-border-warm bg-surface px-2.5 text-[11px] font-medium text-brand transition-colors hover:border-brand/40 hover:bg-brand-soft/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>

          <label className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-border-warm bg-surface px-3 py-1.5 transition-colors focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/25">
            <SlidersHorizontal
              className="h-3.5 w-3.5 text-brand"
              aria-hidden="true"
            />
            <span className="sr-only">Urutkan produk</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Urutkan produk"
              className="cursor-pointer bg-transparent text-xs font-medium text-ink focus:outline-none"
            >
              {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => (
                <option key={option} value={option}>
                  {SORT_LABELS[option]}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Daftar Produk (2-col mobile, 3-col tablet, 4-col desktop) */}
        {filtered.length > 0 ? (
          <section
            aria-label="Daftar produk rekomendasi"
            className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
          >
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
          <div className="mt-10 flex flex-col items-center rounded-2xl border border-border-warm bg-surface px-6 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand">
              <PackageSearch className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="mt-3.5 text-sm font-semibold text-ink">
              {budgetFilter === "saved" && savedIds.length === 0
                ? "Belum ada produk tersimpan"
                : "Produk tidak ditemukan"}
            </p>
            <p className="mt-1 max-w-xs text-xs leading-relaxed text-ink-muted">
              {budgetFilter === "saved" && savedIds.length === 0
                ? "Ketuk ikon hati pada produk favoritmu untuk menyimpannya di sini."
                : "Coba ubah kata kunci pencarian, kategori, atau filter budget lainnya."}
            </p>
            {hasActiveFilter && (
              <Button
                type="button"
                onClick={resetFilters}
                className="mt-4 min-h-[44px] rounded-xl bg-brand px-5 text-xs font-semibold text-brand-foreground hover:bg-brand-hover focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                <RotateCcw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Reset semua filter
              </Button>
            )}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-14 space-y-1 border-t border-border-warm pt-6 text-center text-xs text-ink-muted">
          <p>Link mengandung afiliasi, harga tidak berubah untukmu</p>
          <p>
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </footer>
      </main>

      {/* Floating Back to Top */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Kembali ke atas"
          className="fixed bottom-5 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white shadow-[0_8px_20px_-6px_rgba(28,25,23,0.45)] transition-colors hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 motion-safe:active:scale-95"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-medium text-white shadow-[0_12px_28px_-8px_rgba(28,25,23,0.45)]"
        >
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-brand-soft"
            aria-hidden="true"
          />
          <span className="whitespace-nowrap">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
