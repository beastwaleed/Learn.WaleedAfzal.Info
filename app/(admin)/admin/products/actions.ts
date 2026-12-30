"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Product } from "@/models/Product";
import { AuditLog } from "@/models/AuditLog";
import { putFile, deleteFile, makeStorageKey } from "@/lib/storage";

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

const ALLOWED_PRODUCT_MIME: Record<string, string> = {
  "application/pdf": ".pdf",
  "application/zip": ".zip",
  "application/x-zip-compressed": ".zip",
  "application/msword": ".doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
  "text/plain": ".txt",
};

const MAX_PRODUCT_FILE_SIZE = 25 * 1024 * 1024; // 25 MB

export async function uploadProductFile(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing product id");
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Please choose a file to upload");
  }
  const ext = ALLOWED_PRODUCT_MIME[file.type];
  if (!ext) {
    throw new Error("Only PDF, ZIP, DOC, DOCX, or TXT files are allowed");
  }
  if (file.size > MAX_PRODUCT_FILE_SIZE) {
    throw new Error("File size must be 25 MB or less");
  }

  await connectDB();
  const product = await Product.findById(id);
  if (!product) throw new Error("Product not found");

  // Remove previous file if any
  if (product.privateFileKey) {
    await deleteFile(product.privateFileKey);
  }

  const key = makeStorageKey(`products/${id}`, file.name || `file${ext}`);
  const buffer = Buffer.from(await file.arrayBuffer());
  await putFile(key, buffer, file.type);

  product.privateFileKey = key;
  await product.save();

  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "product.file.upload",
    targetType: "Product",
    targetId: id,
    metadata: { key, size: file.size },
  });
  revalidatePath(`/admin/products/${id}/edit`);
  revalidatePath("/admin/products");
}

export async function removeProductFile(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing product id");
  await connectDB();
  const product = await Product.findById(id);
  if (!product) throw new Error("Product not found");
  if (product.privateFileKey) {
    await deleteFile(product.privateFileKey);
    product.privateFileKey = undefined;
    await product.save();
  }
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "product.file.remove",
    targetType: "Product",
    targetId: id,
    metadata: {},
  });
  revalidatePath(`/admin/products/${id}/edit`);
  revalidatePath("/admin/products");
}
