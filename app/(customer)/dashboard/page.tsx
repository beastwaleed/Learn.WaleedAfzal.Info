import Link from "next/link";
import { requireAuth } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Entitlement } from "@/models/Entitlement";
import { Order } from "@/models/Order";
import "@/models/Product";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function CustomerDashboardPage() {
  const user = await requireAuth();

  let enrolledCourses = 0;
  let libraryItems = 0;
  let pendingOrders = 0;

  if (process.env.MONGODB_URI) {
    await connectDB();
    const [entitlements, pendingOrderCount] = await Promise.all([
      Entitlement.find({ customerId: user.id, isActive: true })
        .populate("productId")
        .lean(),
      Order.countDocuments({
        customerId: user.id,
        status: { $in: ["awaiting_payment", "under_review"] },
      }),
    ]);
    libraryItems = entitlements.length;
    enrolledCourses = entitlements.filter((e) => {
      const p = e.productId as unknown as { type?: string } | null;
      return p?.type === "course";
    }).length;
    pendingOrders = pendingOrderCount;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Welcome back, {user.name ?? "Learner"}
        </h1>
        <p className="text-sm text-slate-600">
          Manage your courses, downloadable notes, and order status.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Enrolled Courses</CardDescription>
            <CardTitle className="text-3xl">{enrolledCourses}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-slate-500">
            Approved courses appear here
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Library Items</CardDescription>
            <CardTitle className="text-3xl">{libraryItems}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-slate-500">
            PDFs, cheat sheets, and bundles
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Pending Orders</CardDescription>
            <CardTitle className="text-3xl">{pendingOrders}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-slate-500">
            Awaiting manual verification
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap gap-2">
        <Link href="/dashboard/courses">
          <Button variant="outline" size="sm">
            View courses
          </Button>
        </Link>
        <Link href="/dashboard/library">
          <Button variant="outline" size="sm">
            Open library
          </Button>
        </Link>
        <Link href="/dashboard/orders">
          <Button variant="outline" size="sm">
            View orders
          </Button>
        </Link>
      </div>
    </div>
  );
}
