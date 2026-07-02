import mongoose, { Schema, Document } from "mongoose";

export interface IWorkspaceMember {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Member";
}

export interface IWorkspace extends Document {
  name: string;
  ownerId: string;
  members: IWorkspaceMember[];
  createdAt: Date;
}

const WorkspaceSchema: Schema = new Schema({
  name: { type: String, required: true, trim: true },
  ownerId: { type: String, required: true },
  members: [
    {
      id: { type: String, required: true },
      name: { type: String, required: true },
      email: { type: String, required: true, lowercase: true },
      role: { type: String, enum: ["Owner", "Member"], default: "Member" }
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Workspace || mongoose.model<IWorkspace>("Workspace", WorkspaceSchema);
