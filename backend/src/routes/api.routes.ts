import { Router } from "express";
import { authenticateJWT } from "../middleware/auth.middleware.js";
import { signup, login, logout, getMe } from "../controllers/auth.controller.js";
import { getWorkspaces, createWorkspace, inviteMember } from "../controllers/workspace.controller.js";
import { getProjects, createProject, updateProject, deleteProject } from "../controllers/project.controller.js";
import { getTasks, createTask, updateTask, deleteTask } from "../controllers/task.controller.js";
import { getComments, createComment } from "../controllers/comment.controller.js";
import { getNotifications, markAsRead, markAllRead, getActivity } from "../controllers/notification.controller.js";

const router = Router();

// --- Public Auth Routes ---
router.post("/auth/signup", signup as any);
router.post("/auth/login", login as any);
router.post("/auth/logout", logout as any);

// --- Protected Routes (Require JWT) ---
// @ts-ignore
router.get("/auth/me", authenticateJWT, getMe);

// Workspaces
// @ts-ignore
router.get("/workspaces", authenticateJWT, getWorkspaces);
// @ts-ignore
router.post("/workspaces", authenticateJWT, createWorkspace);
// @ts-ignore
router.post("/workspaces/invite", authenticateJWT, inviteMember);

// Projects
// @ts-ignore
router.get("/projects", authenticateJWT, getProjects);
// @ts-ignore
router.post("/projects", authenticateJWT, createProject);
// @ts-ignore
router.put("/projects/:id", authenticateJWT, updateProject);
// @ts-ignore
router.delete("/projects/:id", authenticateJWT, deleteProject);

// Tasks
// @ts-ignore
router.get("/tasks", authenticateJWT, getTasks);
// @ts-ignore
router.post("/tasks", authenticateJWT, createTask);
// @ts-ignore
router.put("/tasks/:id", authenticateJWT, updateTask);
// @ts-ignore
router.delete("/tasks/:id", authenticateJWT, deleteTask);

// Comments
// @ts-ignore
router.get("/comments", authenticateJWT, getComments);
// @ts-ignore
router.post("/comments", authenticateJWT, createComment);

// Notifications & Activity
// @ts-ignore
router.get("/notifications", authenticateJWT, getNotifications);
// @ts-ignore
router.post("/notifications/read-all", authenticateJWT, markAllRead);
// @ts-ignore
router.post("/notifications/:id/read", authenticateJWT, markAsRead);
// @ts-ignore
router.get("/activity", authenticateJWT, getActivity);

export default router;
