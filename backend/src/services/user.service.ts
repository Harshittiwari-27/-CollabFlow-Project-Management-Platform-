import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JSONStorage, User } from "../utils/storage.js";

const JWT_SECRET = process.env.JWT_SECRET || "collabflow_premium_secret_key_12345";
const TOKEN_EXPIRY = "7d";

export class UserService {
  static async findByEmail(email: string): Promise<User | null> {
    const users = JSONStorage.getCollection("users");
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    return user || null;
  }

  static async findById(id: string): Promise<Omit<User, "passwordHash"> | null> {
    const users = JSONStorage.getCollection("users");
    const user = users.find((u) => u.id === id);
    if (!user) return null;
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  }

  static async createUser(name: string, email: string, passwordPlain: string): Promise<Omit<User, "passwordHash">> {
    const users = JSONStorage.getCollection("users");
    
    // Check if exists
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      throw new Error("Email is already registered");
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(passwordPlain, salt);

    const newUser: User = {
      id: "user_" + Math.random().toString(36).substring(2, 11),
      name,
      email: email.toLowerCase(),
      passwordHash,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    JSONStorage.writeCollection("users", users);

    // Auto-create an introductory workspace for this user!
    try {
      const workspaceId = "ws_" + Math.random().toString(36).substring(2, 11);
      const workspaces = JSONStorage.getCollection("workspaces");
      workspaces.push({
        id: workspaceId,
        name: `${name}'s Workspace`,
        ownerId: newUser.id,
        members: [{ id: newUser.id, name, email: newUser.email, role: "Owner" }],
        createdAt: new Date().toISOString(),
      });
      JSONStorage.writeCollection("workspaces", workspaces);

      // Create an intro project
      const projectId = "proj_intro";
      const projects = JSONStorage.getCollection("projects");
      projects.push({
        id: projectId,
        workspaceId,
        name: "Getting Started with CollabFlow",
        description: "Your very first project! Explore lists, tasks, and columns.",
        color: "#40674D",
        createdAt: new Date().toISOString(),
      });
      JSONStorage.writeCollection("projects", projects);

      // Create some intro tasks
      const tasks = JSONStorage.getCollection("tasks");
      tasks.push(
        {
          id: "task_intro_1",
          projectId,
          workspaceId,
          title: "👋 Welcome to CollabFlow!",
          description: "This is a card. You can drag and drop it between columns, edit it, or delete it.",
          column: "todo",
          priority: "low",
          assigneeId: newUser.id,
          createdAt: new Date().toISOString(),
        },
        {
          id: "task_intro_2",
          projectId,
          workspaceId,
          title: "⚡ Customize your workspace",
          description: "Click on 'Create Project' or add your team members to collaborate together.",
          column: "in_progress",
          priority: "medium",
          assigneeId: newUser.id,
          createdAt: new Date().toISOString(),
        }
      );
      JSONStorage.writeCollection("tasks", tasks);
    } catch (e) {
      console.error("Failed to seed initial user workspace", e);
    }

    const { passwordHash: _, ...safeUser } = newUser;
    return safeUser;
  }

  static generateToken(userId: string): string {
    return jwt.sign({ userId }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
  }

  static verifyToken(token: string): { userId: string } {
    try {
      return jwt.verify(token, JWT_SECRET) as { userId: string };
    } catch (e) {
      throw new Error("Invalid or expired authentication token");
    }
  }
}
