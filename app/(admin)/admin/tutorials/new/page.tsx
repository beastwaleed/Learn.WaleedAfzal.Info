import Link from "next/link";
import { requireAdmin } from "@/lib/auth-helpers";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createTutorial } from "../actions";

export default async function NewTutorialPage() {
  await requireAdmin();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900">New Tutorial</h1>
      <Card>
        <CardHeader>
          <CardTitle>Tutorial details</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createTutorial} className="grid grid-cols-1 gap-4">
            <Input name="title" placeholder="Title" required />
            <Input name="slug" placeholder="slug" required />
            <Input name="excerpt" placeholder="Excerpt" required />
            <textarea name="content" placeholder="Content (Markdown/HTML)" className="min-h-48 rounded-md border border-ink/20 p-3" required />
            <Input name="tags" placeholder="Tags, comma separated" />
            <Input name="featuredImage" placeholder="Featured image URL" />
            <Input name="authorName" placeholder="Author name" defaultValue="Waleed Afzal" />
            <select name="status" className="h-11 rounded-md border border-ink/20 px-3">
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
            <div className="flex gap-2">
              <Button type="submit" variant="primary">Create tutorial</Button>
              <Link href="/admin/tutorials"><Button type="button" variant="outline">Cancel</Button></Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
