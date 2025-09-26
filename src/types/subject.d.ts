import { Document } from "mongoose";

export interface ISubject extends Document {
  name: string;
  code?: string;
  description?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
