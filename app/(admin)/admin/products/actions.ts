"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Product } from "@/models/Product";
import { AuditLog } from "@/models/AuditLog";
import { putFile, deleteFile, makeStorageKey, getFile } from "@/lib/storage";
import { PDFDocument } from "pdf-lib";

function parseList(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parsePageNumbers(value: string): number[] {
  if (!value) return [];
  const out = new Set<number>();
  for (const part of value.split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (trimmed.includes("-")) {
      const [a, b] = trimmed.split("-").map((x) => Number(x.trim()));
      if (Number.isFinite(a) && Number.isFinite(b)) {
        const start = Math.max(1, Math.min(a, b));
        const end = Math.max(a, b);
        for (let i = start; i <= end; i++) out.add(i);
      }
    } else {
      const n = Number(trimmed);
      if (Number.isFinite(n) && n > 0) out.add(Math.floor(n));
    }
  }
  return Array.from(out).sort((a, b) => a - b);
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
  const hasPreviewPages = formData.has("previewPages");
  const previewPageNumbers = hasPreviewPages
    ? parsePageNumbers(String(formData.get("previewPages") ?? ""))
    : undefined;
  const hasThumbnailUrl = formData.has("thumbnailUrl");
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
    previewPageNumbers,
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
  redirect(`/admin/products/${product._id.toString()}/edit`);
}

export async function updateProduct(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing product id");
  await connectDB();
  const data = readProduct(formData);
  for (const k of Object.keys(data)) {
    if ((data as any)[k] === undefined) delete (data as any)[k];
  }
  const product = await Product.findByIdAndUpdate(id, data as any, { new: true }).select("+privateFileKey +previewFileKey +thumbnailKey");
  if (!product) throw new Error("Product not found");
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "product.update",
    targetType: "Product",
    targetId: product._id.toString(),
    metadata: { title: product.title, slug: product.slug },
  });
  // Regenerate preview PDF if pages were specified and a paid file exists.
  if (product.previewPageNumbers && product.previewPageNumbers.length > 0 && product.privateFileKey) {
    await regeneratePreviewForProduct(product);
  } else if (product.previewFileKey && (!product.previewPageNumbers || product.previewPageNumbers.length === 0)) {
    // Pages cleared: remove old preview.
    await deleteFile(product.previewFileKey);
    product.previewFileKey = "";
    await product.save();
  }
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

async function regeneratePreviewForProduct(product: any) {
  if (!product.privateFileKey) return;
  if (!product.previewPageNumbers || product.previewPageNumbers.length === 0) return;
  const buffer = await getFile(product.privateFileKey);
  if (!buffer) return;
  let src;
  try {
    src = await PDFDocument.load(buffer);
  } catch {
    return;
  }
  const total = src.getPageCount();
  product.pageCount = total;
  const pages = product.previewPageNumbers.filter((n: number) => n >= 1 && n <= total);
  if (pages.length === 0) return;
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, pages.map((n: number) => n - 1));
  copied.forEach((p) => out.addPage(p));
  // Add one extra "locked" teaser page so viewers see there is more to read.
  try {
    const firstSize = src.getPage(0).getSize();
    const locked = out.addPage([firstSize.width, firstSize.height]);
    locked.drawText("Preview ends here", { x: 50, y: firstSize.height / 2 + 40, size: 22 });
    locked.drawText(`You read ${pages.length} of ${total} pages.`, { x: 50, y: firstSize.height / 2, size: 14 });
    locked.drawText("Purchase the full version to unlock every page.", { x: 50, y: firstSize.height / 2 - 30, size: 14 });
  } catch {
    // ignore if adding teaser page fails
  }
  const bytes = await out.save();
  if (product.previewFileKey) {
    await deleteFile(product.previewFileKey);
  }
  const key = makeStorageKey(`previews/${product._id}`, `${product.slug || "product"}-preview.pdf`);
  await putFile(key, Buffer.from(bytes), "application/pdf");
  product.previewFileKey = key;
  await product.save();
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

export async function uploadProductFile(
  _prev: { ok: boolean; message: string } | null,
  formData: FormData
): Promise<{ ok: boolean; message: string }> {
  try {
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
    const product = await Product.findById(id).select("+privateFileKey +previewFileKey");
    if (!product) throw new Error("Product not found");

    if (product.privateFileKey) {
      await deleteFile(product.privateFileKey);
    }

    const key = makeStorageKey(`products/${id}`, file.name || `file${ext}`);
    const buffer = Buffer.from(await file.arrayBuffer());
    await putFile(key, buffer, file.type);

    product.privateFileKey = key;
    if (file.type === "application/pdf") {
      try {
        const src = await PDFDocument.load(buffer);
        product.pageCount = src.getPageCount();
      } catch {
        product.pageCount = 0;
      }
    }
    await product.save();

    if (product.previewPageNumbers && product.previewPageNumbers.length > 0) {
      await regeneratePreviewForProduct(product);
    }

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
    return { ok: true, message: "File uploaded successfully." };
  } catch (err: any) {
    return { ok: false, message: err?.message || "Upload failed." };
  }
}

export async function removeProductFile(
  _prev: { ok: boolean; message: string } | null,
  formData: FormData
): Promise<{ ok: boolean; message: string }> {
  try {
    const user = await requireAdminUser();
    const id = String(formData.get("id") ?? "");
    if (!id) throw new Error("Missing product id");
    await connectDB();
    const product = await Product.findById(id).select("+privateFileKey");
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
    return { ok: true, message: "File removed." };
  } catch (err: any) {
    return { ok: false, message: err?.message || "Could not remove file." };
  }
}

const ALLOWED_THUMBNAIL_MIME: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

const MAX_THUMBNAIL_SIZE = 5 * 1024 * 1024; // 5 MB

export async function uploadProductThumbnail(
  _prev: { ok: boolean; message: string } | null,
  formData: FormData
): Promise<{ ok: boolean; message: string }> {
  try {
    const user = await requireAdminUser();
    const id = String(formData.get("id") ?? "");
    if (!id) throw new Error("Missing product id");
    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) {
      throw new Error("Please choose an image to upload");
    }
    const ext = ALLOWED_THUMBNAIL_MIME[file.type];
    if (!ext) throw new Error("Only JPG, PNG, WebP, or GIF images are allowed");
    if (file.size > MAX_THUMBNAIL_SIZE) {
      throw new Error("Image size must be 5 MB or less");
    }

    await connectDB();
    const product = await Product.findById(id).select("+thumbnailKey");
    if (!product) throw new Error("Product not found");

    if (product.thumbnailKey) {
      await deleteFile(product.thumbnailKey);
    }

    const key = makeStorageKey(`thumbnails/${id}`, file.name || `image${ext}`);
    const buffer = Buffer.from(await file.arrayBuffer());
    await putFile(key, buffer, file.type);

    product.thumbnailKey = key;
    product.thumbnailUrl = `/api/media/product-thumbnail/${id}?v=${Date.now()}`;
    await product.save();

    await AuditLog.create({
      actorId: user.id,
      actorRole: user.role,
      action: "product.thumbnail.upload",
      targetType: "Product",
      targetId: id,
      metadata: { key, size: file.size },
    });
    revalidatePath(`/admin/products/${id}/edit`);
    revalidatePath("/admin/products");
    return { ok: true, message: "Thumbnail uploaded successfully." };
  } catch (err: any) {
    return { ok: false, message: err?.message || "Upload failed." };
  }
}

export async function removeProductThumbnail(
  _prev: { ok: boolean; message: string } | null,
  formData: FormData
): Promise<{ ok: boolean; message: string }> {
  try {
    const user = await requireAdminUser();
    const id = String(formData.get("id") ?? "");
    if (!id) throw new Error("Missing product id");
    await connectDB();
    const product = await Product.findById(id).select("+thumbnailKey");
    if (!product) throw new Error("Product not found");
    if (product.thumbnailKey) {
      await deleteFile(product.thumbnailKey);
      product.thumbnailKey = "";
    }
    product.thumbnailUrl = "";
    await product.save();
    await AuditLog.create({
      actorId: user.id,
      actorRole: user.role,
      action: "product.thumbnail.remove",
      targetType: "Product",
      targetId: id,
      metadata: {},
    });
    revalidatePath(`/admin/products/${id}/edit`);
    revalidatePath("/admin/products");
    return { ok: true, message: "Thumbnail removed." };
  } catch (err: any) {
    return { ok: false, message: err?.message || "Could not remove thumbnail." };
  }
}

export async function regenerateProductPreview(
  _prev: { ok: boolean; message: string } | null,
  formData: FormData
): Promise<{ ok: boolean; message: string }> {
  try {
    const user = await requireAdminUser();
    const id = String(formData.get("id") ?? "");
    if (!id) throw new Error("Missing product id");
    const pages = parsePageNumbers(String(formData.get("previewPages") ?? ""));
    await connectDB();
    const product = await Product.findById(id).select("+privateFileKey +previewFileKey");
    if (!product) throw new Error("Product not found");
    if (!product.privateFileKey) {
      throw new Error("Upload the paid PDF file first, then choose preview pages.");
    }
    product.previewPageNumbers = pages;
    if (pages.length === 0) {
      if (product.previewFileKey) {
        await deleteFile(product.previewFileKey);
        product.previewFileKey = "";
      }
      await product.save();
      revalidatePath(`/admin/products/${id}/edit`);
      revalidatePath("/admin/products");
      return { ok: true, message: "Preview removed." };
    }
    await regeneratePreviewForProduct(product);
    if (!product.previewFileKey) {
      throw new Error("Could not create the preview. Make sure the paid file is a PDF and the page numbers are valid.");
    }
    await AuditLog.create({
      actorId: user.id,
      actorRole: user.role,
      action: "product.preview.generate",
      targetType: "Product",
      targetId: id,
      metadata: { pages },
    });
    revalidatePath(`/admin/products/${id}/edit`);
    revalidatePath("/admin/products");
    return { ok: true, message: "Preview generated successfully." };
  } catch (err: any) {
    return { ok: false, message: err?.message || "Could not generate preview." };
  }
}
