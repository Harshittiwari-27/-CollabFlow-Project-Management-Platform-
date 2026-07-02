import { JSONStorage, Notification, Activity } from "../utils/storage.js";

export class NotificationService {
  static listForUser(userId: string): Notification[] {
    const notifications = JSONStorage.getCollection("notifications");
    return notifications.filter((n) => n.userId === userId)
                        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  static markAsRead(id: string, userId: string): void {
    const notifications = JSONStorage.getCollection("notifications");
    const notifIdx = notifications.findIndex((n) => n.id === id && n.userId === userId);
    if (notifIdx !== -1) {
      notifications[notifIdx].read = true;
      JSONStorage.writeCollection("notifications", notifications);
    }
  }

  static markAllAsRead(userId: string): void {
    const notifications = JSONStorage.getCollection("notifications");
    const updated = notifications.map((n) => {
      if (n.userId === userId) {
        return { ...n, read: true };
      }
      return n;
    });
    JSONStorage.writeCollection("notifications", updated);
  }

  static listActivityForWorkspace(workspaceId: string): Activity[] {
    const activities = JSONStorage.getCollection("activities");
    return activities.filter((act) => act.workspaceId === workspaceId)
                     .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                     .slice(0, 30); // limit to 30 recent activities
  }
}
