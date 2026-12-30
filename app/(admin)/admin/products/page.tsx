import Link from "next/link";
import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Product } from "@/models/Product";
import { Category } from "@/models/Category";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { connection } from "next/server";
import { deleteProduct, setProductStatus } from "./actions";

export const instant = false;

export default async function AdminProductsPage() {
  await connection();
  await requireAdmin();

  const products = process.env.MONGODB_URI
    ? await (async () => {
        await connectDB();
        return Product.find().sort({ createdAt: -1 }).lean();
      })()
    : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Products
          </h1>
          <p className="text-sm text-slate-600">
            Manage courses, PDF notes, cheat sheets, and bundles.
          </p>
        </div>
        <Link href="/admin/products/new">
          <Button variant="primary" size="sm">
            New product
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Products ({products.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {products.length === 0 ? (
            <p className="text-sm text-slate-500">
              No products created yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-200">
              {products.map((p) => (
                <div
                  key={p._id.toString()}
                  className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {p.title}
                    </p>
                    <p className="text-xs text-slate-500">
                      {p.type} · {p.isFree ? "Free" : `${p.currency} ${p.price.toLocaleString()}${p.discountedPrice ? ` (sale ${p.discountedPrice.toLocaleString()})` : ""}`}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant={p.status === "published" ? "success" : "default"}
                    >
                      {p.status}
                    </Badge>
                    <Link href={`/admin/products/${p._id.toString()}/edit`}>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </Link>
                    <form action={setProductStatus}>
                      <input type="hidden" name="id" value={p._id.toString()} />
                      <input
                        type="hidden"
                        name="status"
                        value={p.status === "published" ? "draft" : "published"}
                      />
                      <Button type="submit" variant="secondary" size="sm">
                        {p.status === "published" ? "Unpublish" : "Publish"}
                      </Button>
                    </form>
                    <form action={deleteProduct}>
                      <input type="hidden" name="id" value={p._id.toString()} />
                      <Button type="submit" variant="destructive" size="sm">
                        Delete
                      </Button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
