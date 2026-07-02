import { JSONStorage, Project } from "../utils/storage.js";

export class ProjectService {
  static listForWorkspace(workspaceId: string): Project[] {
    const projects = JSONStorage.getCollection("projects");
    return projects.filter((p) => p.workspaceId === workspaceId);
  }

  static findById(id: string): Project | null {
    const projects = JSONStorage.getCollection("projects");
    return projects.find((p) => p.id === id) || null;
  }

  static create(workspaceId: string, name: string, description: string, color: string): Project {
    const projects = JSONStorage.getCollection("projects");

    const newProject: Project = {
      id: "proj_" + Math.random().toString(36).substring(2, 11),
      workspaceId,
      name,
      description,
      color: color || "#40674D",
      createdAt: new Date().toISOString(),
    };

    projects.push(newProject);
    JSONStorage.writeCollection("projects", projects);

    // Track activity
    try {
      const activities = JSONStorage.getCollection("activities");
      activities.push({
        id: "act_" + Math.random().toString(36).substring(2, 11),
        workspaceId,
        userId: "system",
        userName: "System",
        text: `created a new project: ${name}`,
        createdAt: new Date().toISOString(),
      });
      JSONStorage.writeCollection("activities", activities);
    } catch (e) {
      console.error(e);
    }

    return newProject;
  }

  static update(id: string, name: string, description: string, color: string): Project {
    const projects = JSONStorage.getCollection("projects");
    const projIndex = projects.findIndex((p) => p.id === id);
    if (projIndex === -1) {
      throw new Error("Project not found");
    }

    const updated = {
      ...projects[projIndex],
      name,
      description,
      color,
    };

    projects[projIndex] = updated;
    JSONStorage.writeCollection("projects", projects);
    return updated;
  }

  static delete(id: string): void {
    const projects = JSONStorage.getCollection("projects");
    const filtered = projects.filter((p) => p.id !== id);
    JSONStorage.writeCollection("projects", filtered);

    // Clean up related tasks
    const tasks = JSONStorage.getCollection("tasks");
    const remainingTasks = tasks.filter((t) => t.projectId !== id);
    JSONStorage.writeCollection("tasks", remainingTasks);
  }
}
