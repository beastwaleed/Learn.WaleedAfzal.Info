import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { Order } from "@/models/Order";
import { Entitlement } from "@/models/Entitlement";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { setUserRole, toggleUserActive } from "./actions";

export default async function AdminCustomersPage() {
  await requireAdmin();

  const users = process.env.MONGODB_URI
    ? await (async () => {
        await connectDB();
        const docs = await User.find().sort({ createdAt: -1 }).lean();
        const ids = docs.map((u) => u._id);
        const [orders, entitlements] = await Promise.all([
          Order.aggregate([{ $group: { _id: "$customerId", count: { $sum: 1 } } }]),
          Entitlement.aggregate([{ $group: { _id: "$customerId", count: { $sum: 1 } } }]),
        ]);
        const orderMap = new Map(orders.map((x) => [x._id.toString(), x.count]));
        const entMap = new Map(entitlements.map((x) => [x._id.toString(), x.count]));
        return docs.map((u) => ({
          ...u,
          orderCount: orderMap.get(u._id.toString()) ?? 0,
          entitlementCount: entMap.get(u._id.toString()) ?? 0,
        }));
      })()
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Customers
        </h1>
        <p className="text-sm text-slate-600">
          Manage accounts, roles, and access.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Users ({users.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {users.length === 0 ? (
            <p className="text-sm text-slate-500">No users found.</p>
          ) : (
            <div className="divide-y divide-slate-200">
              {users.map((u) => (
                <div
                  key={u._id.toString()}
                  className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">{u.name}</p>
                    <p className="text-xs text-slate-500">
                      {u.email} · {u.orderCount} orders · {u.entitlementCount} entitlements
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={u.role === "customer" ? "default" : "primary"}>
                      {u.role}
                    </Badge>
                    <Badge variant={u.isActive ? "success" : "danger"}>
                      {u.isActive ? "active" : "inactive"}
                    </Badge>
                    <form action={setUserRole}>
                      <input type="hidden" name="id" value={u._id.toString()} />
                      <input
                        type="hidden"
                        name="role"
                        value={u.role === "customer" ? "admin" : "customer"}
                      />
                      <Button type="submit" variant="outline" size="sm">
                        Make {u.role === "customer" ? "admin" : "customer"}
                      </Button>
                    </form>
                    <form action={toggleUserActive}>
                      <input type="hidden" name="id" value={u._id.toString()} />
                      <Button type="submit" variant="secondary" size="sm">
                        {u.isActive ? "Deactivate" : "Activate"}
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
