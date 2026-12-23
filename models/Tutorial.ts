import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITutorial extends Document {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  category?: mongoose.Types.ObjectId;
  tags: string[];
  authorName: string;
  status: "draft" | "published";
  publishedAt?: Date | null;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TutorialSchema = new Schema<ITutorial>(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    excerpt: { type: String, required: true, trim: true, maxlength: 320 },
    content: { type: String, required: true },
    featuredImage: { type: String, default: "" },
    category: { type: Schema.Types.ObjectId, ref: "Category", index: true },
    tags: { type: [String], default: [] },
    authorName: { type: String, default: "Waleed Afzal" },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
      index: true,
    },
    publishedAt: { type: Date, default: null },
    seoTitle: { type: String, maxlength: 160 },
    seoDescription: { type: String, maxlength: 320 },
  },
  { timestamps: true }
);

TutorialSchema.index({ status: 1, publishedAt: -1 });

export const Tutorial: Model<ITutorial> =
  mongoose.models.Tutorial ||
  mongoose.model<ITutorial>("Tutorial", TutorialSchema);
