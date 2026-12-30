import Link from "next/link";
import { ArrowUpRight, BookOpen, FileText, Layers, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { PublicProductDTO } from "@/lib/services/catalog";

const typeConfig: Record<
  PublicProductDTO["type"],
  { label: string; iconColor: string; icon: typeof BookOpen }
> = {
  course: {
    label: "Recorded course",
    iconColor: "text-cobalt",
    icon: BookOpen,
  },
  notes: {
    label: "Notes / PDF",
    iconColor: "text-emerald-700",
    icon: FileText,
  },
  resource: {
    label: "Cheat sheet",
    iconColor: "text-amber-700",
    icon: Layers,
  },
  bundle: {
    label: "Digital bundle",
    iconColor: "text-ink",
    icon: Package,
  },
};

export function ProductCard({ product }: { product: PublicProductDTO }) {
  const cfg = typeConfig[product.type];
  const Icon = cfg.icon;

  const effectivePrice =
    product.discountedPrice !== null && product.discountedPrice !== undefined
      ? product.discountedPrice
      : product.price;
  const hasDiscount =
    product.discountedPrice !== null &&
    product.discountedPrice !== undefined &&
    product.discountedPrice < product.price;

  return (
    <article className="group flex flex-col border border-ink/15 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:shadow-[5px_5px_0_0_var(--color-ink)]">
      <div className="aspect-[16/9] w-full overflow-hidden border-b border-ink/10 bg-slate-100">
        {product.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.thumbnailUrl}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-300">
            <Icon className="h-12 w-12" />
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-5 py-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <Icon className={`h-3.5 w-3.5 ${cfg.iconColor}`} />
          {cfg.label}
        </span>
        {effectivePrice === 0 ? (
          <span className="marker px-1 font-display text-xl leading-none text-ink">
            Free
          </span>
        ) : (
          <span className="flex items-baseline gap-1.5">
            {hasDiscount && (
              <span className="text-xs text-slate-400 line-through">
                {product.price.toLocaleString()}
              </span>
            )}
            <span className="font-display text-2xl leading-none text-ink">
              {product.currency} {effectivePrice.toLocaleString()}
            </span>
          </span>
        )}
      </div>

      <div className="flex-1 space-y-2.5 p-5">
        <h3 className="font-display text-2xl leading-[1.1] text-ink transition-colors group-hover:text-cobalt">
          {product.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">
          {product.shortDescription}
        </p>

        {product.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1.5">
            {product.tags.slice(0, 3).map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        )}
      </div>

      <Link
        href={`/products/${product.slug}`}
        className="flex items-center justify-between border-t border-ink/10 px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-paper"
      >
        <span>View details</span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/20 transition-colors group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </Link>
    </article>
  );
}
