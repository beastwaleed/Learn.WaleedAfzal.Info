import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Product } from "@/models/Product";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminProductsPage() {
  await requireAdmin();

  const products = process.env.MONGODB_URI
    ? await (async () => {
        await connectDB();
        return Product.find().sort({ createdAt: -1 }).lean();
      })()
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Products
        </h1>
        <p className="text-sm text-slate-600">
          Manage courses, PDF notes, cheat sheets, and bundles.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Products ({products.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {products.length === 0 ? (
            <p className="text-sm text-slate-500">
              No products created yet. Use POST /api/admin/products or seed
              products to populate the catalog.
            </p>
          ) : (
            <div className="divide-y divide-slate-200">
              {products.map((p) => (
                <div
                  key={p._id.toString()}
                  className="flex items-center justify-between py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {p.title}
                    </p>
                    <p className="text-xs text-slate-500">
                      {p.type} · {p.currency} {p.price.toLocaleString()}
                    </p>
                  </div>
                  <Badge
                    variant={
                      p.status === "published" ? "success" : "default"
                    }
                  >
                    {p.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
