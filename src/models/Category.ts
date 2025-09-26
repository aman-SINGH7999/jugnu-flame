import mongoose, { Schema, Model } from "mongoose";
import { ICategory } from "@/types/category";

const CategorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true },
    description: { type: String },
    subjects: [{ type: Schema.Types.ObjectId, ref: "Subject", required: true }],
  },
  { timestamps: true } // createdAt & updatedAt
);

// Agar model already exist karta hai to use karo
const Category: Model<ICategory> =
  mongoose.models.Category || mongoose.model<ICategory>("Category", CategorySchema);

export default Category;
