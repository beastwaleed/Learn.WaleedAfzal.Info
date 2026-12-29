import Link from "next/link";
import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Course } from "@/models/Course";
import { Product } from "@/models/Product";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createCourse, deleteCourse } from "./actions";

export default async function AdminCoursesPage() {
  await requireAdmin();
  const [courses, courseProducts] = process.env.MONGODB_URI
    ? await (async () => {
        await connectDB();
        const [courseDocs, products] = await Promise.all([
          Course.find().sort({ createdAt: -1 }).lean(),
          Product.find({ type: "course" }).sort({ title: 1 }).lean(),
        ]);
        return [courseDocs, products] as const;
      })()
    : [[], []];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Courses
        </h1>
        <p className="text-sm text-slate-600">
          Create and manage recorded courses.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New course</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createCourse} className="grid grid-cols-1 gap-3">
            <select name="productId" className="h-11 rounded-md border border-ink/20 px-3" required>
              <option value="">Select course product</option>
              {courseProducts.map((p) => (
                <option key={p._id.toString()} value={p._id.toString()}>
                  {p.title}
                </option>
              ))}
            </select>
            <Input name="title" placeholder="Course title" required />
            <Input name="slug" placeholder="slug" />
            <textarea name="description" placeholder="Description" className="min-h-24 rounded-md border border-ink/20 p-3" required />
            <Input name="learningOutcomes" placeholder="Learning outcomes, comma separated" />
            <Input name="durationLabel" placeholder="Duration (e.g. 4 weeks)" />
            <select name="status" className="h-11 rounded-md border border-ink/20 px-3">
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
            <Button type="submit" variant="primary">
              Create course
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Courses ({courses.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {courses.length === 0 ? (
            <p className="text-sm text-slate-500">No courses created yet.</p>
          ) : (
            <div className="divide-y divide-slate-200">
              {courses.map((c) => (
                <div
                  key={c._id.toString()}
                  className="flex items-center justify-between py-3"
                >
                  <div>
                    <Link
                      href={`/admin/courses/${c._id.toString()}`}
                      className="text-sm font-medium text-slate-900 hover:underline"
                    >
                      {c.title}
                    </Link>
                    <p className="text-xs text-slate-500">
                      /{c.slug} · {c.status}
                    </p>
                  </div>
                  <form action={deleteCourse}>
                    <input type="hidden" name="id" value={c._id.toString()} />
                    <Button type="submit" variant="destructive" size="sm">
                      Delete
                    </Button>
                  </form>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
