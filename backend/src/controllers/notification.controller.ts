import { Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth.middleware.js";
import { NotificationService } from "../services/notification.service.js";
import { WorkspaceService } from "../services/workspace.service.js";

export const getNotifications = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    const notifications = NotificationService.listForUser(userId);
    res.status(200).json({ notifications });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to fetch notifications" });
  }
};

export const markAsRead = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;
    NotificationService.markAsRead(id, userId);
    res.status(200).json({ message: "Notification marked as read" });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to update notification" });
  }
};

export const markAllRead = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    NotificationService.markAllAsRead(userId);
    res.status(200).json({ message: "All notifications marked as read" });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to update notifications" });
  }
};

export const getActivity = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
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
      res.status(403).json({ error: "Unauthorized access to workspace activity" });
      return;
    }

    const activity = NotificationService.listActivityForWorkspace(workspaceId as string);
    res.status(200).json({ activity });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to fetch workspace activity" });
  }
};
