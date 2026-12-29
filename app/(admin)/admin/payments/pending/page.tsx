import Link from "next/link";
import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { PaymentSubmission } from "@/models/PaymentSubmission";
import { Order } from "@/models/Order";
import { User } from "@/models/User";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { reviewPayment } from "./actions";

export default async function AdminPendingPaymentsPage() {
  await requireAdmin();

  const submissions = process.env.MONGODB_URI
    ? await (async () => {
        await connectDB();
        const docs = await PaymentSubmission.find({ status: "pending" })
          .sort({ createdAt: -1 })
          .lean();
        const orderIds = docs.map((d) => d.orderId);
        const customerIds = docs.map((d) => d.customerId);
        const [orders, customers] = await Promise.all([
          Order.find({ _id: { $in: orderIds } }).lean(),
          User.find({ _id: { $in: customerIds } }).select("email name").lean(),
        ]);
        const orderMap = new Map(orders.map((o) => [o._id.toString(), o]));
        const customerMap = new Map(customers.map((u) => [u._id.toString(), u]));
        const allRefs = await PaymentSubmission.find({}).select("transactionRef").lean();
        const refCounts = new Map<string, number>();
        for (const r of allRefs) {
          refCounts.set(r.transactionRef, (refCounts.get(r.transactionRef) ?? 0) + 1);
        }
        return docs.map((d) => ({
          ...d,
          order: orderMap.get(d.orderId.toString()),
          customer: customerMap.get(d.customerId.toString()),
          duplicateRef: (refCounts.get(d.transactionRef) ?? 0) > 1,
        }));
      })()
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Pending Payments
        </h1>
        <p className="text-sm text-slate-600">
          Verify actual funds in Meezan Bank, Easypaisa, or JazzCash before
          approving.
        </p>
      </div>

      {submissions.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-sm text-slate-500">
            No pending payment submissions.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {submissions.map((s) => (
            <Card key={s._id.toString()}>
              <CardHeader>
                <CardTitle className="flex flex-wrap items-center gap-2 text-base">
                  {s.senderName} · {s.transactionRef}
                  <Badge variant="warning">{s.status}</Badge>
                  {s.duplicateRef && (
                    <Badge variant="danger">Duplicate reference</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <p>
                    <span className="font-medium">Method:</span> {s.paymentMethod}
                  </p>
                  <p>
                    <span className="font-medium">Amount:</span> PKR{" "}
                    {s.amountTransferred.toLocaleString()}
                  </p>
                  <p>
                    <span className="font-medium">Transfer date:</span>{" "}
                    {new Date(s.transferDate).toLocaleString()}
                  </p>
                  <p>
                    <span className="font-medium">Order:</span>{" "}
                    {s.order?.orderNumber ?? s.orderId.toString()}
                  </p>
                  <p>
                    <span className="font-medium">Customer:</span>{" "}
                    {s.customer?.email ?? s.customerId.toString()}
                  </p>
                  <p>
                    <span className="font-medium">Order total:</span>{" "}
                    {s.order ? `${s.order.currency} ${s.order.total.toLocaleString()}` : "—"}
                  </p>
                </div>

                <Link
                  href={`/api/admin/payments/${s._id.toString()}/proof`}
                  target="_blank"
                  className="inline-block text-sm font-medium text-cobalt underline"
                >
                  View payment proof
                </Link>

                <div className="flex flex-wrap gap-2 pt-2">
                  <form action={reviewPayment}>
                    <input type="hidden" name="id" value={s._id.toString()} />
                    <input type="hidden" name="action" value="approve" />
                    <Button type="submit" variant="primary" size="sm">
                      Approve
                    </Button>
                  </form>

                  <form action={reviewPayment} className="flex flex-wrap items-end gap-2">
                    <input type="hidden" name="id" value={s._id.toString()} />
                    <input type="hidden" name="action" value="reject" />
                    <Input
                      name="rejectionReason"
                      placeholder="Rejection reason"
                      className="h-8 w-64"
                      required
                    />
                    <Button type="submit" variant="destructive" size="sm">
                      Reject
                    </Button>
                  </form>

                  <form action={reviewPayment} className="flex flex-wrap items-end gap-2">
                    <input type="hidden" name="id" value={s._id.toString()} />
                    <input type="hidden" name="action" value="request_info" />
                    <Input
                      name="rejectionReason"
                      placeholder="Information needed"
                      className="h-8 w-64"
                      required
                    />
                    <Button type="submit" variant="outline" size="sm">
                      Request info
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
