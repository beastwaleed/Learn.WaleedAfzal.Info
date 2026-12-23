import { requireAuth } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Entitlement } from "@/models/Entitlement";
import "@/models/Product";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function CustomerCoursesPage() {
  const user = await requireAuth();

  const entitlements = process.env.MONGODB_URI
    ? await (async () => {
        await connectDB();
        return Entitlement.find({ customerId: user.id, isActive: true })
          .populate("productId")
          .sort({ grantedAt: -1 })
          .lean();
      })()
    : [];

  const courses = entitlements.filter((e) => {
    const p = e.productId as unknown as { type?: string } | null;
    return p?.type === "course";
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          My Courses
        </h1>
        <p className="text-sm text-slate-600">
          Watch recorded lessons and track your progress.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Enrolled Courses ({courses.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {courses.length === 0 ? (
            <p className="text-sm text-slate-500">
              You are not enrolled in any courses yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-200">
              {courses.map((e) => {
                const product = e.productId as unknown as {
                  _id: { toString(): string };
                  title: string;
                };
                return (
                  <div key={e._id.toString()} className="py-3">
                    <p className="text-sm font-medium text-slate-900">
                      {product.title}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
