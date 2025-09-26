import { Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "student" | "teacher" | "admin";

  profile?: {
    avatar?: string;
    phone?: string;
    dob?: Date;
    gender?: "male" | "female" | "other";
    address?: string;
  };

  // Student only
  academic?: {
    class?: string;
    rollNo?: string;
    enrollmentNo?: string;
    schoolOrCollege?: string;
  };

  // Teacher only
  teacherInfo?: {
    subjects?: string[];
    qualification?: string;
    experience?: number; // years
    schoolOrCollege?: string;
  };

  // Admin only
  adminInfo?: {
    accessLevel?: number; // 1 = super admin, 2 = moderator
    permissions?: string[]; // e.g. ["manageUsers", ""]
  };
  
  createdAt?: Date;
  updatedAt?: Date;
}
