import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Trello, 
  FolderGit2, 
  Layers, 
  TrendingUp, 
  Settings, 
  LogOut, 
  Bell, 
  Search, 
  Briefcase,
  Plus, 
  ChevronDown,
  User,
  Activity as ActivityIcon,
  X,
  Menu,
  CheckCircle2,
  Calendar,
  Flag,
  Sparkles
} from "lucide-react";

import { User as UserType, Workspace, Project, Task, Activity, Notification } from "./types";
import { api, setClientToken } from "./utils/api.js";
import { LandingPage } from "./components/LandingPage.jsx";
import { DashboardHome } from "./components/DashboardHome.jsx";
import { KanbanBoard } from "./components/KanbanBoard.jsx";
import { AnalyticsView } from "./components/AnalyticsView.jsx";
import { ProjectsView } from "./components/ProjectsView.jsx";
import { TasksView } from "./components/TasksView.jsx";
import { SettingsView } from "./components/SettingsView.jsx";

type ViewType = "dashboard" | "project" | "tasks" | "analytics" | "settings";

export default function App() {
  // Auth state
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState<"login" | "signup" | null>(null);
  const [authFormEmail, setAuthFormEmail] = useState("");
  const [authFormPassword, setAuthFormPassword] = useState("");
  const [authFormName, setAuthFormName] = useState("");
  const [authError, setAuthError] = useState("");

  // Workspace and resources state
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [activeWorkspace, setActiveWorkspace] = useState<Workspace | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  
  // UI Panel / Navigation
  const [currentView, setCurrentView] = useState<ViewType>("dashboard");
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);
  const [showWorkspaceDropdown, setShowWorkspaceDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Workspace creation modal
  const [showNewWorkspaceModal, setShowNewWorkspaceModal] = useState(false);
  const [newWorkspaceName, setNewWorkspaceName] = useState("");

  // Search Results modal
  const [globalSearchTerm, setGlobalSearchTerm] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Initialize and check auth
  const checkAuth = async () => {
    try {
      setAuthLoading(true);
      const data = await api.get<{ user: UserType }>("/auth/me");
      setCurrentUser(data.user);
      await loadInitialWorkspaceData();
    } catch (e) {
      console.log("No valid user session detected. User is guest.");
      setCurrentUser(null);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  // Trigger reloading all resources for active workspace
  const loadWorkspaceResources = async (wsId: string) => {
    try {
      // 1. Projects
      const projData = await api.get<{ projects: Project[] }>(`/projects?workspaceId=${wsId}`);
      setProjects(projData.projects);

      // 2. Tasks
      const tasksData = await api.get<{ tasks: Task[] }>(`/tasks?workspaceId=${wsId}`);
      setTasks(tasksData.tasks);

      // 3. Activity Logs
      const actData = await api.get<{ activity: Activity[] }>(`/activity?workspaceId=${wsId}`);
      setActivities(actData.activity);

      // 4. Notifications
      const notifData = await api.get<{ notifications: Notification[] }>("/notifications");
      setNotifications(notifData.notifications);
    } catch (e) {
      console.error("Failed to load workspace assets", e);
    }
  };

  const loadInitialWorkspaceData = async () => {
    try {
      const wsData = await api.get<{ workspaces: Workspace[] }>("/workspaces");
      setWorkspaces(wsData.workspaces);
      if (wsData.workspaces.length > 0) {
        setActiveWorkspace(wsData.workspaces[0]);
        await loadWorkspaceResources(wsData.workspaces[0].id);
      }
    } catch (e) {
      console.error("Failed to load workspace profiles", e);
    }
  };

  useEffect(() => {
    if (activeWorkspace) {
      loadWorkspaceResources(activeWorkspace.id);
    }
  }, [activeWorkspace?.id]);

  // Auth Actions
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    try {
      if (showAuthModal === "signup") {
        const data = await api.post<{ user: UserType; token: string }>("/auth/signup", {
          name: authFormName,
          email: authFormEmail,
          password: authFormPassword,
        });
        setClientToken(data.token);
        setCurrentUser(data.user);
      } else {
        const data = await api.post<{ user: UserType; token: string }>("/auth/login", {
          email: authFormEmail,
          password: authFormPassword,
        });
        setClientToken(data.token);
        setCurrentUser(data.user);
      }
      
      setShowAuthModal(null);
      setAuthFormPassword("");
      setAuthFormName("");
      // Refresh database logs
      await loadInitialWorkspaceData();
    } catch (err: any) {
      setAuthError(err.message || "Credential verification failed.");
    }
  };

  // Live Demo Access (Instantly login as preloaded admin)
  const handleLiveDemoAccess = async () => {
    try {
      setAuthLoading(true);
      const data = await api.post<{ user: UserType; token: string }>("/auth/login", {
        email: "sarah@collabflow.io",
        password: "password123",
      });
      setClientToken(data.token);
      setCurrentUser(data.user);
      setShowAuthModal(null);
      await loadInitialWorkspaceData();
    } catch (err: any) {
      alert("Demo access failed: " + err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      setClientToken("");
      setCurrentUser(null);
      setWorkspaces([]);
      setActiveWorkspace(null);
      setProjects([]);
      setActiveProject(null);
      setTasks([]);
      setActivities([]);
      setNotifications([]);
      setCurrentView("dashboard");
    } catch (e) {
      console.error(e);
    }
  };

  // Workspace creation
  const handleCreateWorkspace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorkspaceName.trim()) return;

    try {
      const data = await api.post<{ workspace: Workspace }>("/workspaces", {
        name: newWorkspaceName,
      });
      setWorkspaces((prev) => [...prev, data.workspace]);
      setActiveWorkspace(data.workspace);
      setNewWorkspaceName("");
      setShowNewWorkspaceModal(false);
    } catch (err: any) {
      alert(err.message || "Failed to create workspace");
    }
  };

  // Mark single notification read
  const handleMarkNotificationRead = async (id: string) => {
    try {
      await api.post(`/notifications/${id}/read`);
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    } catch (e) {
      console.error(e);
    }
  };

  // Mark all read
  const handleMarkAllNotificationsRead = async () => {
    try {
      await api.post("/notifications/read-all");
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch (e) {
      console.error(e);
    }
  };

  // Global search filtering
  const matchingSearchTasks = tasks.filter((t) => 
    t.title.toLowerCase().includes(globalSearchTerm.toLowerCase()) ||
    (t.description && t.description.toLowerCase().includes(globalSearchTerm.toLowerCase()))
  );

  if (authLoading) {
    return (
      <div className="min-h-screen bg-brand-bg flex items-center justify-center font-sans">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-primary mx-auto"></div>
          <p className="text-sm font-semibold text-brand-primary uppercase tracking-wider animate-pulse">
            Configuring CollabFlow workspace...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg font-sans antialiased text-brand-text-primary selection:bg-brand-primary-container selection:text-brand-primary">
      
      {/* GUEST MODE: Show Landing Page */}
      {!currentUser ? (
        <>
          <LandingPage 
            onGetStarted={() => {
              setAuthFormEmail("");
              setShowAuthModal("signup");
            }} 
            onLiveDemo={handleLiveDemoAccess}
            onLoginClick={() => {
              setAuthFormEmail("");
              setShowAuthModal("login");
            }}
          />

          {/* Auth Modal Overlay */}
          {showAuthModal && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="bg-white w-full max-w-md rounded-2xl border border-brand-border shadow-2xl overflow-hidden text-left"
              >
                {/* Modal Header */}
                <div className="p-6 border-b border-brand-border flex items-center justify-between bg-brand-bg/15">
                  <h3 className="font-display font-bold text-lg text-brand-primary">
                    {showAuthModal === "signup" ? "Build your Workspace" : "Access your Workspace"}
                  </h3>
                  <button 
                    onClick={() => { setShowAuthModal(null); setAuthError(""); }}
                    className="p-1.5 hover:bg-brand-bg rounded-lg text-brand-text-secondary transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Form */}
                <form onSubmit={handleAuthSubmit} className="p-6 space-y-4">
                  {authError && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs font-semibold rounded-xl leading-relaxed">
                      ⚠️ {authError}
                    </div>
                  )}

                  {showAuthModal === "signup" && (
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">Full Name</label>
                      <input 
                        type="text"
                        required
                        placeholder="Sarah Jenkins"
                        value={authFormName}
                        onChange={(e) => setAuthFormName(e.target.value)}
                        className="w-full text-xs border border-brand-border rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary"
                      />
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">Email Address</label>
                    <input 
                      type="email"
                      required
                      placeholder="sarah@company.io"
                      value={authFormEmail}
                      onChange={(e) => setAuthFormEmail(e.target.value)}
                      className="w-full text-xs border border-brand-border rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">Password</label>
                    <input 
                      type="password"
                      required
                      placeholder="••••••••"
                      value={authFormPassword}
                      onChange={(e) => setAuthFormPassword(e.target.value)}
                      className="w-full text-xs border border-brand-border rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl text-xs font-bold shadow transition-all uppercase tracking-wider"
                  >
                    {showAuthModal === "signup" ? "Create Free Account" : "Access Console"}
                  </button>

                  <div className="relative flex py-2 items-center">
                    <div className="flex-grow border-t border-brand-border"></div>
                    <span className="flex-shrink mx-4 text-brand-text-secondary text-[10px] uppercase font-bold tracking-wider">or evaluate</span>
                    <div className="flex-grow border-t border-brand-border"></div>
                  </div>

                  <button 
                    type="button"
                    onClick={handleLiveDemoAccess}
                    className="w-full py-3 bg-brand-bg text-brand-primary border border-brand-primary/20 hover:border-brand-primary/50 hover:bg-brand-bg/50 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-brand-accent-gold" />
                    Enter Live Demo Instantly
                  </button>

                  <p className="text-center text-xs text-brand-text-secondary pt-2">
                    {showAuthModal === "signup" ? "Already have an account?" : "New to CollabFlow?"}{" "}
                    <button 
                      type="button"
                      onClick={() => {
                        setAuthError("");
                        setShowAuthModal(showAuthModal === "signup" ? "login" : "signup");
                      }}
                      className="text-brand-primary font-bold underline hover:text-brand-primary-hover"
                    >
                      {showAuthModal === "signup" ? "Log In" : "Sign Up"}
                    </button>
                  </p>
                </form>
              </motion.div>
            </div>
          )}
        </>
      ) : (
        /* SAAS LOGGED-IN WORKSPACE LAYER */
        <div className="h-screen flex overflow-hidden">
          
          {/* A. DESKTOP SIDEBAR (Visible on md+) */}
          <aside className="hidden lg:flex lg:flex-shrink-0 lg:w-64 bg-white border-r border-brand-border flex-col justify-between">
            <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto space-y-6">
              
              {/* Product Logo */}
              <div className="flex items-center gap-2.5 px-6 pb-2 border-b border-brand-border/40">
                <div className="w-9 h-9 rounded-xl bg-brand-primary flex items-center justify-center text-white shadow-sm shadow-brand-primary/20">
                  <Trello className="w-5 h-5" />
                </div>
                <span className="font-display font-bold text-lg tracking-tight text-brand-primary">
                  Collab<span className="text-brand-accent-gold">Flow</span>
                </span>
              </div>

              {/* Navigation Items */}
              <nav className="flex-1 px-3 space-y-1 text-left">
                <span className="px-3 text-[10px] font-bold text-brand-primary uppercase tracking-wider block mb-2">Workspace Navigation</span>
                
                <button
                  onClick={() => { setCurrentView("dashboard"); setActiveProject(null); }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${currentView === "dashboard" && !activeProject ? "bg-brand-bg text-brand-primary font-bold border-l-4 border-brand-primary" : "text-brand-text-secondary hover:bg-brand-bg/40 hover:text-brand-text-primary"}`}
                >
                  <Briefcase className="w-4 h-4 text-brand-primary" />
                  Dashboard Summary
                </button>

                <button
                  onClick={() => { setCurrentView("analytics"); setActiveProject(null); }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${currentView === "analytics" ? "bg-brand-bg text-brand-primary font-bold border-l-4 border-brand-primary" : "text-brand-text-secondary hover:bg-brand-bg/40 hover:text-brand-text-primary"}`}
                >
                  <TrendingUp className="w-4 h-4 text-brand-primary" />
                  Metrics Analytics
                </button>

                <button
                  onClick={() => { setCurrentView("tasks"); setActiveProject(null); }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${currentView === "tasks" ? "bg-brand-bg text-brand-primary font-bold border-l-4 border-brand-primary" : "text-brand-text-secondary hover:bg-brand-bg/40 hover:text-brand-text-primary"}`}
                >
                  <Layers className="w-4 h-4 text-brand-primary" />
                  All Tasks Grid
                </button>

                <button
                  onClick={() => { setCurrentView("settings"); setActiveProject(null); }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${currentView === "settings" ? "bg-brand-bg text-brand-primary font-bold border-l-4 border-brand-primary" : "text-brand-text-secondary hover:bg-brand-bg/40 hover:text-brand-text-primary"}`}
                >
                  <Settings className="w-4 h-4 text-brand-primary" />
                  Workspace Settings
                </button>

                {/* Projects Section */}
                <div className="pt-6 text-left">
                  <div className="flex items-center justify-between px-3 mb-2">
                    <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider block">Workspace Projects</span>
                    <button 
                      onClick={() => setCurrentView("project")}
                      className="text-brand-primary hover:text-brand-primary-hover"
                      title="Add project"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-1 max-h-48 overflow-y-auto">
                    {projects.map((proj) => (
                      <button
                        key={proj.id}
                        onClick={() => { setActiveProject(proj); setCurrentView("project"); }}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${activeProject?.id === proj.id ? "bg-brand-bg text-brand-primary font-bold" : "text-brand-text-secondary hover:bg-brand-bg/40 hover:text-brand-text-primary"}`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: proj.color }}></span>
                        <span className="truncate flex-1 text-left">{proj.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </nav>

            </div>

            {/* User Panel at bottom of sidebar */}
            <div className="p-4 border-t border-brand-border bg-brand-bg/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-sm">
                  {currentUser.name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 text-left leading-tight min-w-0">
                  <h4 className="text-xs font-bold text-brand-text-primary truncate">{currentUser.name}</h4>
                  <p className="text-[10px] text-brand-text-secondary truncate font-mono">{currentUser.email}</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-1.5 hover:bg-white rounded-lg text-brand-text-secondary hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          </aside>

          {/* B. MOBILE SIDEBAR DRAWER (Only visible on toggle) */}
          <AnimatePresence>
            {isMobileSidebarOpen && (
              <div className="fixed inset-0 z-50 flex lg:hidden">
                <div onClick={() => setIsMobileSidebarOpen(false)} className="fixed inset-0 bg-black/20 backdrop-blur-sm"></div>
                
                <motion.div 
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "spring", bounce: 0.1, duration: 0.5 }}
                  className="relative w-4/5 max-w-sm bg-white border-r border-brand-border h-full flex flex-col justify-between pt-5 pb-4 z-10"
                >
                  <div className="flex-1 overflow-y-auto space-y-6">
                    <div className="flex items-center justify-between px-6 pb-2 border-b border-brand-border/40">
                      <div className="flex items-center gap-2">
                        <Trello className="w-5 h-5 text-brand-primary" />
                        <span className="font-display font-bold text-lg text-brand-primary">CollabFlow</span>
                      </div>
                      <button onClick={() => setIsMobileSidebarOpen(false)} className="p-1 rounded-lg hover:bg-brand-bg">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <nav className="px-3 space-y-1 text-left">
                      <button
                        onClick={() => { setCurrentView("dashboard"); setActiveProject(null); setIsMobileSidebarOpen(false); }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold ${currentView === "dashboard" && !activeProject ? "bg-brand-bg text-brand-primary font-bold" : "text-brand-text-secondary"}`}
                      >
                        <Briefcase className="w-4 h-4 text-brand-primary" />
                        Dashboard Summary
                      </button>
                      <button
                        onClick={() => { setCurrentView("analytics"); setActiveProject(null); setIsMobileSidebarOpen(false); }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold ${currentView === "analytics" ? "bg-brand-bg text-brand-primary font-bold" : "text-brand-text-secondary"}`}
                      >
                        <TrendingUp className="w-4 h-4 text-brand-primary" />
                        Metrics Analytics
                      </button>
                      <button
                        onClick={() => { setCurrentView("tasks"); setActiveProject(null); setIsMobileSidebarOpen(false); }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold ${currentView === "tasks" ? "bg-brand-bg text-brand-primary font-bold" : "text-brand-text-secondary"}`}
                      >
                        <Layers className="w-4 h-4 text-brand-primary" />
                        All Tasks Grid
                      </button>
                      <button
                        onClick={() => { setCurrentView("settings"); setActiveProject(null); setIsMobileSidebarOpen(false); }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold ${currentView === "settings" ? "bg-brand-bg text-brand-primary font-bold" : "text-brand-text-secondary"}`}
                      >
                        <Settings className="w-4 h-4 text-brand-primary" />
                        Workspace Settings
                      </button>

                      {/* Projects Section */}
                      <div className="pt-6">
                        <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider block px-3 mb-2">Projects</span>
                        {projects.map((proj) => (
                          <button
                            key={proj.id}
                            onClick={() => { setActiveProject(proj); setCurrentView("project"); setIsMobileSidebarOpen(false); }}
                            className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold ${activeProject?.id === proj.id ? "bg-brand-bg text-brand-primary font-bold" : "text-brand-text-secondary"}`}
                          >
                            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: proj.color }}></span>
                            <span className="truncate flex-1 text-left">{proj.name}</span>
                          </button>
                        ))}
                      </div>
                    </nav>
                  </div>

                  <div className="p-4 border-t border-brand-border bg-brand-bg/10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-xs">
                        {currentUser.name[0]}
                      </div>
                      <span className="text-xs font-bold text-brand-text-primary">{currentUser.name}</span>
                    </div>
                    <button onClick={handleLogout} className="p-1 text-red-500 hover:bg-white rounded-lg">
                      <LogOut className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* C. MAIN CONTAINER ROUTER */}
          <div className="flex-1 flex flex-col overflow-hidden bg-brand-bg">
            
            {/* 1. Global Topbar */}
            <header className="h-16 bg-white border-b border-brand-border flex items-center justify-between px-6 flex-shrink-0 z-30">
              
              {/* Left Group */}
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsMobileSidebarOpen(true)}
                  className="lg:hidden p-1.5 hover:bg-brand-bg rounded-lg text-brand-text-secondary"
                >
                  <Menu className="w-5.5 h-5.5" />
                </button>

                {/* Workspace Switcher */}
                <div className="relative">
                  <button 
                    onClick={() => setShowWorkspaceDropdown(!showWorkspaceDropdown)}
                    className="flex items-center gap-1.5 bg-brand-bg/40 hover:bg-brand-bg/75 border border-brand-border rounded-xl px-3 py-1.5 text-xs font-bold text-brand-primary cursor-pointer transition-all"
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    {activeWorkspace ? activeWorkspace.name : "Select Workspace"}
                    <ChevronDown className="w-3 h-3 text-brand-text-secondary" />
                  </button>

                  <AnimatePresence>
                    {showWorkspaceDropdown && (
                      <>
                        <div onClick={() => setShowWorkspaceDropdown(false)} className="fixed inset-0 z-20"></div>
                        <motion.div 
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          className="absolute left-0 mt-1.5 w-56 bg-white border border-brand-border rounded-xl shadow-xl py-1.5 z-30 text-left"
                        >
                          <span className="px-3 py-1 text-[9px] font-bold text-brand-primary uppercase tracking-wider block border-b border-brand-border pb-1.5 mb-1">My Workspaces</span>
                          {workspaces.map((ws) => (
                            <button
                              key={ws.id}
                              onClick={() => { setActiveWorkspace(ws); setShowWorkspaceDropdown(false); }}
                              className={`w-full px-3 py-2 text-xs text-left font-semibold hover:bg-brand-bg transition-colors flex items-center gap-2 ${activeWorkspace?.id === ws.id ? "text-brand-primary bg-brand-bg/50" : "text-brand-text-secondary"}`}
                            >
                              <Briefcase className="w-3.5 h-3.5" />
                              <span className="truncate">{ws.name}</span>
                            </button>
                          ))}
                          <button
                            onClick={() => { setShowNewWorkspaceModal(true); setShowWorkspaceDropdown(false); }}
                            className="w-full px-3 py-2 text-xs text-left font-bold text-brand-primary hover:bg-brand-bg transition-colors border-t border-brand-border/40 mt-1 flex items-center gap-2"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Create Workspace
                          </button>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Right Group (Search, Notifications, Profile) */}
              <div className="flex items-center gap-4">
                
                {/* Search Inputs (Visible on desktop) */}
                <div className="relative hidden md:block">
                  <Search className="w-4 h-4 text-brand-text-secondary absolute left-3 top-2" />
                  <input
                    type="text"
                    placeholder="Search task details..."
                    value={globalSearchTerm}
                    onChange={(e) => {
                      setGlobalSearchTerm(e.target.value);
                      setShowSearchResults(e.target.value.trim() !== "");
                    }}
                    className="pl-8 pr-4 py-1.5 bg-brand-bg/15 focus:bg-white border border-transparent focus:border-brand-border rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-brand-primary transition-all w-48"
                  />
                </div>

                {/* Notifications Drawer Toggle */}
                <div className="relative">
                  <button 
                    onClick={() => setShowNotificationDropdown(!showNotificationDropdown)}
                    className="p-2 hover:bg-brand-bg rounded-xl relative text-brand-text-secondary hover:text-brand-primary transition-all cursor-pointer"
                  >
                    <Bell className="w-4.5 h-4.5" />
                    {notifications.some((n) => !n.read) && (
                      <span className="absolute top-1 right-1 w-2 h-2 bg-brand-accent-gold rounded-full animate-pulse"></span>
                    )}
                  </button>

                  <AnimatePresence>
                    {showNotificationDropdown && (
                      <>
                        <div onClick={() => setShowNotificationDropdown(false)} className="fixed inset-0 z-20"></div>
                        <motion.div 
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          className="absolute right-0 mt-1.5 w-72 bg-white border border-brand-border rounded-2xl shadow-xl overflow-hidden z-30 text-left"
                        >
                          <div className="p-3 bg-brand-bg/25 border-b border-brand-border flex items-center justify-between">
                            <span className="text-xs font-bold text-brand-primary">Notifications</span>
                            <button 
                              onClick={handleMarkAllNotificationsRead}
                              className="text-[10px] text-brand-primary font-bold hover:underline"
                            >
                              Mark all read
                            </button>
                          </div>

                          <div className="max-h-64 overflow-y-auto divide-y divide-brand-border/40">
                            {notifications.length === 0 ? (
                              <p className="text-xs text-brand-text-secondary p-4 text-center">Your notification tray is clean.</p>
                            ) : (
                              notifications.map((notif) => (
                                <div 
                                  key={notif.id}
                                  onClick={() => handleMarkNotificationRead(notif.id)}
                                  className={`p-3 text-xs leading-relaxed cursor-pointer transition-colors ${notif.read ? "bg-white text-brand-text-secondary" : "bg-brand-bg/10 font-medium text-brand-text-primary"}`}
                                >
                                  <p>{notif.text}</p>
                                  <span className="text-[9px] text-brand-text-secondary mt-1 block">
                                    {new Date(notif.createdAt).toLocaleTimeString()}
                                  </span>
                                </div>
                              ))
                            )}
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>

                {/* User Avatar Dropdown */}
                <div className="relative">
                  <button 
                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                    className="w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-xs shadow-sm hover:opacity-90 cursor-pointer"
                  >
                    {currentUser.name[0]}
                  </button>

                  <AnimatePresence>
                    {showProfileDropdown && (
                      <>
                        <div onClick={() => setShowProfileDropdown(false)} className="fixed inset-0 z-20"></div>
                        <motion.div 
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          className="absolute right-0 mt-1.5 w-48 bg-white border border-brand-border rounded-xl shadow-xl py-1.5 z-30 text-left"
                        >
                          <div className="px-3.5 py-1.5 border-b border-brand-border/40 pb-2 mb-1">
                            <p className="text-xs font-bold text-brand-text-primary truncate">{currentUser.name}</p>
                            <p className="text-[9px] text-brand-text-secondary truncate font-mono">{currentUser.email}</p>
                          </div>
                          <button
                            onClick={() => { setCurrentView("settings"); setShowProfileDropdown(false); }}
                            className="w-full px-4 py-2 text-xs text-left hover:bg-brand-bg text-brand-text-primary transition-colors flex items-center gap-2"
                          >
                            <Settings className="w-3.5 h-3.5 text-brand-primary" />
                            Console Settings
                          </button>
                          <button
                            onClick={handleLogout}
                            className="w-full px-4 py-2 text-xs text-left hover:bg-brand-bg text-red-500 font-semibold transition-colors border-t border-brand-border/40 mt-1 flex items-center gap-2"
                          >
                            <LogOut className="w-3.5 h-3.5" />
                            Log Out
                          </button>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            </header>

            {/* 2. Scrollable Dashboard Core */}
            <main className="flex-1 overflow-y-auto p-6 md:p-8">
              
              {/* Displaying Workspace/Resource Error */}
              {workspaces.length === 0 && !authLoading && (
                <div className="max-w-md mx-auto py-16 text-center space-y-4">
                  <Briefcase className="w-16 h-16 text-zinc-300 mx-auto" />
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-base text-brand-text-primary">Workspace is empty</h3>
                    <p className="text-sm text-brand-text-secondary">Every CollabFlow member must have at least one active workspace category to log sprint tasks.</p>
                  </div>
                  <button 
                    onClick={() => setShowNewWorkspaceModal(true)}
                    className="px-4 py-2 bg-brand-primary text-white text-xs font-bold rounded-xl shadow-sm hover:bg-brand-primary-hover"
                  >
                    Configure My First Workspace
                  </button>
                </div>
              )}

              {workspaces.length > 0 && activeWorkspace && (
                <div className="max-w-7xl mx-auto">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentView + (activeProject?.id || "")}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {currentView === "dashboard" && (
                        <DashboardHome 
                          projects={projects}
                          tasks={tasks}
                          activities={activities}
                          members={activeWorkspace.members}
                          onCreateProjectClick={() => setCurrentView("project")}
                          onProjectSelect={(projId) => {
                            const found = projects.find((p) => p.id === projId);
                            if (found) {
                              setActiveProject(found);
                              setCurrentView("project");
                            }
                          }}
                        />
                      )}

                      {currentView === "project" && activeProject && (
                        <KanbanBoard 
                          project={activeProject}
                          members={activeWorkspace.members}
                          currentUser={currentUser}
                          onTaskChange={() => loadWorkspaceResources(activeWorkspace.id)}
                        />
                      )}

                      {currentView === "project" && !activeProject && (
                        <ProjectsView 
                          projects={projects}
                          workspaceId={activeWorkspace.id}
                          onProjectsChanged={() => loadWorkspaceResources(activeWorkspace.id)}
                          onSelectProject={(projId) => {
                            const found = projects.find((p) => p.id === projId);
                            if (found) {
                              setActiveProject(found);
                              setCurrentView("project");
                            }
                          }}
                        />
                      )}

                      {currentView === "analytics" && (
                        <AnalyticsView 
                          projects={projects}
                          tasks={tasks}
                          members={activeWorkspace.members}
                        />
                      )}

                      {currentView === "tasks" && (
                        <TasksView 
                          tasks={tasks}
                          projects={projects}
                          members={activeWorkspace.members}
                          onSelectTask={(task) => {
                            const foundProj = projects.find((p) => p.id === task.projectId);
                            if (foundProj) {
                              setActiveProject(foundProj);
                              setCurrentView("project");
                            }
                          }}
                        />
                      )}

                      {currentView === "settings" && (
                        <SettingsView 
                          workspace={activeWorkspace}
                          onWorkspaceUpdated={() => loadInitialWorkspaceData()}
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

            </main>

          </div>

          {/* New Workspace Modal */}
          {showNewWorkspaceModal && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white w-full max-w-sm rounded-2xl border border-brand-border shadow-2xl overflow-hidden text-left animate-slide-up">
                <div className="p-5 border-b border-brand-border bg-brand-bg/15 flex items-center justify-between">
                  <h3 className="font-display font-bold text-brand-primary text-sm uppercase tracking-wider">Initialize Workspace</h3>
                  <button onClick={() => setShowNewWorkspaceModal(false)} className="p-1 text-zinc-400 hover:bg-brand-bg rounded-lg">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <form onSubmit={handleCreateWorkspace} className="p-6 space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">Workspace Name</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Design Studio Team"
                      value={newWorkspaceName}
                      onChange={(e) => setNewWorkspaceName(e.target.value)}
                      className="w-full text-xs border border-brand-border rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-2.5 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl text-xs font-bold transition-all uppercase tracking-wider"
                  >
                    Confirm Workspace
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Global Search Results Overlay */}
          {showSearchResults && globalSearchTerm && (
            <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-start justify-center p-4 pt-20">
              <div className="bg-white w-full max-w-lg rounded-2xl border border-brand-border shadow-2xl overflow-hidden flex flex-col max-h-[70vh] animate-slide-up">
                <div className="p-4 border-b border-brand-border flex items-center justify-between bg-brand-bg/10">
                  <span className="text-xs font-bold text-brand-primary uppercase">Global Search Results ({matchingSearchTasks.length})</span>
                  <button 
                    onClick={() => { setGlobalSearchTerm(""); setShowSearchResults(false); }}
                    className="p-1 rounded-lg hover:bg-brand-bg text-brand-text-secondary"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {matchingSearchTasks.length === 0 ? (
                    <p className="text-xs text-brand-text-secondary text-center py-6">No matching tasks found.</p>
                  ) : (
                    matchingSearchTasks.map((task) => {
                      const proj = projects.find((p) => p.id === task.projectId);
                      return (
                        <div 
                          key={task.id}
                          onClick={() => {
                            if (proj) {
                              setActiveProject(proj);
                              setCurrentView("project");
                              setGlobalSearchTerm("");
                              setShowSearchResults(false);
                            }
                          }}
                          className="p-3 border border-brand-border rounded-xl hover:border-brand-primary/30 bg-brand-bg/5 hover:bg-brand-bg/30 cursor-pointer text-left space-y-1.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-brand-text-primary">{task.title}</span>
                            <span className="text-[10px] bg-white border px-2 py-0.5 rounded-full font-bold uppercase text-brand-text-secondary">{task.column.replace("_", " ")}</span>
                          </div>
                          {task.description && (
                            <p className="text-[11px] text-brand-text-secondary line-clamp-1">{task.description}</p>
                          )}
                          <div className="text-[9px] text-brand-text-secondary flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: proj?.color }}></span>
                            Project: {proj ? proj.name : "N/A"}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
