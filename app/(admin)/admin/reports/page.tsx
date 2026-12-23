import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Order } from "@/models/Order";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminReportsPage() {
  await requireAdmin();

  let paidCount = 0;
  let pendingCount = 0;
  let rejectedCount = 0;
  let approvedRevenue = 0;

  if (process.env.MONGODB_URI) {
    await connectDB();
    const [paidOrders, pending, rejected] = await Promise.all([
      Order.find({ status: "paid" }).select("total").lean(),
      Order.countDocuments({ status: { $in: ["awaiting_payment", "under_review"] } }),
      Order.countDocuments({ status: "rejected" }),
    ]);
    paidCount = paidOrders.length;
    approvedRevenue = paidOrders.reduce((sum, o) => sum + (o.total ?? 0), 0);
    pendingCount = pending;
    rejectedCount = rejected;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Sales & Payment Reports
        </h1>
        <p className="text-sm text-slate-600">
          Only approved/paid orders are counted as confirmed revenue.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-slate-500">
              Approved Revenue
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold text-slate-900">
            PKR {approvedRevenue.toLocaleString()}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-slate-500">Paid Orders</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold text-slate-900">
            {paidCount}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-slate-500">
              Pending Orders
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold text-slate-900">
            {pendingCount}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-slate-500">
              Rejected Orders
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold text-slate-900">
            {rejectedCount}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
