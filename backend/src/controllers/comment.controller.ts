import { Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth.middleware.js";
import { CommentService } from "../services/comment.service.js";
import { TaskService } from "../services/task.service.js";
import { WorkspaceService } from "../services/workspace.service.js";

export const getComments = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { taskId } = req.query;
    if (!taskId) {
      res.status(400).json({ error: "taskId is required" });
      return;
    }

    const task = TaskService.findById(taskId as string);
    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }

    const ws = WorkspaceService.findById(task.workspaceId);
    const isMember = ws?.members.some((m) => m.id === req.user!.id);
    if (!isMember) {
      res.status(403).json({ error: "Unauthorized access to comments" });
      return;
    }

    const comments = CommentService.listForTask(taskId as string);
    res.status(200).json({ comments });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to load comments" });
  }
};

export const createComment = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { taskId, text } = req.body;
    if (!taskId || !text) {
      res.status(400).json({ error: "taskId and comment text are required" });
      return;
    }

    const task = TaskService.findById(taskId);
    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }

    const ws = WorkspaceService.findById(task.workspaceId);
    const isMember = ws?.members.some((m) => m.id === req.user!.id);
    if (!isMember) {
      res.status(403).json({ error: "Unauthorized to add comments" });
      return;
    }

    const comment = CommentService.create(taskId, req.user!.id, req.user!.name, text);
    res.status(201).json({ comment });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to add comment" });
  }
};
