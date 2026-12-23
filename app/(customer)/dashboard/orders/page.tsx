import { requireAuth } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Order } from "@/models/Order";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function CustomerOrdersPage() {
  const user = await requireAuth();

  const orders = process.env.MONGODB_URI
    ? await (async () => {
        await connectDB();
        return Order.find({ customerId: user.id })
          .sort({ createdAt: -1 })
          .lean();
      })()
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          My Orders
        </h1>
        <p className="text-sm text-slate-600">
          Track your order and payment verification status.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Order History ({orders.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <p className="text-sm text-slate-500">
              You have not placed any orders yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-200">
              {orders.map((o) => (
                <div
                  key={o._id.toString()}
                  className="flex items-center justify-between py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {o.orderNumber}
                    </p>
                    <p className="text-xs text-slate-500">
                      {o.currency} {o.total.toLocaleString()}
                    </p>
                  </div>
                  <Badge
                    variant={
                      o.status === "paid"
                        ? "success"
                        : o.status === "rejected"
                          ? "danger"
                          : "warning"
                    }
                  >
                    {o.status.replace("_", " ")}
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
