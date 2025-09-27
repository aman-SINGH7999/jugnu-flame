import mongoose, { Schema, Model } from "mongoose";
import { INotification } from "@/types/announcement";

const NotificationSchema = new Schema<INotification>(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    targetRoles: { type: [String], enum: ["student", "teacher", "admin"], required: true },
    targetUsers: [{ type: Schema.Types.ObjectId, ref: "User" }],
    date: { type: Date },
  },
  { timestamps: true }
);

NotificationSchema.index({ date: 1 });

const Notification: Model<INotification> =
  mongoose.models.Notification || mongoose.model<INotification>("Notification", NotificationSchema);

export default Notification;
