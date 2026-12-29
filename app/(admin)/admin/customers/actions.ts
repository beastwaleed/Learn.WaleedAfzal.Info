"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { User } from "@/models/User";
import { AuditLog } from "@/models/AuditLog";

async function requireAdminUser() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "super_admin")) {
    throw new Error("Forbidden");
  }
  return user;
}

export async function setUserRole(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  const role = String(formData.get("role") ?? "");
  if (!id || !["customer", "admin"].includes(role)) throw new Error("Invalid request");
  if (id === user.id) throw new Error("You cannot change your own role");

  await connectDB();
  const updated = await User.findByIdAndUpdate(id, { role }, { new: true });
  if (!updated) throw new Error("User not found");
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "user.role",
    targetType: "User",
    targetId: id,
    metadata: { role },
  });
  revalidatePath("/admin/customers");
}

export async function toggleUserActive(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  if (!id || id === user.id) throw new Error("Invalid request");
  await connectDB();
  const existing = await User.findById(id);
  if (!existing) throw new Error("User not found");
  existing.isActive = !existing.isActive;
  await existing.save();
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "user.active",
    targetType: "User",
    targetId: id,
    metadata: { isActive: existing.isActive },
  });
  revalidatePath("/admin/customers");
}
