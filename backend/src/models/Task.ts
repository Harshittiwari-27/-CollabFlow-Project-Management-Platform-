import mongoose, { Schema, Document } from "mongoose";

export interface ITask extends Document {
  projectId: string;
  workspaceId: string;
  title: string;
  description: string;
  column: "todo" | "in_progress" | "review" | "done";
  priority: "low" | "medium" | "high";
  assigneeId?: string;
  dueDate?: string;
  createdAt: Date;
}

const TaskSchema: Schema = new Schema({
  projectId: { type: String, required: true },
  workspaceId: { type: String, required: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  column: { type: String, enum: ["todo", "in_progress", "review", "done"], default: "todo" },
  priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  assigneeId: { type: String },
  dueDate: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Task || mongoose.model<ITask>("Task", TaskSchema);
