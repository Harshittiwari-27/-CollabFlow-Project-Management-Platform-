import { Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth.middleware.js";
import { WorkspaceService } from "../services/workspace.service.js";

export const getWorkspaces = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const workspaces = WorkspaceService.listForUser(userId);
    res.status(200).json({ workspaces });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to load workspaces" });
  }
};

export const createWorkspace = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { name } = req.body;
    if (!name) {
      res.status(400).json({ error: "Workspace name is required" });
      return;
    }

    const owner = req.user!;
    const newWs = WorkspaceService.create(name, owner.id, owner.name, owner.email);
    res.status(201).json({ workspace: newWs });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to create workspace" });
  }
};

export const inviteMember = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { workspaceId, email } = req.body;
    if (!workspaceId || !email) {
      res.status(400).json({ error: "Workspace ID and member email are required" });
      return;
    }

    // Verify current user is a member of this workspace
    const ws = WorkspaceService.findById(workspaceId);
    if (!ws) {
      res.status(404).json({ error: "Workspace not found" });
      return;
    }

    const isMember = ws.members.some((m) => m.id === req.user!.id);
    if (!isMember && ws.ownerId !== req.user!.id) {
      res.status(403).json({ error: "Only members of the workspace can invite others" });
      return;
    }

    const updatedWs = WorkspaceService.inviteMember(workspaceId, email);
    res.status(200).json({ workspace: updatedWs });
  } catch (error: any) {
    res.status(400).json({ error: error.message || "Failed to invite member" });
  }
};
