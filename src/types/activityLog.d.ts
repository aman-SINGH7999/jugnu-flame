import { Document, Types } from "mongoose";

export interface IActivityLog extends Document {
  userId: Types.ObjectId;       // kisne kiya
  action: string;               // create/update/delete/login/submit etc
  targetModel?: string;         // affected model name
  targetId?: Types.ObjectId;    // affected document id
  meta?: {
    [key: string]: string | number | boolean;
  };               // extra details
  createdAt?: Date;
}
