import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICourse extends Document {
  productId: mongoose.Types.ObjectId;
  title: string;
  slug: string;
  description: string;
  learningOutcomes: string[];
  durationLabel?: string;
  status: "draft" | "published";
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      unique: true,
      index: true,
    },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    description: { type: String, required: true },
    learningOutcomes: { type: [String], default: [] },
    durationLabel: { type: String, default: "" },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
      index: true,
    },
  },
  { timestamps: true }
);

export const Course: Model<ICourse> =
  mongoose.models.Course || mongoose.model<ICourse>("Course", CourseSchema);
