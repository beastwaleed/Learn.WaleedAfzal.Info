import { NextResponse } from "next/server";
import crypto from "crypto";
import path from "path";
import fs from "fs/promises";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Order } from "@/models/Order";
import { PaymentSubmission } from "@/models/PaymentSubmission";

const ALLOWED_MIME_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "application/pdf": ".pdf",
};

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const submitSchema = z.object({
  orderId: z.string().min(1),
  paymentMethod: z.enum(["meezan_bank", "easypaisa", "jazzcash"]),
  senderName: z.string().trim().min(2).max(120),
  transactionRef: z.string().trim().min(3).max(120),
  amountTransferred: z.coerce.number().positive(),
  transferDate: z.string().min(1),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("proof");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Payment proof file is required" },
      { status: 400 }
    );
  }

  const ext = ALLOWED_MIME_TYPES[file.type];
  if (!ext) {
    return NextResponse.json(
      { error: "Only JPG, PNG, WEBP, or PDF files are allowed" },
      { status: 400 }
    );
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: "File size must be 5 MB or less" },
      { status: 400 }
    );
  }

  const parsed = submitSchema.safeParse({
    orderId: formData.get("orderId"),
    paymentMethod: formData.get("paymentMethod"),
    senderName: formData.get("senderName"),
    transactionRef: formData.get("transactionRef"),
    amountTransferred: formData.get("amountTransferred"),
    transferDate: formData.get("transferDate"),
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid payment details" },
      { status: 400 }
    );
  }

  await connectDB();

  const order = await Order.findOne({
    _id: parsed.data.orderId,
    customerId: user.id,
  });

  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  if (order.status === "paid") {
    return NextResponse.json(
      { error: "Order is already paid" },
      { status: 400 }
    );
  }

  // Save proof to private storage directory (never inside public/)
  const baseStorage =
    process.env.PRIVATE_STORAGE_PATH ||
    path.join(process.cwd(), "storage", "private");
  const proofsDir = path.join(baseStorage, "proofs");
  await fs.mkdir(proofsDir, { recursive: true });

  const fileName = `${crypto.randomUUID()}${ext}`;
  const fullPath = path.join(proofsDir, fileName);
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(fullPath, buffer);

  const submission = await PaymentSubmission.create({
    orderId: order._id,
    customerId: user.id,
    paymentMethod: parsed.data.paymentMethod,
    senderName: parsed.data.senderName,
    transactionRef: parsed.data.transactionRef,
    amountTransferred: parsed.data.amountTransferred,
    transferDate: new Date(parsed.data.transferDate),
    proofFileKey: `proofs/${fileName}`,
    status: "pending",
  });

  order.paymentMethod = parsed.data.paymentMethod;
  order.status = "under_review";
  await order.save();

  return NextResponse.json(
    {
      message: "Payment submitted — awaiting verification",
      submissionId: submission._id.toString(),
    },
    { status: 201 }
  );
}
