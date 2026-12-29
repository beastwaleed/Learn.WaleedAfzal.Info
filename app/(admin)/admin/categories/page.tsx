import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Category } from "@/models/Category";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createCategory, deleteCategory } from "./actions";

export default async function AdminCategoriesPage() {
  await requireAdmin();
  const categories = process.env.MONGODB_URI
    ? await (async () => {
        await connectDB();
        return Category.find().sort({ displayOrder: 1, name: 1 }).lean();
      })()
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Categories
        </h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New category</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createCategory} className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <Input name="name" placeholder="Name" required />
            <Input name="slug" placeholder="slug (optional)" />
            <select name="type" className="h-11 rounded-md border border-ink/20 px-3">
              <option value="both">Both</option>
              <option value="product">Product</option>
              <option value="tutorial">Tutorial</option>
            </select>
            <Input name="description" placeholder="Description" />
            <Button type="submit" variant="primary" className="sm:col-span-4">
              Create category
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Categories ({categories.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {categories.length === 0 ? (
            <p className="text-sm text-slate-500">No categories yet.</p>
          ) : (
            <div className="divide-y divide-slate-200">
              {categories.map((c) => (
                <div
                  key={c._id.toString()}
                  className="flex items-center justify-between py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">{c.name}</p>
                    <p className="text-xs text-slate-500">
                      {c.type} · /{c.slug}
                    </p>
                  </div>
                  <form action={deleteCategory}>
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
