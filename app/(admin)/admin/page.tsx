import { requireAdmin } from "@/lib/auth-helpers";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function AdminOverviewPage() {
  await requireAdmin();

  const stats = [
    { label: "Total Customers", value: "0", hint: "Registered accounts" },
    { label: "Pending Payments", value: "0", hint: "Awaiting verification" },
    { label: "Approved Revenue", value: "PKR 0", hint: "Paid orders only" },
    { label: "Published Products", value: "0", hint: "Courses, notes & bundles" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Admin Overview
        </h1>
        <p className="text-sm text-slate-600">
          Monitor orders, verify manual payments, and manage digital products.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-2xl">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-slate-500">
              {stat.hint}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
