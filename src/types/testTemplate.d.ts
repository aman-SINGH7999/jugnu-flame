import { Document, Types } from "mongoose";

export interface ITestTemplate extends Document {
  title: string;
  description?: string;
  createdBy: Types.ObjectId;   // Teacher/Admin ka reference

  categoryId?: Types.ObjectId;
  subjectId?: Types.ObjectId;

  totalMarks: number;
  durationMinutes: number;

  questions: Types.ObjectId[]; // Question IDs ka array
  questionCount: number;

  marksPerQuestion: number;    // uniform marks per question
  negativePerQuestion?: number;

  passingMarks: number;        // pass/fail decide karne ke liye
  isActive: boolean;           // publish/unpublish

  resultPublishDate?: Date;

  createdAt?: Date;
  updatedAt?: Date;
}
