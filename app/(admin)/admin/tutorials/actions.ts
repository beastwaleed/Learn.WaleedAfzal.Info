"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Tutorial } from "@/models/Tutorial";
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

function readTutorial(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const status = String(formData.get("status") ?? "draft");
  const tags = parseList(formData.get("tags"));
  const featuredImage = String(formData.get("featuredImage") ?? "").trim();
  const authorName = String(formData.get("authorName") ?? "Waleed Afzal").trim() || "Waleed Afzal";

  if (!title || !slug || !excerpt || !content) {
    throw new Error("Title, slug, excerpt, and content are required");
  }
  if (!["draft", "published"].includes(status)) throw new Error("Invalid status");

  return {
    title,
    slug,
    excerpt,
    content,
    status,
    tags,
    featuredImage,
    authorName,
    publishedAt: status === "published" ? new Date() : null,
  };
}

export async function createTutorial(formData: FormData) {
  const user = await requireAdminUser();
  await connectDB();
  const data = readTutorial(formData);
  const tutorial = await Tutorial.create(data as any);
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "tutorial.create",
    targetType: "Tutorial",
    targetId: tutorial._id.toString(),
    metadata: { title: tutorial.title, slug: tutorial.slug },
  });
  revalidatePath("/admin/tutorials");
}

export async function updateTutorial(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing tutorial id");
  await connectDB();
  const data = readTutorial(formData);
  const tutorial = await Tutorial.findByIdAndUpdate(id, data as any, { new: true });
  if (!tutorial) throw new Error("Tutorial not found");
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "tutorial.update",
    targetType: "Tutorial",
    targetId: id,
    metadata: { title: tutorial.title, slug: tutorial.slug },
  });
  revalidatePath("/admin/tutorials");
  revalidatePath(`/admin/tutorials/${id}/edit`);
}

export async function deleteTutorial(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing tutorial id");
  await connectDB();
  const tutorial = await Tutorial.findByIdAndDelete(id);
  if (!tutorial) throw new Error("Tutorial not found");
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "tutorial.delete",
    targetType: "Tutorial",
    targetId: id,
    metadata: { title: tutorial.title, slug: tutorial.slug },
  });
  revalidatePath("/admin/tutorials");
}

export async function setTutorialStatus(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !["draft", "published"].includes(status)) throw new Error("Invalid request");
  await connectDB();
  const tutorial = await Tutorial.findByIdAndUpdate(
    id,
    { status: status as "draft" | "published", publishedAt: status === "published" ? new Date() : null },
    { new: true }
  );
  if (!tutorial) throw new Error("Tutorial not found");
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "tutorial.status",
    targetType: "Tutorial",
    targetId: id,
    metadata: { status },
  });
  revalidatePath("/admin/tutorials");
}
