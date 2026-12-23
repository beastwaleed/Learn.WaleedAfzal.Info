import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { PaymentSubmission } from "@/models/PaymentSubmission";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminPendingPaymentsPage() {
  await requireAdmin();

  const submissions = process.env.MONGODB_URI
    ? await (async () => {
        await connectDB();
        return PaymentSubmission.find({ status: "pending" })
          .sort({ createdAt: -1 })
          .lean();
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

      <Card>
        <CardHeader>
          <CardTitle>Pending Queue ({submissions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {submissions.length === 0 ? (
            <p className="text-sm text-slate-500">
              No pending payment submissions.
            </p>
          ) : (
            <div className="divide-y divide-slate-200">
              {submissions.map((s) => (
                <div
                  key={s._id.toString()}
                  className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {s.senderName} · Ref: {s.transactionRef}
                    </p>
                    <p className="text-xs text-slate-500">
                      {s.paymentMethod} · PKR{" "}
                      {s.amountTransferred.toLocaleString()}
                    </p>
                  </div>
                  <Badge variant="warning">{s.status}</Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
