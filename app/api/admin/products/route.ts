import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Product } from "@/models/Product";
import { AuditLog } from "@/models/AuditLog";

const productSchema = z.object({
  title: z.string().trim().min(3).max(160),
  slug: z.string().trim().min(2).max(160),
  type: z.enum(["notes", "course", "resource", "bundle"]),
  shortDescription: z.string().trim().min(10).max(300),
  fullDescription: z.string().trim().min(10),
  price: z.number().min(0),
  discountedPrice: z.number().min(0).nullable().optional(),
  currency: z.string().default("PKR"),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  featured: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
  contents: z.array(z.string()).default([]),
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "super_admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await connectDB();
  const products = await Product.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json({ products });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "super_admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = productSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid product data" },
      { status: 400 }
    );
  }

  await connectDB();
  const product = await Product.create(parsed.data);

  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "product.create",
    targetType: "Product",
    targetId: product._id.toString(),
    metadata: { title: product.title, slug: product.slug },
  });

  return NextResponse.json({ product }, { status: 201 });
}
