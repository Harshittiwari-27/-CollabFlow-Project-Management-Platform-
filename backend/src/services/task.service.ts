import { JSONStorage, Task } from "../utils/storage.js";

export class TaskService {
  static listForProject(projectId: string): Task[] {
    const tasks = JSONStorage.getCollection("tasks");
    return tasks.filter((t) => t.projectId === projectId);
  }

  static listForWorkspace(workspaceId: string): Task[] {
    const tasks = JSONStorage.getCollection("tasks");
    return tasks.filter((t) => t.workspaceId === workspaceId);
  }

  static findById(id: string): Task | null {
    const tasks = JSONStorage.getCollection("tasks");
    return tasks.find((t) => t.id === id) || null;
  }

  static create(params: {
    projectId: string;
    workspaceId: string;
    title: string;
    description: string;
    column: "todo" | "in_progress" | "review" | "done";
    priority: "low" | "medium" | "high";
    assigneeId?: string;
    dueDate?: string;
  }, userId: string, userName: string): Task {
    const tasks = JSONStorage.getCollection("tasks");

    const newTask: Task = {
      id: "task_" + Math.random().toString(36).substring(2, 11),
      projectId: params.projectId,
      workspaceId: params.workspaceId,
      title: params.title,
      description: params.description || "",
      column: params.column || "todo",
      priority: params.priority || "medium",
      assigneeId: params.assigneeId,
      dueDate: params.dueDate,
      createdAt: new Date().toISOString(),
    };

    tasks.push(newTask);
    JSONStorage.writeCollection("tasks", tasks);

    // Track activity
    try {
      const activities = JSONStorage.getCollection("activities");
      activities.push({
        id: "act_" + Math.random().toString(36).substring(2, 11),
        workspaceId: params.workspaceId,
        userId,
        userName,
        text: `created task "${newTask.title}"`,
        createdAt: new Date().toISOString(),
      });
      JSONStorage.writeCollection("activities", activities);

      // Create a notification for the assignee if they are different from creator
      if (params.assigneeId && params.assigneeId !== userId) {
        const notifications = JSONStorage.getCollection("notifications");
        notifications.push({
          id: "notif_" + Math.random().toString(36).substring(2, 11),
          userId: params.assigneeId,
          text: `${userName} assigned task "${newTask.title}" to you.`,
          read: false,
          createdAt: new Date().toISOString(),
        });
        JSONStorage.writeCollection("notifications", notifications);
      }
    } catch (e) {
      console.error(e);
    }

    return newTask;
  }

  static update(id: string, params: Partial<Omit<Task, "id" | "projectId" | "workspaceId" | "createdAt">>, userId: string, userName: string): Task {
    const tasks = JSONStorage.getCollection("tasks");
    const taskIdx = tasks.findIndex((t) => t.id === id);
    if (taskIdx === -1) {
      throw new Error("Task not found");
    }

    const original = tasks[taskIdx];
    const updated: Task = {
      ...original,
      ...params,
    };

    tasks[taskIdx] = updated;
    JSONStorage.writeCollection("tasks", tasks);

    // Track state change triggers (e.g. column move, assignee change)
    try {
      const activities = JSONStorage.getCollection("activities");
      
      if (params.column && params.column !== original.column) {
        activities.push({
          id: "act_" + Math.random().toString(36).substring(2, 11),
          workspaceId: original.workspaceId,
          userId,
          userName,
          text: `moved task "${original.title}" from ${original.column} to ${params.column}`,
          createdAt: new Date().toISOString(),
        });
        JSONStorage.writeCollection("activities", activities);

        // Notify creator or assignee if they are different from the mover
        const usersToNotify = new Set<string>();
        if (original.assigneeId && original.assigneeId !== userId) {
          usersToNotify.add(original.assigneeId);
        }
        
        usersToNotify.forEach((uid) => {
          const notifications = JSONStorage.getCollection("notifications");
          notifications.push({
            id: "notif_" + Math.random().toString(36).substring(2, 11),
            userId: uid,
            text: `${userName} moved task "${original.title}" to ${params.column.replace("_", " ")}.`,
            read: false,
            createdAt: new Date().toISOString(),
          });
          JSONStorage.writeCollection("notifications", notifications);
        });
      }
    } catch (e) {
      console.error(e);
    }

    return updated;
  }

  static delete(id: string): void {
    const tasks = JSONStorage.getCollection("tasks");
    const filtered = tasks.filter((t) => t.id !== id);
    JSONStorage.writeCollection("tasks", filtered);

    // Delete related comments
    const comments = JSONStorage.getCollection("comments");
    const remainingComments = comments.filter((c) => c.taskId !== id);
    JSONStorage.writeCollection("comments", remainingComments);
  }
}
