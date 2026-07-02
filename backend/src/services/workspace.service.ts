import { JSONStorage, Workspace } from "../utils/storage.js";

export class WorkspaceService {
  static listForUser(userId: string): Workspace[] {
    const workspaces = JSONStorage.getCollection("workspaces");
    return workspaces.filter((ws) => 
      ws.ownerId === userId || ws.members.some((m) => m.id === userId)
    );
  }

  static create(name: string, ownerId: string, ownerName: string, ownerEmail: string): Workspace {
    const workspaces = JSONStorage.getCollection("workspaces");

    const newWorkspace: Workspace = {
      id: "ws_" + Math.random().toString(36).substring(2, 11),
      name,
      ownerId,
      members: [
        { id: ownerId, name: ownerName, email: ownerEmail, role: "Owner" }
      ],
      createdAt: new Date().toISOString(),
    };

    workspaces.push(newWorkspace);
    JSONStorage.writeCollection("workspaces", workspaces);
    return newWorkspace;
  }

  static findById(id: string): Workspace | null {
    const workspaces = JSONStorage.getCollection("workspaces");
    return workspaces.find((ws) => ws.id === id) || null;
  }

  static inviteMember(workspaceId: string, email: string): Workspace {
    const workspaces = JSONStorage.getCollection("workspaces");
    const wsIndex = workspaces.findIndex((ws) => ws.id === workspaceId);
    if (wsIndex === -1) {
      throw new Error("Workspace not found");
    }

    const ws = workspaces[wsIndex];
    if (ws.members.some((m) => m.email.toLowerCase() === email.toLowerCase())) {
      throw new Error("User is already a member of this workspace");
    }

    // Try to find if user exists in our DB
    const users = JSONStorage.getCollection("users");
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    const memberId = user ? user.id : "user_invited_" + Math.random().toString(36).substring(2, 8);
    const memberName = user ? user.name : email.split("@")[0];

    ws.members.push({
      id: memberId,
      name: memberName,
      email: email.toLowerCase(),
      role: "Member",
    });

    workspaces[wsIndex] = ws;
    JSONStorage.writeCollection("workspaces", workspaces);
    
    // Add activity log
    try {
      const activities = JSONStorage.getCollection("activities");
      activities.push({
        id: "act_" + Math.random().toString(36).substring(2, 11),
        workspaceId,
        userId: "system",
        userName: "System",
        text: `invited ${memberName} (${email}) to the workspace`,
        createdAt: new Date().toISOString(),
      });
      JSONStorage.writeCollection("activities", activities);

      // Notify the target user if they exist
      if (user) {
        const notifications = JSONStorage.getCollection("notifications");
        notifications.push({
          id: "notif_" + Math.random().toString(36).substring(2, 11),
          userId: user.id,
          text: `You have been added to workspace: ${ws.name}`,
          read: false,
          createdAt: new Date().toISOString(),
        });
        JSONStorage.writeCollection("notifications", notifications);
      }
    } catch (e) {
      console.error(e);
    }

    return ws;
  }
}
