import { requireAuth } from "@/lib/auth-helpers";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function CustomerDashboardPage() {
  const user = await requireAuth();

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
            <CardTitle className="text-3xl">0</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-slate-500">
            Approved courses appear here
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Library Items</CardDescription>
            <CardTitle className="text-3xl">0</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-slate-500">
            PDFs, cheat sheets, and bundles
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Pending Orders</CardDescription>
            <CardTitle className="text-3xl">0</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-slate-500">
            Awaiting manual verification
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
