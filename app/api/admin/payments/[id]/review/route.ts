import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Order } from "@/models/Order";
import { PaymentSubmission } from "@/models/PaymentSubmission";
import { Entitlement } from "@/models/Entitlement";
import { AuditLog } from "@/models/AuditLog";

const reviewSchema = z.object({
  action: z.enum(["approve", "reject", "request_info"]),
  rejectionReason: z.string().trim().max(500).optional(),
});

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "super_admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  const body = await req.json();
  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid review action" }, { status: 400 });
  }

  if (
    (parsed.data.action === "reject" ||
      parsed.data.action === "request_info") &&
    !parsed.data.rejectionReason
  ) {
    return NextResponse.json(
      { error: "A reason is required when rejecting or requesting more info" },
      { status: 400 }
    );
  }

  await connectDB();

  const submission = await PaymentSubmission.findById(id);
  if (!submission) {
    return NextResponse.json(
      { error: "Payment submission not found" },
      { status: 404 }
    );
  }

  const order = await Order.findById(submission.orderId);
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  if (parsed.data.action === "approve") {
    // Idempotent approval: safe against repeated clicks
    submission.status = "approved";
    submission.reviewedBy = user.id as unknown as typeof submission.reviewedBy;
    submission.reviewedAt = new Date();
    await submission.save();

    if (order.status !== "paid") {
      order.status = "paid";
      order.paidAt = new Date();
      await order.save();
    }

    // Upsert entitlements so repeated approvals never create duplicates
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

    return NextResponse.json({ message: "Payment approved and access granted" });
  }

  const newSubmissionStatus =
    parsed.data.action === "reject" ? "rejected" : "more_info_requested";
  submission.status = newSubmissionStatus;
  submission.rejectionReason = parsed.data.rejectionReason;
  submission.reviewedBy = user.id as unknown as typeof submission.reviewedBy;
  submission.reviewedAt = new Date();
  await submission.save();

  if (parsed.data.action === "reject") {
    order.status = "rejected";
    await order.save();
  }

  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: `payment.${parsed.data.action}`,
    targetType: "PaymentSubmission",
    targetId: submission._id.toString(),
    metadata: {
      orderNumber: order.orderNumber,
      reason: parsed.data.rejectionReason,
    },
  });

  return NextResponse.json({ message: "Payment review recorded" });
}
