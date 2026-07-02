import { Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth.middleware.js";
import { TaskService } from "../services/task.service.js";
import { ProjectService } from "../services/project.service.js";
import { WorkspaceService } from "../services/workspace.service.js";

export const getTasks = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { projectId, workspaceId } = req.query;

    if (projectId) {
      const project = ProjectService.findById(projectId as string);
      if (!project) {
        res.status(404).json({ error: "Project not found" });
        return;
      }
      const tasks = TaskService.listForProject(projectId as string);
      res.status(200).json({ tasks });
      return;
    }

    if (workspaceId) {
      const ws = WorkspaceService.findById(workspaceId as string);
      if (!ws) {
        res.status(404).json({ error: "Workspace not found" });
        return;
      }
      const tasks = TaskService.listForWorkspace(workspaceId as string);
      res.status(200).json({ tasks });
      return;
    }

    res.status(400).json({ error: "Either projectId or workspaceId must be specified" });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to fetch tasks" });
  }
};

export const createTask = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { projectId, workspaceId, title, description, column, priority, assigneeId, dueDate } = req.body;

    if (!projectId || !workspaceId || !title) {
      res.status(400).json({ error: "projectId, workspaceId, and title are required" });
      return;
    }

    const ws = WorkspaceService.findById(workspaceId);
    if (!ws) {
      res.status(404).json({ error: "Workspace not found" });
      return;
    }

    const isMember = ws.members.some((m) => m.id === req.user!.id);
    if (!isMember) {
      res.status(403).json({ error: "Unauthorized" });
      return;
    }

    const task = TaskService.create(
      { projectId, workspaceId, title, description, column, priority, assigneeId, dueDate },
      req.user!.id,
      req.user!.name
    );

    res.status(201).json({ task });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to create task" });
  }
};

export const updateTask = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const task = TaskService.findById(id);
    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }

    const ws = WorkspaceService.findById(task.workspaceId);
    const isMember = ws?.members.some((m) => m.id === req.user!.id);
    if (!isMember) {
      res.status(403).json({ error: "Unauthorized" });
      return;
    }

    const updatedTask = TaskService.update(id, updates, req.user!.id, req.user!.name);
    res.status(200).json({ task: updatedTask });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to update task" });
  }
};

export const deleteTask = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const task = TaskService.findById(id);
    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }

    const ws = WorkspaceService.findById(task.workspaceId);
    const isMember = ws?.members.some((m) => m.id === req.user!.id);
    if (!isMember) {
      res.status(403).json({ error: "Unauthorized" });
      return;
    }

    TaskService.delete(id);
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to delete task" });
  }
};
