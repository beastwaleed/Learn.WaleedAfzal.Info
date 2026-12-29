"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Product } from "@/models/Product";
import { AuditLog } from "@/models/AuditLog";

function parseList(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

async function requireAdminUser() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "super_admin")) {
    throw new Error("Forbidden");
  }
  return user;
}

function readProduct(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const type = String(formData.get("type") ?? "notes");
  const shortDescription = String(formData.get("shortDescription") ?? "").trim();
  const fullDescription = String(formData.get("fullDescription") ?? "").trim();
  const isFree = formData.get("isFree") === "on";
  const price = isFree ? 0 : Number(formData.get("price") ?? 0);
  const discountedRaw = String(formData.get("discountedPrice") ?? "").trim();
  const discountedPrice = discountedRaw ? Number(discountedRaw) : null;
  const currency = String(formData.get("currency") ?? "PKR").trim() || "PKR";
  const status = String(formData.get("status") ?? "draft");
  const featured = formData.get("featured") === "on";
  const tags = parseList(formData.get("tags"));
  const contents = parseList(formData.get("contents"));
  const thumbnailUrl = String(formData.get("thumbnailUrl") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();

  if (!title || !slug || !shortDescription || !fullDescription) {
    throw new Error("Title, slug, short description, and full description are required");
  }
  if (!["notes", "course", "resource", "bundle"].includes(type)) {
    throw new Error("Invalid product type");
  }
  if (!["draft", "published", "archived"].includes(status)) {
    throw new Error("Invalid status");
  }
  if (!Number.isFinite(price) || price < 0) throw new Error("Invalid price");
  if (discountedPrice !== null && (!Number.isFinite(discountedPrice) || discountedPrice < 0)) {
    throw new Error("Invalid discounted price");
  }

  return {
    title,
    slug,
    type,
    shortDescription,
    fullDescription,
    price,
    isFree,
    discountedPrice: isFree ? null : discountedPrice,
    currency,
    status,
    featured,
    tags,
    contents,
    thumbnailUrl,
    category: category || undefined,
  };
}

export async function createProduct(formData: FormData) {
  const user = await requireAdminUser();
  await connectDB();
  const data = readProduct(formData);
  const product = await Product.create(data as any);
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "product.create",
    targetType: "Product",
    targetId: product._id.toString(),
    metadata: { title: product.title, slug: product.slug },
  });
  revalidatePath("/admin/products");
  revalidatePath("/admin");
}

export async function updateProduct(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing product id");
  await connectDB();
  const data = readProduct(formData);
  const product = await Product.findByIdAndUpdate(id, data as any, { new: true });
  if (!product) throw new Error("Product not found");
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "product.update",
    targetType: "Product",
    targetId: product._id.toString(),
    metadata: { title: product.title, slug: product.slug },
  });
  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${id}/edit`);
}

export async function deleteProduct(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing product id");
  await connectDB();
  const product = await Product.findByIdAndDelete(id);
  if (!product) throw new Error("Product not found");
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "product.delete",
    targetType: "Product",
    targetId: id,
    metadata: { title: product.title, slug: product.slug },
  });
  revalidatePath("/admin/products");
  revalidatePath("/admin");
}

export async function setProductStatus(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !["draft", "published", "archived"].includes(status)) {
    throw new Error("Invalid request");
  }
  await connectDB();
  const product = await Product.findByIdAndUpdate(id, { status: status as "draft" | "published" | "archived" }, { new: true });
  if (!product) throw new Error("Product not found");
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "product.status",
    targetType: "Product",
    targetId: id,
    metadata: { status },
  });
  revalidatePath("/admin/products");
}
