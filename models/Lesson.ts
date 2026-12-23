import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILesson extends Document {
  courseId: mongoose.Types.ObjectId;
  moduleId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  videoUrl?: string;
  supplementaryFileKey?: string;
  displayOrder: number;
  isFreePreview: boolean;
}

const LessonSchema = new Schema<ILesson>(
  {
    courseId: {
      type: Schema.Types.ObjectId,
      ref: "Course",
      required: true,
      index: true,
    },
    moduleId: {
      type: Schema.Types.ObjectId,
      ref: "Module",
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    description: { type: String, default: "" },
    videoUrl: { type: String, select: false },
    supplementaryFileKey: { type: String, select: false },
    displayOrder: { type: Number, default: 0 },
    isFreePreview: { type: Boolean, default: false },
  },
  { timestamps: true }
);

LessonSchema.index({ moduleId: 1, displayOrder: 1 });

export const Lesson: Model<ILesson> =
  mongoose.models.Lesson || mongoose.model<ILesson>("Lesson", LessonSchema);
