import Link from "next/link";
import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Order, type OrderStatus } from "@/models/Order";
import { User } from "@/models/User";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { updateOrderStatus } from "./actions";

const STATUSES = [
  "all",
  "awaiting_payment",
  "under_review",
  "paid",
  "rejected",
  "expired",
  "refunded",
  "cancelled",
];

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireAdmin();
  const { status = "all" } = await searchParams;

  const orders = process.env.MONGODB_URI
    ? await (async () => {
        await connectDB();
        const query = status !== "all" ? { status: status as OrderStatus } : {};
        const docs = await Order.find(query).sort({ createdAt: -1 }).lean();
        const customers = await User.find({
          _id: { $in: docs.map((d) => d.customerId) },
        })
          .select("email name")
          .lean();
        const customerMap = new Map(customers.map((u) => [u._id.toString(), u]));
        return docs.map((d) => ({
          ...d,
          customer: customerMap.get(d.customerId.toString()),
        }));
      })()
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Orders
        </h1>
        <p className="text-sm text-slate-600">
          View and update order status.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <Link
            key={s}
            href={s === "all" ? "/admin/orders" : `/admin/orders?status=${s}`}
            className={`rounded-md border px-3 py-1 text-xs font-medium ${
              status === s ? "border-ink bg-ink text-paper" : "border-ink/20 bg-white"
            }`}
          >
            {s.replace("_", " ")}
          </Link>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Orders ({orders.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <p className="text-sm text-slate-500">No orders found.</p>
          ) : (
            <div className="divide-y divide-slate-200">
              {orders.map((o) => (
                <div key={o._id.toString()} className="py-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {o.orderNumber}
                      </p>
                      <p className="text-xs text-slate-500">
                        {o.customer?.email ?? o.customerId.toString()} · {o.currency}{" "}
                        {o.total.toLocaleString()} · {o.items.length} item(s)
                      </p>
                      <p className="text-xs text-slate-500">
                        {new Date(o.createdAt).toLocaleString()}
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
                  <form action={updateOrderStatus} className="mt-3 flex flex-wrap items-end gap-2">
                    <input type="hidden" name="id" value={o._id.toString()} />
                    <select
                      name="status"
                      defaultValue={o.status}
                      className="h-8 rounded-md border border-ink/20 px-2 text-xs"
                    >
                      {STATUSES.filter((s) => s !== "all").map((s) => (
                        <option key={s} value={s}>
                          {s.replace("_", " ")}
                        </option>
                      ))}
                    </select>
                    <Button type="submit" variant="outline" size="sm">
                      Update status
                    </Button>
                  </form>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
