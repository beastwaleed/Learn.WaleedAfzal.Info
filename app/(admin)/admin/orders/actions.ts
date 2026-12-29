"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Order } from "@/models/Order";
import { AuditLog } from "@/models/AuditLog";

async function requireAdminUser() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "super_admin")) {
    throw new Error("Forbidden");
  }
  return user;
}

export async function updateOrderStatus(formData: FormData) {
  const user = await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  const allowed = [
    "awaiting_payment",
    "under_review",
    "paid",
    "rejected",
    "expired",
    "refunded",
    "cancelled",
  ];
  if (!id || !allowed.includes(status)) throw new Error("Invalid request");

  await connectDB();
  const update: Record<string, unknown> = { status };
  if (status === "paid") update.paidAt = new Date();
  const order = await Order.findByIdAndUpdate(id, update, { new: true });
  if (!order) throw new Error("Order not found");

  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "order.status",
    targetType: "Order",
    targetId: id,
    metadata: { orderNumber: order.orderNumber, status },
  });
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
}
