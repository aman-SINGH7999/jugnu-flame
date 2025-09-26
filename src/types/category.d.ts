import { Document, Types } from "mongoose";

export interface ICategory extends Document {
  name: string;
  description?: string;
  subjects: Types.ObjectId[];
  createdAt?: Date;
  updatedAt?: Date;
}
