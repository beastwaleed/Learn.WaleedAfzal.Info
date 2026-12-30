import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { Product } from "@/models/Product";
import { Category } from "@/models/Category";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { updateProduct, uploadProductFile, removeProductFile } from "../../actions";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  if (!process.env.MONGODB_URI) notFound();

  await connectDB();
  const [product, categories] = await Promise.all([
    Product.findById(id).select("+privateFileKey").lean(),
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
            <Input name="title" defaultValue={product.title} required />
            <Input name="slug" defaultValue={product.slug} required />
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
            <Input name="shortDescription" defaultValue={product.shortDescription} required />
            <textarea
              name="fullDescription"
              defaultValue={product.fullDescription}
              className="min-h-32 rounded-md border border-ink/20 p-3"
              required
            />
            <Input name="price" type="number" defaultValue={product.price} required />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="isFree" defaultChecked={product.isFree} /> Free (no payment required)
            </label>
            <Input
              name="discountedPrice"
              type="number"
              defaultValue={product.discountedPrice ?? ""}
            />
            <Input name="currency" defaultValue={product.currency ?? "PKR"} />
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
            <Input name="tags" defaultValue={(product.tags ?? []).join(", ")} />
            <Input name="contents" defaultValue={(product.contents ?? []).join(", ")} />
            <Input name="thumbnailUrl" defaultValue={product.thumbnailUrl ?? ""} />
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
          <CardTitle>Paid file (for customers)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {product.privateFileKey ? (
            <p className="text-sm text-slate-700">
              Current file: <span className="font-mono text-xs">{product.privateFileKey}</span>
            </p>
          ) : (
            <p className="text-sm text-slate-500">No file uploaded yet.</p>
          )}
          <form action={uploadProductFile} className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input type="hidden" name="id" value={product._id.toString()} />
            <input
              type="file"
              name="file"
              accept=".pdf,.zip,.doc,.docx,.txt,application/pdf,application/zip"
              className="text-sm"
              required
            />
            <Button type="submit" variant="primary">
              Upload file
            </Button>
          </form>
          {product.privateFileKey ? (
            <form action={removeProductFile}>
              <input type="hidden" name="id" value={product._id.toString()} />
              <Button type="submit" variant="outline">
                Remove file
              </Button>
            </form>
          ) : null}
          <p className="text-xs text-slate-500">
            Uploaded files are stored in cloud storage and given to customers after payment.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
