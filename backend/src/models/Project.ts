import mongoose, { Schema, Document } from "mongoose";

export interface IProject extends Document {
  workspaceId: string;
  name: string;
  description: string;
  color: string;
  createdAt: Date;
}

const ProjectSchema: Schema = new Schema({
  workspaceId: { type: String, required: true },
  name: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  color: { type: String, default: "#40674D" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);
