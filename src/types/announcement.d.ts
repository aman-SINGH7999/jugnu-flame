import { Document, Types } from "mongoose";

export interface INotification extends Document {
  title: string;
  message: string;
  createdBy: Types.ObjectId;          // admin/teacher
  targetRoles: ("student" | "teacher" | "admin")[]; 
  targetUsers?: Types.ObjectId[];     // optional specific users
  date?: Date;                 // agar future me bhejna ho
  createdAt?: Date;
  updatedAt?: Date;
}
