import { JSONStorage, Comment } from "../utils/storage.js";

export class CommentService {
  static listForTask(taskId: string): Comment[] {
    const comments = JSONStorage.getCollection("comments");
    return comments.filter((c) => c.taskId === taskId)
                   .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }

  static create(taskId: string, userId: string, userName: string, text: string): Comment {
    const comments = JSONStorage.getCollection("comments");

    const newComment: Comment = {
      id: "comm_" + Math.random().toString(36).substring(2, 11),
      taskId,
      userId,
      userName,
      text,
      createdAt: new Date().toISOString(),
    };

    comments.push(newComment);
    JSONStorage.writeCollection("comments", comments);

    // Track activity
    try {
      const tasks = JSONStorage.getCollection("tasks");
      const task = tasks.find((t) => t.id === taskId);
      if (task) {
        const activities = JSONStorage.getCollection("activities");
        activities.push({
          id: "act_" + Math.random().toString(36).substring(2, 11),
          workspaceId: task.workspaceId,
          userId,
          userName,
          text: `commented on task "${task.title}"`,
          createdAt: new Date().toISOString(),
        });
        JSONStorage.writeCollection("activities", activities);

        // Notify assignee if not the commentator
        if (task.assigneeId && task.assigneeId !== userId) {
          const notifications = JSONStorage.getCollection("notifications");
          notifications.push({
            id: "notif_" + Math.random().toString(36).substring(2, 11),
            userId: task.assigneeId,
            text: `${userName} commented on "${task.title}": "${text.substring(0, 30)}${text.length > 30 ? "..." : ""}"`,
            read: false,
            createdAt: new Date().toISOString(),
          });
          JSONStorage.writeCollection("notifications", notifications);
        }
      }
    } catch (e) {
      console.error(e);
    }

    return newComment;
  }
}
