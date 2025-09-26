import { Document, Types } from "mongoose";

export interface IQuestionOption {
  text: string;
  imageUrl?: string; 
  isCorrect: boolean;
}

export interface IQuestion extends Document {
  subjectId: Types.ObjectId;    // Reference Subject
  createdBy?: Types.ObjectId;   // Teacher/Admin ID

  text: string;
  image?: string;               // Question image (optional)
  options: IQuestionOption[];   // MCQ options

  answerType: "single" | "multiple"; // specify if one or multiple correct answers

  difficulty?: "easy" | "medium" | "hard";
  tags?: string[];
  explanation?: string;         
  attachments?: string; 
  
  isAI?: boolean;

  createdAt?: Date;
  updatedAt?: Date;
}
