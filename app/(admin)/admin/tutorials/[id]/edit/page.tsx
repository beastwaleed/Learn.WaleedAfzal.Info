import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Tutorial } from "@/models/Tutorial";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { updateTutorial } from "../../actions";

export default async function EditTutorialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  if (!process.env.MONGODB_URI) notFound();
  await connectDB();
  const tutorial = await Tutorial.findById(id).lean();
  if (!tutorial) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900">Edit Tutorial</h1>
      <Card>
        <CardHeader>
          <CardTitle>{tutorial.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={updateTutorial} className="grid grid-cols-1 gap-4">
            <input type="hidden" name="id" value={tutorial._id.toString()} />
            <Input name="title" defaultValue={tutorial.title} required />
            <Input name="slug" defaultValue={tutorial.slug} required />
            <Input name="excerpt" defaultValue={tutorial.excerpt} required />
            <textarea
              name="content"
              defaultValue={tutorial.content}
              className="min-h-48 rounded-md border border-ink/20 p-3"
              required
            />
            <Input name="tags" defaultValue={(tutorial.tags ?? []).join(", ")} />
            <Input name="featuredImage" defaultValue={tutorial.featuredImage ?? ""} />
            <Input name="authorName" defaultValue={tutorial.authorName ?? "Waleed Afzal"} />
            <select
              name="status"
              defaultValue={tutorial.status}
              className="h-11 rounded-md border border-ink/20 px-3"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
            <div className="flex gap-2">
              <Button type="submit" variant="primary">Save changes</Button>
              <Link href="/admin/tutorials"><Button type="button" variant="outline">Back</Button></Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
