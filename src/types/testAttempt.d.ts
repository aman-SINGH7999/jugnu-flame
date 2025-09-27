import { Document, Types } from "mongoose";

export interface IAnswer {
  questionId: Types.ObjectId;        // Reference to Question
  selectedOptions: Types.ObjectId[]; // Selected option IDs
  isCorrect: boolean;                // Evaluated after checking
}

export interface ITestAttempt extends Document {
  studentId: Types.ObjectId;       // Student reference
  testTemplateId: Types.ObjectId;  // Test reference

  answers: IAnswer[];              // All answers given by student

  score: number;                   // Total score
  correctCount: number;            // Correct answers count
  wrongCount: number;              // Wrong answers count
  unattemptedCount: number;        // Not answered count

  status: "in_progress" | "completed"; // Attempt status

  createdAt?: Date;
  updatedAt?: Date;
}
