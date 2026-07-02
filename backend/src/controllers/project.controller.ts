import { Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth.middleware.js";
import { ProjectService } from "../services/project.service.js";
import { WorkspaceService } from "../services/workspace.service.js";

export const getProjects = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { workspaceId } = req.query;
    if (!workspaceId) {
      res.status(400).json({ error: "workspaceId parameter is required" });
      return;
    }

    const ws = WorkspaceService.findById(workspaceId as string);
    if (!ws) {
      res.status(404).json({ error: "Workspace not found" });
      return;
    }

    // Verify membership
    const isMember = ws.members.some((m) => m.id === req.user!.id);
    if (!isMember) {
      res.status(403).json({ error: "Unauthorized access to this workspace's projects" });
      return;
    }

    const projects = ProjectService.listForWorkspace(workspaceId as string);
    res.status(200).json({ projects });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to load projects" });
  }
};

export const createProject = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { workspaceId, name, description, color } = req.body;
    if (!workspaceId || !name) {
      res.status(400).json({ error: "workspaceId and name are required" });
      return;
    }

    const ws = WorkspaceService.findById(workspaceId);
    if (!ws) {
      res.status(404).json({ error: "Workspace not found" });
      return;
    }

    const isMember = ws.members.some((m) => m.id === req.user!.id);
    if (!isMember) {
      res.status(403).json({ error: "Unauthorized to add projects in this workspace" });
      return;
    }

    const newProject = ProjectService.create(workspaceId, name, description, color);
    res.status(201).json({ project: newProject });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to create project" });
  }
};

export const updateProject = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, description, color } = req.body;

    if (!name) {
      res.status(400).json({ error: "Project name is required" });
      return;
    }

    const project = ProjectService.findById(id);
    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    // Verify membership in workspace
    const ws = WorkspaceService.findById(project.workspaceId);
    const isMember = ws?.members.some((m) => m.id === req.user!.id);
    if (!isMember) {
      res.status(403).json({ error: "Unauthorized to edit this project" });
      return;
    }

    const updated = ProjectService.update(id, name, description, color);
    res.status(200).json({ project: updated });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to update project" });
  }
};

export const deleteProject = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const project = ProjectService.findById(id);
    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    const ws = WorkspaceService.findById(project.workspaceId);
    const isMember = ws?.members.some((m) => m.id === req.user!.id);
    if (!isMember) {
      res.status(403).json({ error: "Unauthorized to delete this project" });
      return;
    }

    ProjectService.delete(id);
    res.status(200).json({ message: "Project deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to delete project" });
  }
};
