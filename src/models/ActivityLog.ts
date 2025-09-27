import mongoose, { Schema, Model } from "mongoose";
import { IActivityLog } from "@/types/activityLog";

const ActivityLogSchema = new Schema<IActivityLog>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    action: { type: String, required: true, enum: ["create", "update", "delete", "login", "submit", "other"] },
    targetModel: { type: String },
    targetId: { type: Schema.Types.ObjectId },
    meta: { 
      type: Map, 
      of: Schema.Types.Mixed 
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

ActivityLogSchema.index({ userId: 1, createdAt: -1 });

const ActivityLog: Model<IActivityLog> =
  mongoose.models.ActivityLog || mongoose.model<IActivityLog>("ActivityLog", ActivityLogSchema);

export default ActivityLog;
