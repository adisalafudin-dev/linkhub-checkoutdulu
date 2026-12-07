import { useEffect, useRef, useState } from "react";
import {
  Check,
  ExternalLink,
  Heart,
  ImageOff,
  Link2,
  MoreVertical,
  Share2,
  ShoppingCart,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  TIER_LABEL,
  formatProductTitle,
  formatRupiah,
  getProductCategory,
  getTier,
} from "@/lib/product-utils";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  isSaved: boolean;
  onToggleSave: (id: number) => void;
  onCopyLink: (url: string, name: string) => void;
};

export function ProductCard({
  product,
  isSaved,
  onToggleSave,
  onCopyLink,
}: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const tier = getTier(product.price);
  const category = getProductCategory(product);
  const displayName = formatProductTitle(product.name);

  const handleCopy = () => {
    onCopyLink(product.shopeeUrl, displayName);
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1500);
  };

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({
          title: displayName,
          text: `${displayName} - ${formatRupiah(product.price)}`,
          url: product.shopeeUrl,
        });
        return;
      } catch (err) {
        if ((err as DOMException).name === "AbortError") return;
      }
    }
    handleCopy();
  };

  return (
    <Card className="group/card flex h-full flex-col gap-0 overflow-hidden rounded-2xl border border-border-warm bg-surface py-0 shadow-none transition-[border-color,box-shadow,transform] duration-200 ease-out hover:border-brand/35 hover:shadow-[0_12px_28px_-14px_rgba(28,25,23,0.18)] motion-safe:hover:-translate-y-0.5">
      {/* Full-bleed square product image */}
      <div className="relative aspect-square w-full overflow-hidden bg-surface-subtle">
        {!imageLoaded && !imageError && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-surface-subtle"
          />
        )}

        {imageError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-3 text-center text-ink-muted">
            <ImageOff className="h-6 w-6 opacity-60" aria-hidden="true" />
            <span className="text-[11px] font-medium">
              Foto produk #{product.id} tidak tersedia
            </span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={displayName}
            loading="lazy"
            decoding="async"
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              setImageError(true);
              setImageLoaded(true);
            }}
            className={cn(
              "h-full w-full object-cover transition-[opacity,transform] duration-300 ease-out motion-safe:group-hover/card:scale-[1.03]",
              imageLoaded ? "opacity-100" : "opacity-0",
            )}
          />
        )}

        {/* Top-left: Product index only — keeps image unobstructed on 390px */}
        <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-ink/85 px-2 py-0.5 text-[11px] font-semibold tabular-nums tracking-tight text-white">
          #{product.id}
        </span>

        {/* Top-right: Wishlist & three-dot share menu (44px tap targets) */}
        <div className="absolute right-0.5 top-0.5 flex items-center">
          <button
            type="button"
            onClick={() => onToggleSave(product.id)}
            aria-label={isSaved ? "Hapus dari tersimpan" : "Simpan produk"}
            aria-pressed={isSaved}
            className="flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1"
          >
            <span
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full border border-border-warm/90 bg-surface shadow-[0_2px_6px_rgba(28,25,23,0.12)] transition-[color,transform,background-color] duration-150 motion-safe:active:scale-90",
                isSaved
                  ? "border-saved/30 bg-saved-soft text-saved"
                  : "text-ink-muted hover:text-saved",
              )}
            >
              <Heart className={cn("h-4 w-4", isSaved && "fill-current")} />
            </span>
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Bagikan atau salin link produk"
              className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border-warm/90 bg-surface text-ink shadow-[0_2px_6px_rgba(28,25,23,0.12)] transition-colors duration-150 hover:bg-surface-subtle">
                {copied ? (
                  <Check className="h-4 w-4 text-brand" />
                ) : (
                  <MoreVertical className="h-4 w-4" />
                )}
              </span>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={4}
              className="w-44 rounded-xl border border-border-warm bg-surface p-1.5 shadow-[0_12px_28px_-8px_rgba(28,25,23,0.16)]"
            >
              <DropdownMenuItem
                onClick={handleShare}
                className="min-h-[40px] cursor-pointer rounded-lg text-sm text-ink focus:bg-surface-subtle"
              >
                <Share2 className="mr-2 h-4 w-4 text-brand" />
                Bagikan produk
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleCopy}
                className="min-h-[40px] cursor-pointer rounded-lg text-sm text-ink focus:bg-surface-subtle"
              >
                <Link2 className="mr-2 h-4 w-4 text-brand" />
                Salin link Shopee
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Product info */}
      <CardContent className="flex flex-1 flex-col justify-between gap-2 p-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-1.5">
            <span className="truncate text-[11px] font-medium text-ink-muted">
              {category}
            </span>
            <span className="shrink-0 rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold tabular-nums text-brand-soft-foreground">
              {TIER_LABEL[tier]}
            </span>
          </div>

          <h2 className="line-clamp-2 min-h-[2.4rem] text-[13px] font-semibold leading-snug text-ink sm:text-[13.5px]">
            {displayName}
          </h2>
        </div>

        <p className="text-[15px] font-bold tabular-nums tracking-tight text-brand sm:text-base">
          {formatRupiah(product.price)}
        </p>
      </CardContent>

      {/* Conversion CTA */}
      <CardFooter className="border-t-0 bg-transparent p-3 pt-0">
        <a
          href={product.shopeeUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className={cn(
            buttonVariants({ size: "default" }),
            "inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-brand px-3 text-xs font-semibold text-brand-foreground shadow-none transition-[background-color,transform] duration-150 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 motion-safe:active:scale-[0.98]",
          )}
        >
          <ShoppingCart className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Cek di Shopee</span>
          <ExternalLink
            className="h-3.5 w-3.5 shrink-0 opacity-85"
            aria-hidden="true"
          />
        </a>
      </CardFooter>
    </Card>
  );
}
