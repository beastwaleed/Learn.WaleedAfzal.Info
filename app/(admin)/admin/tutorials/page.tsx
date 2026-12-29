import Link from "next/link";
import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Tutorial } from "@/models/Tutorial";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { deleteTutorial, setTutorialStatus } from "./actions";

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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Tutorials & Blog
          </h1>
          <p className="text-sm text-slate-600">
            Publish free educational articles and programming tutorials.
          </p>
        </div>
        <Link href="/admin/tutorials/new">
          <Button variant="primary" size="sm">
            New tutorial
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Tutorials ({tutorials.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {tutorials.length === 0 ? (
            <p className="text-sm text-slate-500">No tutorials created yet.</p>
          ) : (
            <div className="divide-y divide-slate-200">
              {tutorials.map((t) => (
                <div
                  key={t._id.toString()}
                  className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">{t.title}</p>
                    <p className="text-xs text-slate-500">/{t.slug}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={t.status === "published" ? "success" : "default"}>
                      {t.status}
                    </Badge>
                    <Link href={`/admin/tutorials/${t._id.toString()}/edit`}>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </Link>
                    <form action={setTutorialStatus}>
                      <input type="hidden" name="id" value={t._id.toString()} />
                      <input
                        type="hidden"
                        name="status"
                        value={t.status === "published" ? "draft" : "published"}
                      />
                      <Button type="submit" variant="secondary" size="sm">
                        {t.status === "published" ? "Unpublish" : "Publish"}
                      </Button>
                    </form>
                    <form action={deleteTutorial}>
                      <input type="hidden" name="id" value={t._id.toString()} />
                      <Button type="submit" variant="destructive" size="sm">
                        Delete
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
