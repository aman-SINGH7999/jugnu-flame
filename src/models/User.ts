import mongoose, { Schema, Model } from "mongoose";
import { IUser } from "@/types/user";

// User Schema
const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    role: {
      type: String,
      enum: ["student", "teacher", "admin"],
      required: true,
      default: "student",
    },

    profile: {
      avatar: String,
      phone: String,
      dob: Date,
      gender: { type: String, enum: ["male", "female", "other"] },
      address: String,
    },

    // Student only
    academic: {
      class: String,
      rollNo: String,
      enrollmentNo: String,
      schoolOrCollege: String,
    },

    // Teacher only
    teacherInfo: {
      subjects: [String],
      qualification: String,
      experience: Number,
      schoolOrCollege: String,
    },

    // Admin only
    adminInfo: {
      accessLevel: Number,
      permissions: [String],
    },
  },
  { timestamps: true }
);

// if model already created then use it, other wise create
const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;
