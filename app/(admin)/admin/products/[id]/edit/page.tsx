import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { connection } from "next/server";
import { Product } from "@/models/Product";
import { Category } from "@/models/Category";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { updateProduct } from "../../actions";
import { MediaManager } from "./MediaManager";

export const instant = false;

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  await requireAdmin();
  const { id } = await params;
  if (!process.env.MONGODB_URI) notFound();

  await connectDB();
  const [product, categories] = await Promise.all([
    Product.findById(id).select("+privateFileKey +thumbnailKey +previewFileKey").lean(),
    Category.find().sort({ displayOrder: 1, name: 1 }).lean(),
  ]);
  if (!product) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Edit Product
        </h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{product.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={updateProduct} className="grid grid-cols-1 gap-4">
            <input type="hidden" name="id" value={product._id.toString()} />
            <Input name="title" defaultValue={product.title} placeholder="Title" required />
            <Input name="slug" defaultValue={product.slug} placeholder="slug" required />
            <select
              name="type"
              defaultValue={product.type}
              className="h-11 rounded-md border border-ink/20 px-3"
              required
            >
              <option value="notes">Notes</option>
              <option value="course">Course</option>
              <option value="resource">Resource</option>
              <option value="bundle">Bundle</option>
            </select>
            <Input name="shortDescription" defaultValue={product.shortDescription} placeholder="Short description" required />
            <textarea
              name="fullDescription"
              defaultValue={product.fullDescription}
              placeholder="Full description"
              className="min-h-32 rounded-md border border-ink/20 p-3"
              required
            />
            <Input name="price" type="number" defaultValue={product.price} placeholder="Price" required />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="isFree" defaultChecked={product.isFree} /> Free (no payment required)
            </label>
            <Input
              name="discountedPrice"
              type="number"
              defaultValue={product.discountedPrice ?? ""}
              placeholder="Discounted price (optional)"
            />
            <Input name="currency" defaultValue={product.currency ?? "PKR"} placeholder="Currency" />
            <select
              name="status"
              defaultValue={product.status}
              className="h-11 rounded-md border border-ink/20 px-3"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="featured" defaultChecked={product.featured} /> Featured
            </label>
            <Input name="tags" defaultValue={(product.tags ?? []).join(", ")} placeholder="Tags, comma separated" />
            <Input name="contents" defaultValue={(product.contents ?? []).join(", ")} placeholder="Included items, comma separated" />
            <Input name="thumbnailUrl" defaultValue={product.thumbnailUrl ?? ""} placeholder="Thumbnail URL (optional)" />
            <select
              name="category"
              defaultValue={product.category?.toString() ?? ""}
              className="h-11 rounded-md border border-ink/20 px-3"
            >
              <option value="">No category</option>
              {categories.map((c) => (
                <option key={c._id.toString()} value={c._id.toString()}>
                  {c.name}
                </option>
              ))}
            </select>
            <div className="flex gap-2">
              <Button type="submit" variant="primary">
                Save changes
              </Button>
              <Link href="/admin/products">
                <Button type="button" variant="outline">
                  Back
                </Button>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Media &amp; files</CardTitle>
        </CardHeader>
        <CardContent>
          <MediaManager
            productId={product._id.toString()}
            hasThumbnail={!!product.thumbnailKey}
            thumbnailUrl={product.thumbnailUrl || undefined}
            hasPrivateFile={!!product.privateFileKey}
            privateFileKey={product.privateFileKey}
            previewPages={product.previewPageNumbers ?? []}
            hasPreview={!!product.previewFileKey}
          />
        </CardContent>
      </Card>
    </div>
  );
}
