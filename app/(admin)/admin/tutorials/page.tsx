import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Tutorial } from "@/models/Tutorial";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminTutorialsPage() {
  await requireAdmin();

  const tutorials = process.env.MONGODB_URI
    ? await (async () => {
        await connectDB();
        return Tutorial.find().sort({ createdAt: -1 }).lean();
      })()
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Tutorials & Blog
        </h1>
        <p className="text-sm text-slate-600">
          Publish free educational articles and programming tutorials.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Tutorials ({tutorials.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {tutorials.length === 0 ? (
            <p className="text-sm text-slate-500">
              No tutorials created yet.
            </p>
          ) : (
            <div className="divide-y divide-slate-200">
              {tutorials.map((t) => (
                <div
                  key={t._id.toString()}
                  className="flex items-center justify-between py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {t.title}
                    </p>
                    <p className="text-xs text-slate-500">/{t.slug}</p>
                  </div>
                  <Badge
                    variant={t.status === "published" ? "success" : "default"}
                  >
                    {t.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
