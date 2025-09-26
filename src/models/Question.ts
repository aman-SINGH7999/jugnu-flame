import mongoose, { Schema, Model } from "mongoose";
import { IQuestion, IQuestionOption } from "@/types/question";

// Option Schema
const OptionSchema = new Schema<IQuestionOption>(
  {
    text: { type: String, required: true },
    imageUrl: String,
    isCorrect: { type: Boolean, required: true, default: false },
  },
  { _id: true }
);

// Main Question Schema
const QuestionSchema = new Schema<IQuestion>(
  {
    subjectId: { type: Schema.Types.ObjectId, ref: "Subject", required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },

    text: { type: String, required: true },
    image: String,
    options: { type: [OptionSchema], required: true },

    answerType: { 
      type: String, 
      enum: ["single", "multiple"], 
      required: true, 
      default: "single" 
    },

    difficulty: { type: String, enum: ["easy", "medium", "hard"], default: "medium" },
    tags: [String],
    explanation: String,
    attachments: String,

    isAI: { type: Boolean, default: false },

  },
  { timestamps: true }
);

// Indexes for faster queries
QuestionSchema.index({ subjectId: 1 });
QuestionSchema.index({ tags: 1 });

// Model
const Question: Model<IQuestion> =
  mongoose.models.Question || mongoose.model<IQuestion>("Question", QuestionSchema);

export default Question;
