import Link from "next/link";
import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { connection } from "next/server";
import { Category } from "@/models/Category";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createProduct } from "../actions";

export const instant = false;

export default async function NewProductPage() {
  await connection();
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
          New Product
        </h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Product details</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createProduct} className="grid grid-cols-1 gap-4">
            <Input name="title" placeholder="Title" required />
            <Input name="slug" placeholder="slug" required />
            <select name="type" className="h-11 rounded-md border border-ink/20 px-3" required>
              <option value="notes">Notes</option>
              <option value="course">Course</option>
              <option value="resource">Resource</option>
              <option value="bundle">Bundle</option>
            </select>
            <Input name="shortDescription" placeholder="Short description" required />
            <textarea name="fullDescription" placeholder="Full description" className="min-h-32 rounded-md border border-ink/20 p-3" required />
            <Input name="price" type="number" placeholder="Price" required />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="isFree" /> Free (no payment required)
            </label>
            <Input name="discountedPrice" type="number" placeholder="Discounted price (optional)" />
            <Input name="currency" placeholder="Currency" defaultValue="PKR" />
            <select name="status" className="h-11 rounded-md border border-ink/20 px-3">
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="featured" /> Featured
            </label>
            <Input name="tags" placeholder="Tags, comma separated" />
            <Input name="contents" placeholder="Included items, comma separated" />
            <Input name="thumbnailUrl" placeholder="Thumbnail URL" />
            <select name="category" className="h-11 rounded-md border border-ink/20 px-3">
              <option value="">No category</option>
              {categories.map((c) => (
                <option key={c._id.toString()} value={c._id.toString()}>
                  {c.name}
                </option>
              ))}
            </select>
            <div className="flex gap-2">
              <Button type="submit" variant="primary">
                Create product
              </Button>
              <Link href="/admin/products">
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
