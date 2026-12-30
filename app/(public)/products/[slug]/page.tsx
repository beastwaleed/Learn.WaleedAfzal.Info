import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, FileText } from "lucide-react";
import { connection } from "next/server";
import { getPublishedProductBySlug } from "@/lib/services/catalog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JsonLd } from "@/components/seo/json-ld";
import {
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  buildMetadata,
} from "@/lib/seo";

export const instant = false;

const listPathByType: Record<string, { name: string; path: string }> = {
  course: { name: "Courses", path: "/courses" },
  notes: { name: "Notes & PDFs", path: "/notes" },
  resource: { name: "Cheat sheets & bundles", path: "/resources" },
  bundle: { name: "Cheat sheets & bundles", path: "/resources" },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  await connection();
  const product = await getPublishedProductBySlug(slug).catch(() => null);

  if (!product) {
    return {
      title: "Product not found",
      robots: { index: false, follow: false },
    };
  }

  return buildMetadata({
    title: product.seoTitle?.trim() || product.title,
    description:
      product.seoDescription?.trim() ||
      product.shortDescription ||
      `${product.title} by Waleed Afzal.`,
    path: `/products/${product.slug}`,
    keywords: [...product.tags, product.type],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await connection();
  const product = await getPublishedProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const effectivePrice =
    product.discountedPrice !== null && product.discountedPrice !== undefined
      ? product.discountedPrice
      : product.price;

  const productUrl = absoluteUrl(`/products/${product.slug}`);
  const parentList = listPathByType[product.type] ?? {
    name: "Resources",
    path: "/resources",
  };
  const productJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: parentList.name,
            item: absoluteUrl(parentList.path),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.title,
            item: productUrl,
          },
        ],
      },
      {
        "@type": "Product",
        name: product.title,
        description:
          product.seoDescription || product.shortDescription || product.title,
        sku: product.slug,
        category: product.type,
        url: productUrl,
        brand: { "@type": "Brand", name: SITE_NAME },
        ...(product.thumbnailUrl
          ? { image: absoluteUrl(product.thumbnailUrl) }
          : {}),
        offers: {
          "@type": "Offer",
          url: productUrl,
          price: effectivePrice,
          priceCurrency: product.currency || "PKR",
          availability: "https://schema.org/InStock",
          seller: { "@type": "Organization", name: SITE_NAME },
        },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={productJsonLd} />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="space-y-3">
            <Badge variant="primary">{product.type}</Badge>
            <h1 className="text-4xl leading-[1.05] text-slate-900 sm:text-5xl">
              {product.title}
            </h1>
            <p className="text-lg text-slate-600">{product.shortDescription}</p>
          </div>

          {product.thumbnailUrl ? (
            <div className="overflow-hidden rounded-lg border border-slate-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.thumbnailUrl}
                alt={product.title}
                className="h-auto w-full object-cover"
              />
            </div>
          ) : (
            <div className="flex h-48 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-300">
              <FileText className="h-16 w-16" />
            </div>
          )}

          {product.hasPreview && (
            <div className="space-y-3">
              <h2 className="text-xl font-semibold text-slate-900">
                Preview ({product.previewPageCount} {product.previewPageCount === 1 ? "page" : "pages"})
              </h2>
              <div className="overflow-hidden rounded-lg border border-slate-200">
                <iframe
                  src={`/api/media/product-preview/${product.id}`}
                  title="Product preview"
                  className="h-[480px] w-full"
                />
              </div>
              <a
                href={`/api/media/product-preview/${product.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 underline"
              >
                Open preview in a new tab
              </a>
            </div>
          )}

          <div className="prose prose-slate max-w-none">
            <h2 className="text-xl font-semibold text-slate-900">
              About this resource
            </h2>
            <p className="whitespace-pre-line text-slate-700">
              {product.fullDescription}
            </p>
          </div>

          {product.contents.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-xl font-semibold text-slate-900">
                What&apos;s included
              </h2>
              <ul className="space-y-2">
                {product.contents.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div>
          <Card className="sticky top-24 border-ink/20 shadow-[6px_6px_0_0_var(--color-ink)]">
            <CardHeader>
              <CardTitle className="font-display text-4xl font-normal leading-none">
                {effectivePrice === 0
                  ? "Free"
                  : `${product.currency} ${effectivePrice.toLocaleString()}`}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href={`/checkout?product=${product.slug}`} className="block">
                <Button variant="default" size="lg" className="w-full">
                  {effectivePrice === 0 ? "Access Now" : "Buy Now"}
                </Button>
              </Link>
              {effectivePrice === 0 ? (
                <p className="text-xs text-slate-500">
                  Free resource. Access is granted to your account instantly.
                </p>
              ) : (
                <p className="text-xs text-slate-500">
                  Manual payment via Meezan Bank, Easypaisa, or JazzCash. Access
                  is granted in your account after admin verification.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
