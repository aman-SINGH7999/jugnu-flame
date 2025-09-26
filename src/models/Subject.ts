import mongoose, { Schema, Model } from "mongoose";
import { ISubject } from "@/types/subject";

const SubjectSchema = new Schema<ISubject>(
  {
    name: { type: String, required: true },
    code: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);


const Subject: Model<ISubject> =
  mongoose.models.Subject || mongoose.model<ISubject>("Subject", SubjectSchema);

export default Subject;
