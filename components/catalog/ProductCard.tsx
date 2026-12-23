import Link from "next/link";
import { ArrowUpRight, BookOpen, FileText, Layers, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { PublicProductDTO } from "@/lib/services/catalog";

const typeConfig: Record<
  PublicProductDTO["type"],
  { label: string; accent: string; icon: typeof BookOpen }
> = {
  course: {
    label: "Recorded Course",
    accent: "from-indigo-600 to-violet-600",
    icon: BookOpen,
  },
  notes: {
    label: "Notes / PDF",
    accent: "from-emerald-600 to-teal-600",
    icon: FileText,
  },
  resource: {
    label: "Cheat Sheet",
    accent: "from-amber-500 to-orange-600",
    icon: Layers,
  },
  bundle: {
    label: "Digital Bundle",
    accent: "from-slate-800 to-slate-950",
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
    <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <div>
        <div
          className={`flex items-center justify-between bg-gradient-to-r ${cfg.accent} px-5 py-3 text-white`}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase">
            <Icon className="h-3.5 w-3.5" />
            {cfg.label}
          </span>
          {effectivePrice === 0 ? (
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold">
              Free
            </span>
          ) : (
            <span className="text-sm font-bold">
              {product.currency} {effectivePrice.toLocaleString()}
              {hasDiscount && (
                <span className="ml-1.5 text-xs font-normal text-white/75 line-through">
                  {product.price.toLocaleString()}
                </span>
              )}
            </span>
          )}
        </div>

        <div className="space-y-3 p-5">
          <h3 className="line-clamp-2 text-lg font-bold tracking-tight text-slate-900 group-hover:text-indigo-600">
            {product.title}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">
            {product.shortDescription}
          </p>

          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {product.tags.slice(0, 3).map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-slate-100 px-5 py-3.5">
        <Link href={`/products/${product.slug}`} className="block">
          <Button variant="ghost" className="w-full justify-between px-2">
            <span>View Details</span>
            <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
