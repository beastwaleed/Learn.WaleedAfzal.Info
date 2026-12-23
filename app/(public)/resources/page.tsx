import type { Metadata } from "next";
import { getPublishedProducts } from "@/lib/services/catalog";
import { ProductCard } from "@/components/catalog/ProductCard";

export const metadata: Metadata = {
  title: "Cheat Sheets & Bundles | Waleed Afzal Learn",
  description:
    "Developer cheat sheets, study resources, and curated digital bundles.",
};

export const instant = false;

export default async function ResourcesPage() {
  const resources = await getPublishedProducts(["resource", "bundle"]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Cheat Sheets & Bundles
        </h1>
        <p className="mt-2 text-slate-600">
          Quick-reference cheat sheets, templates, and discounted bundles.
        </p>
      </div>

      {resources.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
          <p className="text-sm font-medium text-slate-700">
            No published resources or bundles yet.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Resources published from the Admin Console will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      )}
    </div>
  );
}
