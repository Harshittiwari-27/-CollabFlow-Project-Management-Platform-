import fs from "fs";
import path from "path";

const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "db.json");

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

export interface Workspace {
  id: string;
  name: string;
  ownerId: string;
  members: Array<{ id: string; name: string; email: string; role: string }>;
  createdAt: string;
}

export interface Project {
  id: string;
  workspaceId: string;
  name: string;
  description: string;
  color: string;
  createdAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  workspaceId: string;
  title: string;
  description: string;
  column: "todo" | "in_progress" | "review" | "done";
  priority: "low" | "medium" | "high";
  assigneeId?: string;
  dueDate?: string;
  createdAt: string;
}

export interface Comment {
  id: string;
  taskId: string;
  userId: string;
  userName: string;
  text: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  text: string;
  read: boolean;
  createdAt: string;
}

export interface Activity {
  id: string;
  workspaceId: string;
  userId: string;
  userName: string;
  text: string;
  createdAt: string;
}

interface DatabaseSchema {
  users: User[];
  workspaces: Workspace[];
  projects: Project[];
  tasks: Task[];
  comments: Comment[];
  notifications: Notification[];
  activities: Activity[];
}

const DEFAULT_DB: DatabaseSchema = {
  users: [],
  workspaces: [],
  projects: [],
  tasks: [],
  comments: [],
  notifications: [],
  activities: [],
};

// Seed initial data if the database is newly initialized
function getSeedData(): DatabaseSchema {
  const adminId = "user_demo_admin";
  const memberId = "user_demo_member";

  const passwordHash = "$2a$10$W23MAsb8pbe8GZ7pLre8p.OAt4.V0R7xT8lH.C1gG8H9l.O7R0h2q"; // "password123"

  const users: User[] = [
    {
      id: adminId,
      name: "Sarah Jenkins",
      email: "sarah@collabflow.io",
      passwordHash,
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: memberId,
      name: "Marcus Chen",
      email: "marcus@collabflow.io",
      passwordHash,
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  const workspaceId = "ws_design_studio";
  const workspaces: Workspace[] = [
    {
      id: workspaceId,
      name: "Acme Design Studio",
      ownerId: adminId,
      members: [
        { id: adminId, name: "Sarah Jenkins", email: "sarah@collabflow.io", role: "Owner" },
        { id: memberId, name: "Marcus Chen", email: "marcus@collabflow.io", role: "Member" },
      ],
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  const project1Id = "proj_branding";
  const project2Id = "proj_mobile_app";
  const projects: Project[] = [
    {
      id: project1Id,
      workspaceId,
      name: "CollabFlow Brand Identity",
      description: "Modern visual assets, logo guidelines, and brand system.",
      color: "#40674D",
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: project2Id,
      workspaceId,
      name: "Mobile App Development",
      description: "Building the iOS & Android collaborative dashboards.",
      color: "#D9A35F",
      createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  const tasks: Task[] = [
    {
      id: "task_1",
      projectId: project1Id,
      workspaceId,
      title: "Draft logo typography concepts",
      description: "Explore serif and geometric sans-serif fonts for the main logo.",
      column: "todo",
      priority: "high",
      assigneeId: adminId,
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "task_2",
      projectId: project1Id,
      workspaceId,
      title: "Finalize study system color palette",
      description: "Confirm hex values for forest green and sand gold shades.",
      column: "in_progress",
      priority: "medium",
      assigneeId: memberId,
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "task_3",
      projectId: project2Id,
      workspaceId,
      title: "Design navigation flow and transitions",
      description: "Create elegant, lag-free slide transitions and side sheets.",
      column: "review",
      priority: "high",
      assigneeId: adminId,
      dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "task_4",
      projectId: project2Id,
      workspaceId,
      title: "Integrate drag and drop gesture library",
      description: "Implement interactive lists for Todo, In Progress, Review, and Done columns.",
      column: "done",
      priority: "low",
      assigneeId: memberId,
      dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  const comments: Comment[] = [
    {
      id: "comm_1",
      taskId: "task_2",
      userId: adminId,
      userName: "Sarah Jenkins",
      text: "The green hue should be very calming, almost like deep forest foliage. Let's aim for #40674D.",
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "comm_2",
      taskId: "task_2",
      userId: memberId,
      userName: "Marcus Chen",
      text: "Agreed. Adding the gold #D9A35F contrast gives it an exquisite, premium aesthetic.",
      createdAt: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  const notifications: Notification[] = [
    {
      id: "notif_1",
      userId: adminId,
      text: "Marcus Chen moved 'Integrate drag and drop gesture library' to Done.",
      read: false,
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "notif_2",
      userId: adminId,
      text: "Marcus Chen commented on 'Finalize study system color palette'.",
      read: true,
      createdAt: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  const activities: Activity[] = [
    {
      id: "act_1",
      workspaceId,
      userId: memberId,
      userName: "Marcus Chen",
      text: "moved 'Integrate drag and drop gesture library' to Done",
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "act_2",
      workspaceId,
      userId: memberId,
      userName: "Marcus Chen",
      text: "added a comment to 'Finalize study system color palette'",
      createdAt: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "act_3",
      workspaceId,
      userId: adminId,
      userName: "Sarah Jenkins",
      text: "assigned 'Design navigation flow and transitions' to herself",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  return {
    users,
    workspaces,
    projects,
    tasks,
    comments,
    notifications,
    activities,
  };
}

export class JSONStorage {
  private static init() {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      const seed = getSeedData();
      fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), "utf8");
    }
  }

  public static read(): DatabaseSchema {
    this.init();
    try {
      const raw = fs.readFileSync(DB_FILE, "utf8");
      return JSON.parse(raw);
    } catch (e) {
      console.error("Failed to read JSON DB, falling back to defaults.", e);
      return DEFAULT_DB;
    }
  }

  public static write(data: DatabaseSchema): void {
    this.init();
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf8");
    } catch (e) {
      console.error("Failed to write JSON DB", e);
    }
  }

  public static getCollection<K extends keyof DatabaseSchema>(key: K): DatabaseSchema[K] {
    const data = this.read();
    return data[key];
  }

  public static writeCollection<K extends keyof DatabaseSchema>(key: K, collectionData: DatabaseSchema[K]): void {
    const data = this.read();
    data[key] = collectionData as any;
    this.write(data);
  }
}
