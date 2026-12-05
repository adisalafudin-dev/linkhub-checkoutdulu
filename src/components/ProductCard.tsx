import { useState } from "react";
import {
  Check,
  ExternalLink,
  Heart,
  Link2,
  MoreVertical,
  Share2,
  ShoppingCart,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
  const [copied, setCopied] = useState(false);

  const tier = getTier(product.price);
  const category = getProductCategory(product);
  const displayName = formatProductTitle(product.name);

  const handleCopy = () => {
    onCopyLink(product.shopeeUrl, displayName);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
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
    <Card className="flex h-full flex-col gap-0 overflow-hidden rounded-2xl border-0 bg-white py-0 shadow-sm ring-1 ring-orange-100/90 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Full-bleed square product image */}
      <div className="relative aspect-square w-full overflow-hidden bg-orange-50/70">
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-orange-100/70 to-orange-50" />
        )}
        <img
          src={product.image}
          alt={displayName}
          loading="lazy"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(true)}
          className={cn(
            "h-full w-full object-cover transition-all duration-300 group-hover/card:scale-[1.03]",
            imageLoaded ? "opacity-100" : "opacity-0",
          )}
        />

        {/* Top-left: Product number & budget tier */}
        <div className="pointer-events-none absolute left-2 top-2 flex flex-wrap items-center gap-1">
          <span className="rounded-full bg-black/65 px-2 py-0.5 text-[11px] font-semibold tracking-tight text-white backdrop-blur-sm">
            #{product.id}
          </span>
          <Badge className="border-0 bg-orange-500/95 px-2 py-0.5 text-[11px] font-semibold text-white shadow-xs backdrop-blur-sm hover:bg-orange-500">
            {TIER_LABEL[tier]}
          </Badge>
        </div>

        {/* Top-right: Wishlist & three-dot menu (44px tap targets) */}
        <div className="absolute right-0.5 top-0.5 flex items-center">
          <button
            type="button"
            onClick={() => onToggleSave(product.id)}
            aria-label={isSaved ? "Hapus dari tersimpan" : "Simpan produk"}
            className="flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <span
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-transform active:scale-90",
                isSaved ? "text-rose-500" : "text-neutral-600 hover:text-rose-500",
              )}
            >
              <Heart className={cn("h-4 w-4", isSaved && "fill-current")} />
            </span>
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Menu produk"
              className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-neutral-700 shadow-sm backdrop-blur-sm transition hover:bg-white">
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <MoreVertical className="h-4 w-4" />
                )}
              </span>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={4}
              className="w-44 rounded-xl p-1.5 shadow-lg"
            >
              <DropdownMenuItem
                onClick={handleShare}
                className="min-h-[40px] cursor-pointer rounded-lg text-sm"
              >
                <Share2 className="mr-2 h-4 w-4 text-orange-500" />
                Bagikan produk
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleCopy}
                className="min-h-[40px] cursor-pointer rounded-lg text-sm"
              >
                <Link2 className="mr-2 h-4 w-4 text-orange-500" />
                Salin link Shopee
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Product info */}
      <CardContent className="flex flex-1 flex-col justify-between gap-1.5 p-3">
        <div className="space-y-1">
          <span className="inline-block text-[11px] font-medium text-muted-foreground">
            {category}
          </span>
          <h2 className="line-clamp-2 min-h-[2.375rem] text-[13px] font-semibold leading-snug text-neutral-800">
            {displayName}
          </h2>
        </div>

        <p className="pt-0.5 text-base font-extrabold tracking-tight text-orange-600">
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
            "inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-3 text-xs font-semibold text-white shadow-xs transition-all hover:bg-orange-600 active:scale-[0.98]",
          )}
        >
          <ShoppingCart className="h-4 w-4 shrink-0" />
          <span>Cek di Shopee</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" />
        </a>
      </CardFooter>
    </Card>
  );
}
