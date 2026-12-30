import type { Metadata } from "next";
import { connection } from "next/server";
import { getPublishedProducts } from "@/lib/services/catalog";
import { ProductCard } from "@/components/catalog/ProductCard";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Cheat Sheets & Bundles",
  description:
    "Developer cheat sheets, study resources, and curated digital bundles for faster programming revision.",
  path: "/resources",
  keywords: ["programming cheat sheets", "developer bundles"],
});

export const instant = false;

export default async function ResourcesPage() {
  await connection();
  const resources = await getPublishedProducts(["resource", "bundle"]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl leading-tight text-slate-900 sm:text-5xl">
          Cheat sheets & bundles
        </h1>
        <p className="mt-2 text-slate-600">
          Quick-reference cheat sheets, templates, and discounted bundles.
        </p>
      </div>

      {resources.length === 0 ? (
        <div className="rounded-lg border border-dashed border-ink/25 bg-white/70 p-12 text-center">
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
