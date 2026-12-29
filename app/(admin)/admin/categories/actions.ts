"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Category } from "@/models/Category";
import { AuditLog } from "@/models/AuditLog";

async function requireAdminUser() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "super_admin")) {
    throw new Error("Forbidden");
  }
  return user;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function createCategory(formData: FormData) {
  const user = await requireAdminUser();
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const type = String(formData.get("type") ?? "both");
  const slug = slugify(String(formData.get("slug") ?? name));
  if (!name || !slug) throw new Error("Name is required");
  if (!["product", "tutorial", "both"].includes(type)) throw new Error("Invalid type");

  await connectDB();
  const category = await Category.create({ name, slug, description, type: type as "product" | "tutorial" | "both" });
  const created = category as { _id: { toString(): string } };
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "category.create",
    targetType: "Category",
    targetId: created._id.toString(),
    metadata: { name, slug },
  });
  revalidatePath("/admin/categories");
}

export async function deleteCategory(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing id");
  await connectDB();
  const category = await Category.findByIdAndDelete(id);
  if (!category) throw new Error("Category not found");
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "category.delete",
    targetType: "Category",
    targetId: id,
    metadata: { name: category.name },
  });
  revalidatePath("/admin/categories");
}
