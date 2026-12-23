import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getPublishedProductBySlug } from "@/lib/services/catalog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const instant = false;

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getPublishedProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const effectivePrice =
    product.discountedPrice !== null && product.discountedPrice !== undefined
      ? product.discountedPrice
      : product.price;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="space-y-3">
            <Badge variant="primary" className="uppercase">
              {product.type}
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              {product.title}
            </h1>
            <p className="text-lg text-slate-600">{product.shortDescription}</p>
          </div>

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
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="text-2xl">
                {effectivePrice === 0
                  ? "Free"
                  : `${product.currency} ${effectivePrice.toLocaleString()}`}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href={`/checkout?product=${product.slug}`} className="block">
                <Button variant="primary" size="lg" className="w-full">
                  {effectivePrice === 0 ? "Access Now" : "Buy Now"}
                </Button>
              </Link>
              <p className="text-xs text-slate-500">
                Manual payment via Meezan Bank, Easypaisa, or JazzCash. Access
                is granted in your account after admin verification.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
