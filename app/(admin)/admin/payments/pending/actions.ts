"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Order } from "@/models/Order";
import { PaymentSubmission } from "@/models/PaymentSubmission";
import { Entitlement } from "@/models/Entitlement";
import { AuditLog } from "@/models/AuditLog";

export async function reviewPayment(formData: FormData) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "super_admin")) {
    throw new Error("Forbidden");
  }

  const id = String(formData.get("id") ?? "");
  const action = String(formData.get("action") ?? "");
  const rejectionReason = String(formData.get("rejectionReason") ?? "").trim();

  if (!id || !["approve", "reject", "request_info"].includes(action)) {
    throw new Error("Invalid review request");
  }

  if ((action === "reject" || action === "request_info") && !rejectionReason) {
    throw new Error("A reason is required");
  }

  await connectDB();
  const submission = await PaymentSubmission.findById(id);
  if (!submission) throw new Error("Submission not found");

  const order = await Order.findById(submission.orderId);
  if (!order) throw new Error("Order not found");

  if (action === "approve") {
    submission.status = "approved";
    submission.reviewedBy = user.id as unknown as typeof submission.reviewedBy;
    submission.reviewedAt = new Date();
    submission.rejectionReason = undefined;
    await submission.save();

    if (order.status !== "paid") {
      order.status = "paid";
      order.paidAt = new Date();
      await order.save();
    }

    for (const item of order.items) {
      await Entitlement.findOneAndUpdate(
        { customerId: order.customerId, productId: item.productId },
        {
          $setOnInsert: {
            customerId: order.customerId,
            productId: item.productId,
            orderId: order._id,
            grantedAt: new Date(),
            isActive: true,
          },
        },
        { upsert: true, new: true }
      );
    }

    await AuditLog.create({
      actorId: user.id,
      actorRole: user.role,
      action: "payment.approve",
      targetType: "PaymentSubmission",
      targetId: submission._id.toString(),
      metadata: { orderNumber: order.orderNumber },
    });
  } else {
    const status = action === "reject" ? "rejected" : "more_info_requested";
    submission.status = status;
    submission.rejectionReason = rejectionReason;
    submission.reviewedBy = user.id as unknown as typeof submission.reviewedBy;
    submission.reviewedAt = new Date();
    await submission.save();

    if (action === "reject") {
      order.status = "rejected";
      await order.save();
    }

    await AuditLog.create({
      actorId: user.id,
      actorRole: user.role,
      action: `payment.${action}`,
      targetType: "PaymentSubmission",
      targetId: submission._id.toString(),
      metadata: { orderNumber: order.orderNumber, reason: rejectionReason },
    });
  }

  revalidatePath("/admin/payments/pending");
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
}
