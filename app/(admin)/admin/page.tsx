import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { Product } from "@/models/Product";
import { Tutorial } from "@/models/Tutorial";
import { Order } from "@/models/Order";
import { PaymentSubmission } from "@/models/PaymentSubmission";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function AdminOverviewPage() {
  await requireAdmin();

  let stats = {
    customers: 0,
    pendingPayments: 0,
    approvedRevenue: 0,
    publishedProducts: 0,
    tutorials: 0,
    paidOrders: 0,
  };

  if (process.env.MONGODB_URI) {
    await connectDB();
    const [customers, pendingPayments, paidOrders, publishedProducts, tutorials] =
      await Promise.all([
        User.countDocuments({ role: "customer" }),
        PaymentSubmission.countDocuments({ status: "pending" }),
        Order.find({ status: "paid" }).select("total").lean(),
        Product.countDocuments({ status: "published" }),
        Tutorial.countDocuments({ status: "published" }),
      ]);
    stats = {
      customers,
      pendingPayments,
      approvedRevenue: paidOrders.reduce((sum, o) => sum + (o.total ?? 0), 0),
      publishedProducts,
      tutorials,
      paidOrders: paidOrders.length,
    };
  }

  const cards = [
    { label: "Registered Customers", value: stats.customers, hint: "Customer accounts" },
    { label: "Pending Payments", value: stats.pendingPayments, hint: "Awaiting verification" },
    { label: "Approved Revenue", value: `PKR ${stats.approvedRevenue.toLocaleString()}`, hint: "Paid orders only" },
    { label: "Published Products", value: stats.publishedProducts, hint: "Courses, notes & bundles" },
    { label: "Published Tutorials", value: stats.tutorials, hint: "Free articles" },
    { label: "Paid Orders", value: stats.paidOrders, hint: "Approved orders" },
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((stat) => (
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
