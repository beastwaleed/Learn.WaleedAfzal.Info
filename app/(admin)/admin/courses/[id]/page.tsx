import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Course } from "@/models/Course";
import { Module } from "@/models/Module";
import { Lesson } from "@/models/Lesson";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  updateCourse,
  deleteCourse,
  createModule,
  deleteModule,
  createLesson,
  deleteLesson,
} from "../actions";

export default async function AdminCourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  if (!process.env.MONGODB_URI) notFound();
  await connectDB();
  const course = await Course.findById(id).lean();
  if (!course) notFound();

  const modules = await Module.find({ courseId: id }).sort({ displayOrder: 1 }).lean();
  const lessons = await Lesson.find({ courseId: id }).sort({ displayOrder: 1 }).lean();
  const lessonsByModule = new Map<string, typeof lessons>();
  for (const lesson of lessons) {
    const key = lesson.moduleId.toString();
    if (!lessonsByModule.has(key)) lessonsByModule.set(key, []);
    lessonsByModule.get(key)!.push(lesson);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {course.title}
        </h1>
        <Link href="/admin/courses" className="text-sm text-cobalt underline">
          Back to courses
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Course details</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={updateCourse} className="grid grid-cols-1 gap-3">
            <input type="hidden" name="id" value={course._id.toString()} />
            <Input name="title" defaultValue={course.title} required />
            <Input name="slug" defaultValue={course.slug} required />
            <textarea
              name="description"
              defaultValue={course.description}
              className="min-h-24 rounded-md border border-ink/20 p-3"
              required
            />
            <Input
              name="learningOutcomes"
              defaultValue={(course.learningOutcomes ?? []).join(", ")}
            />
            <Input name="durationLabel" defaultValue={course.durationLabel ?? ""} />
            <select
              name="status"
              defaultValue={course.status}
              className="h-11 rounded-md border border-ink/20 px-3"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
            <div className="flex gap-2">
              <Button type="submit" variant="primary">
                Save course
              </Button>
            </div>
          </form>
          <form action={deleteCourse} className="mt-3">
            <input type="hidden" name="id" value={course._id.toString()} />
            <Button type="submit" variant="destructive" size="sm">
              Delete course
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Add module</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createModule} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input type="hidden" name="courseId" value={course._id.toString()} />
            <Input name="title" placeholder="Module title" required className="sm:col-span-2" />
            <Input name="description" placeholder="Description" />
            <Button type="submit" variant="primary" className="sm:col-span-3">
              Add module
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {modules.map((module) => (
          <Card key={module._id.toString()}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{module.title}</span>
                <form action={deleteModule}>
                  <input type="hidden" name="id" value={module._id.toString()} />
                  <input type="hidden" name="courseId" value={course._id.toString()} />
                  <Button type="submit" variant="destructive" size="sm">
                    Delete module
                  </Button>
                </form>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <form action={createLesson} className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                <input type="hidden" name="courseId" value={course._id.toString()} />
                <input type="hidden" name="moduleId" value={module._id.toString()} />
                <Input name="title" placeholder="Lesson title" required className="sm:col-span-2" />
                <Input name="videoUrl" placeholder="Video URL" />
                <Input name="description" placeholder="Description" />
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" name="isFreePreview" /> Free preview
                </label>
                <Button type="submit" variant="primary" className="sm:col-span-4">
                  Add lesson
                </Button>
              </form>

              <div className="divide-y divide-slate-200">
                {(lessonsByModule.get(module._id.toString()) ?? []).map((lesson) => (
                  <div
                    key={lesson._id.toString()}
                    className="flex items-center justify-between py-2"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-900">{lesson.title}</p>
                      <p className="text-xs text-slate-500">
                        {lesson.isFreePreview ? "Free preview" : "Paid"} · {lesson.videoUrl ? "Has video" : "No video"}
                      </p>
                    </div>
                    <form action={deleteLesson}>
                      <input type="hidden" name="id" value={lesson._id.toString()} />
                      <input type="hidden" name="courseId" value={course._id.toString()} />
                      <Button type="submit" variant="destructive" size="sm">
                        Delete
                      </Button>
                    </form>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
