import mongoose, { Schema, Document, Model } from "mongoose";

export type PaymentSubmissionStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "more_info_requested";

export interface IPaymentSubmission extends Document {
  orderId: mongoose.Types.ObjectId;
  customerId: mongoose.Types.ObjectId;
  paymentMethod: "meezan_bank" | "easypaisa" | "jazzcash";
  senderName: string;
  transactionRef: string;
  amountTransferred: number;
  transferDate: Date;
  proofFileKey: string;
  status: PaymentSubmissionStatus;
  rejectionReason?: string;
  reviewedBy?: mongoose.Types.ObjectId | null;
  reviewedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const PaymentSubmissionSchema = new Schema<IPaymentSubmission>(
  {
    orderId: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true,
    },
    customerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    paymentMethod: {
      type: String,
      enum: ["meezan_bank", "easypaisa", "jazzcash"],
      required: true,
    },
    senderName: { type: String, required: true, trim: true, maxlength: 120 },
    transactionRef: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
      index: true,
    },
    amountTransferred: { type: Number, required: true, min: 0 },
    transferDate: { type: Date, required: true },
    proofFileKey: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "more_info_requested"],
      default: "pending",
      index: true,
    },
    rejectionReason: { type: String, trim: true, maxlength: 500 },
    reviewedBy: { type: Schema.Types.ObjectId, ref: "User", default: null },
    reviewedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

PaymentSubmissionSchema.index({ status: 1, createdAt: -1 });

export const PaymentSubmission: Model<IPaymentSubmission> =
  mongoose.models.PaymentSubmission ||
  mongoose.model<IPaymentSubmission>(
    "PaymentSubmission",
    PaymentSubmissionSchema
  );
