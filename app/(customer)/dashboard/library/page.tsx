import Link from "next/link";
import { requireAuth } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Entitlement } from "@/models/Entitlement";
import "@/models/Product";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function CustomerLibraryPage() {
  const user = await requireAuth();

  const entitlements = process.env.MONGODB_URI
    ? await (async () => {
        await connectDB();
        return Entitlement.find({ customerId: user.id, isActive: true })
          .populate("productId")
          .sort({ grantedAt: -1 })
          .lean();
      })()
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          My Library
        </h1>
        <p className="text-sm text-slate-600">
          Access your approved PDFs, notes, cheat sheets, and bundles.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Purchased Resources ({entitlements.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {entitlements.length === 0 ? (
            <p className="text-sm text-slate-500">
              No purchased resources yet. Once your payment is approved, your
              items will appear here.
            </p>
          ) : (
            <div className="divide-y divide-slate-200">
              {entitlements.map((e) => {
                const product = e.productId as unknown as {
                  _id: { toString(): string };
                  title: string;
                  type: string;
                };
                if (!product) return null;
                return (
                  <div
                    key={e._id.toString()}
                    className="flex items-center justify-between py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {product.title}
                      </p>
                      <Badge variant="primary" className="mt-1">
                        {product.type}
                      </Badge>
                    </div>
                    <Link
                      href={`/api/library/${product._id.toString()}/download`}
                    >
                      <Button variant="outline" size="sm">
                        Download
                      </Button>
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
