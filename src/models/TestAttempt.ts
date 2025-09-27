import mongoose, { Schema, Model } from "mongoose";
import { ITestAttempt, IAnswer } from "@/types/testAttempt";

// Answer Schema
const AnswerSchema = new Schema<IAnswer>(
  {
    questionId: { type: Schema.Types.ObjectId, ref: "Question", required: true },
    selectedOptions: [{ type: Schema.Types.ObjectId }], // option _id store hoga
    isCorrect: { type: Boolean, default: false },
  },
  { _id: false }
);

// Main TestAttempt Schema
const TestAttemptSchema = new Schema<ITestAttempt>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    testTemplateId: { type: Schema.Types.ObjectId, ref: "TestTemplate", required: true },

    answers: { type: [AnswerSchema], default: [] },

    score: { type: Number, default: 0 },
    correctCount: { type: Number, default: 0 },
    wrongCount: { type: Number, default: 0 },
    unattemptedCount: { type: Number, default: 0 },

    status: {
      type: String,
      enum: ["in_progress", "completed"],
      default: "completed",
    },
  },
  { timestamps: true }
);

// Indexes for fast queries
TestAttemptSchema.index({ studentId: 1, testTemplateId: 1 });
TestAttemptSchema.index({ status: 1 });

const TestAttempt: Model<ITestAttempt> =
  mongoose.models.TestAttempt ||
  mongoose.model<ITestAttempt>("TestAttempt", TestAttemptSchema);

export default TestAttempt;
