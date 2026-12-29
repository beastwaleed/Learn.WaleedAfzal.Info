"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Course } from "@/models/Course";
import { Module } from "@/models/Module";
import { Lesson } from "@/models/Lesson";
import { Product } from "@/models/Product";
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

export async function createCourse(formData: FormData) {
  const user = await requireAdminUser();
  const productId = String(formData.get("productId") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? title));
  const description = String(formData.get("description") ?? "").trim();
  const learningOutcomes = String(formData.get("learningOutcomes") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const durationLabel = String(formData.get("durationLabel") ?? "").trim();
  const status = String(formData.get("status") ?? "draft");
  if (!productId || !title || !slug || !description) throw new Error("Missing required fields");
  if (!["draft", "published"].includes(status)) throw new Error("Invalid status");

  await connectDB();
  const product = await Product.findById(productId);
  if (!product || product.type !== "course") throw new Error("Course product not found");

  const course = await Course.create({
    productId,
    title,
    slug,
    description,
    learningOutcomes,
    durationLabel,
    status: status as "draft" | "published",
  } as any);
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "course.create",
    targetType: "Course",
    targetId: course._id.toString(),
    metadata: { title, slug },
  });
  revalidatePath("/admin/courses");
}

export async function updateCourse(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing id");
  const title = String(formData.get("title") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? title));
  const description = String(formData.get("description") ?? "").trim();
  const learningOutcomes = String(formData.get("learningOutcomes") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const durationLabel = String(formData.get("durationLabel") ?? "").trim();
  const status = String(formData.get("status") ?? "draft");
  if (!title || !slug || !description) throw new Error("Missing required fields");
  if (!["draft", "published"].includes(status)) throw new Error("Invalid status");

  await connectDB();
  const course = await Course.findByIdAndUpdate(
    id,
    { title, slug, description, learningOutcomes, durationLabel, status: status as "draft" | "published" },
    { new: true }
  );
  if (!course) throw new Error("Course not found");
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "course.update",
    targetType: "Course",
    targetId: id,
    metadata: { title, slug },
  });
  revalidatePath("/admin/courses");
  revalidatePath(`/admin/courses/${id}`);
}

export async function deleteCourse(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing id");
  await connectDB();
  await Module.deleteMany({ courseId: id });
  await Lesson.deleteMany({ courseId: id });
  const course = await Course.findByIdAndDelete(id);
  if (!course) throw new Error("Course not found");
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "course.delete",
    targetType: "Course",
    targetId: id,
    metadata: { title: course.title },
  });
  revalidatePath("/admin/courses");
}

export async function createModule(formData: FormData) {
  const user = await requireAdminUser();
  const courseId = String(formData.get("courseId") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  if (!courseId || !title) throw new Error("Missing required fields");
  await connectDB();
  const count = await Module.countDocuments({ courseId });
  const module = await Module.create({
    courseId,
    title,
    description,
    displayOrder: count,
  });
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "module.create",
    targetType: "Module",
    targetId: module._id.toString(),
    metadata: { courseId, title },
  });
  revalidatePath(`/admin/courses/${courseId}`);
}

export async function deleteModule(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  const courseId = String(formData.get("courseId") ?? "");
  if (!id || !courseId) throw new Error("Missing ids");
  await connectDB();
  await Lesson.deleteMany({ moduleId: id });
  await Module.findByIdAndDelete(id);
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "module.delete",
    targetType: "Module",
    targetId: id,
    metadata: { courseId },
  });
  revalidatePath(`/admin/courses/${courseId}`);
}

export async function createLesson(formData: FormData) {
  const user = await requireAdminUser();
  const courseId = String(formData.get("courseId") ?? "");
  const moduleId = String(formData.get("moduleId") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const videoUrl = String(formData.get("videoUrl") ?? "").trim();
  const isFreePreview = formData.get("isFreePreview") === "on";
  if (!courseId || !moduleId || !title) throw new Error("Missing required fields");

  await connectDB();
  const count = await Lesson.countDocuments({ moduleId });
  const lesson = await Lesson.create({
    courseId,
    moduleId,
    title,
    description,
    videoUrl: videoUrl || undefined,
    displayOrder: count,
    isFreePreview,
  });
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "lesson.create",
    targetType: "Lesson",
    targetId: lesson._id.toString(),
    metadata: { courseId, moduleId, title },
  });
  revalidatePath(`/admin/courses/${courseId}`);
}

export async function deleteLesson(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  const courseId = String(formData.get("courseId") ?? "");
  if (!id || !courseId) throw new Error("Missing ids");
  await connectDB();
  await Lesson.findByIdAndDelete(id);
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "lesson.delete",
    targetType: "Lesson",
    targetId: id,
    metadata: { courseId },
  });
  revalidatePath(`/admin/courses/${courseId}`);
}
