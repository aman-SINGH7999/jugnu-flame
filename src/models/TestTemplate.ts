import mongoose, { Schema, Model } from "mongoose";
import { ITestTemplate } from "@/types/testTemplate";

const TestTemplateSchema = new Schema<ITestTemplate>(
  {
    title: { type: String, required: true },
    description: { type: String },

    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },

    categoryId: { type: Schema.Types.ObjectId, ref: "Category" },
    subjectId: { type: Schema.Types.ObjectId, ref: "Subject" },

    totalMarks: { type: Number, required: true },
    durationMinutes: { type: Number, required: true },

    questions: [{ type: Schema.Types.ObjectId, ref: "Question", required: true }],
    questionCount: { type: Number, required: true },

    marksPerQuestion: { type: Number, required: true },
    negativePerQuestion: { type: Number, default: 0 },

    passingMarks: { type: Number, required: true },
    isActive: { type: Boolean, default: true },

    resultPublishDate: Date,

  },
  { timestamps: true }
);

// Custom validation middleware
TestTemplateSchema.pre("validate", function (next) {
  if (!this.categoryId && !this.subjectId) {
    next(new Error("Either categoryId or subjectId must be provided."));
  } else {
    next();
  }
});

// Indexes
TestTemplateSchema.index({ createdBy: 1 });
TestTemplateSchema.index({ isActive: 1 });
TestTemplateSchema.index({ resultPublishDate: 1 });


const TestTemplate: Model<ITestTemplate> =
  mongoose.models.TestTemplate ||
  mongoose.model<ITestTemplate>("TestTemplate", TestTemplateSchema);

export default TestTemplate;
