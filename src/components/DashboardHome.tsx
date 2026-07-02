import React from "react";
import { Project, Task, Activity, User } from "../types";
import { 
  FolderGit2, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  Clock, 
  ArrowUpRight,
  Plus
} from "lucide-react";

interface DashboardHomeProps {
  projects: Project[];
  tasks: Task[];
  activities: Activity[];
  members: Array<{ id: string; name: string; email: string }>;
  onCreateProjectClick: () => void;
  onProjectSelect: (projectId: string) => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({
  projects,
  tasks,
  activities,
  members,
  onCreateProjectClick,
  onProjectSelect
}) => {
  // Aggregate statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.column === "done").length;
  const inProgressTasks = tasks.filter((t) => t.column === "in_progress").length;
  const reviewTasks = tasks.filter((t) => t.column === "review").length;
  const highPriorityTasks = tasks.filter((t) => t.priority === "high" && t.column !== "done").length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Helper to format iso strings into human relative times
  const formatTimeAgo = (isoStr: string) => {
    try {
      const ms = Date.now() - new Date(isoStr).getTime();
      const minutes = Math.floor(ms / (1000 * 60));
      const hours = Math.floor(minutes / 60);
      const days = Math.floor(hours / 24);

      if (minutes < 1) return "just now";
      if (minutes < 60) return `${minutes}m ago`;
      if (hours < 24) return `${hours}h ago`;
      return `${days}d ago`;
    } catch (e) {
      return "recently";
    }
  };

  return (
    <div className="space-y-6 animate-fade-in text-left">
      
      {/* Dynamic Bento Grid Container */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* Bento Box 1: Title & Welcome Banner (8 Columns) */}
        <div className="col-span-12 lg:col-span-8 flex flex-col sm:flex-row sm:items-end justify-between pb-2 bg-transparent gap-4">
          <div>
            <h1 className="text-3xl font-bold font-display text-brand-primary tracking-tight">Workspace Overview</h1>
            <p className="text-sm text-brand-text-secondary mt-1">Keep an eye on key deliverables, projects progress, and active team contributions.</p>
          </div>
          <button 
            onClick={onCreateProjectClick}
            className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-primary-hover text-white px-4.5 py-2.5 rounded-xl text-sm font-semibold shadow-md transition-all self-start sm:self-auto hover:scale-[1.02] active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            + New Project
          </button>
        </div>

        {/* Bento Box 2: Total Tasks Stats (2 Columns on large screen) */}
        <div className="col-span-6 lg:col-span-2 bg-white rounded-[24px] border border-brand-border p-5 shadow-sm flex flex-col justify-center hover:shadow-md transition-all group">
          <p className="text-xs font-bold text-brand-text-secondary uppercase tracking-wider mb-1">Total Tasks</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-brand-text-primary tracking-tight">{totalTasks}</span>
            <span className="text-xs text-brand-primary font-bold bg-brand-bg px-1.5 py-0.5 rounded">
              {inProgressTasks} active
            </span>
          </div>
        </div>

        {/* Bento Box 3: Completed Stats (2 Columns on large screen) */}
        <div className="col-span-6 lg:col-span-2 bg-white rounded-[24px] border border-brand-border p-5 shadow-sm flex flex-col justify-center hover:shadow-md transition-all">
          <p className="text-xs font-bold text-brand-text-secondary uppercase tracking-wider mb-1">Completed</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-brand-primary tracking-tight">{completedTasks}</span>
            <span className="text-xs text-brand-accent-gold font-bold bg-amber-50 px-1.5 py-0.5 rounded">
              {completionPercentage}% rate
            </span>
          </div>
        </div>

        {/* Bento Box 4: Recent Projects (8 Columns) */}
        <div className="col-span-12 lg:col-span-8 bg-white rounded-[32px] border border-brand-border shadow-sm p-6 md:p-8 flex flex-col justify-between hover:shadow-md transition-all">
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-2">
              <h2 className="text-xl font-bold tracking-tight text-brand-text-primary font-display">Recent Projects</h2>
              <span className="text-xs font-bold text-brand-primary bg-brand-bg px-2.5 py-1 rounded-full">
                {projects.length} Registered
              </span>
            </div>

            {projects.length === 0 ? (
              <div className="py-12 text-center text-brand-text-secondary space-y-3">
                <FolderGit2 className="w-12 h-12 text-zinc-300 mx-auto" />
                <p className="text-sm">No projects launched in this workspace.</p>
                <button 
                  onClick={onCreateProjectClick}
                  className="text-xs font-bold text-brand-primary underline hover:text-brand-primary-hover"
                >
                  Create a new project &rarr;
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {projects.slice(0, 3).map((proj) => {
                  const projectTasks = tasks.filter((t) => t.projectId === proj.id);
                  const projCompleted = projectTasks.filter((t) => t.column === "done").length;
                  const projPct = projectTasks.length > 0 ? Math.round((projCompleted / projectTasks.length) * 100) : 0;

                  return (
                    <div 
                      key={proj.id}
                      onClick={() => onProjectSelect(proj.id)}
                      className="p-4 rounded-2xl border border-zinc-100 flex flex-col sm:flex-row sm:items-center hover:bg-[#F9FAFB] transition-colors cursor-pointer text-left gap-4"
                    >
                      {/* Left Block */}
                      <div className="flex items-center flex-1">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center mr-4 shadow-sm" style={{ backgroundColor: `${proj.color}15` }}>
                          <div className="w-6 h-6 rounded-lg shadow-inner" style={{ backgroundColor: proj.color }}></div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-bold text-brand-text-primary truncate">{proj.name}</h3>
                          <p className="text-xs text-brand-text-secondary truncate mt-0.5">
                            {proj.description || "No project milestones drafted yet."}
                          </p>
                        </div>
                      </div>

                      {/* Right Block Progress */}
                      <div className="flex items-center gap-4 self-end sm:self-auto w-full sm:w-auto">
                        <div className="w-full sm:w-32 bg-zinc-100 h-2 rounded-full overflow-hidden">
                          <div 
                            className="h-full rounded-full transition-all duration-500" 
                            style={{ backgroundColor: proj.color, width: `${projPct}%` }}
                          ></div>
                        </div>
                        <div className="text-right w-12 flex-shrink-0">
                          <p className="text-sm font-bold text-brand-text-primary">{projPct}%</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {projects.length > 3 && (
            <div className="mt-4 pt-4 border-t border-brand-border/40 text-right">
              <span className="text-xs font-bold text-brand-primary cursor-pointer hover:underline">
                And {projects.length - 3} more project boards &rarr;
              </span>
            </div>
          )}
        </div>

        {/* Bento Box 5: Recent Activity Streams & Actions (4 Columns) */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-[32px] border border-brand-border shadow-sm p-6 md:p-8 flex flex-col justify-between hover:shadow-md transition-all">
          <div className="space-y-6">
            <h2 className="text-xl font-bold tracking-tight text-brand-text-primary font-display flex items-center gap-2">
              <Clock className="w-5 h-5 text-brand-primary" />
              Recent Activity
            </h2>

            <div className="space-y-5 relative">
              {activities.length === 0 ? (
                <div className="py-12 text-center text-brand-text-secondary">
                  <p className="text-xs">No recent actions logged.</p>
                </div>
              ) : (
                activities.slice(0, 4).map((act, idx) => (
                  <div key={act.id} className="flex gap-4 text-xs text-left">
                    <div className="relative flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-[#F0FDF1] border-2 border-brand-primary flex-shrink-0 flex items-center justify-center font-bold text-brand-primary font-mono text-[10px]">
                        {act.userName !== "System" ? act.userName.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase() : "⚙️"}
                      </div>
                      {idx < Math.min(activities.slice(0, 4).length - 1, 3) && (
                        <div className="w-px flex-1 bg-brand-border mt-2"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-3">
                      <p className="font-bold text-brand-text-primary">
                        {act.userName} <span className="font-normal text-brand-text-secondary">{act.text}</span>
                      </p>
                      <p className="text-[10px] text-brand-accent-gold font-bold mt-1.5 uppercase tracking-wider">
                        {formatTimeAgo(act.createdAt)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-4">
            <div className="bg-brand-bg/30 rounded-xl p-3 text-center border border-brand-border/40">
              <span className="text-[11px] font-semibold text-brand-text-secondary block">
                Total Team Actions: <span className="font-bold text-brand-primary">{activities.length} logs</span>
              </span>
            </div>
          </div>
        </div>

        {/* Bento Box 6: Bottom Collaboration Callout (8 Columns) */}
        <div className="col-span-12 lg:col-span-8 bg-brand-primary rounded-[24px] shadow-lg p-6 flex flex-col sm:flex-row items-center justify-between text-white hover:opacity-95 transition-all gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <p className="text-lg font-bold font-display">Ready to collaborate?</p>
            <p className="text-sm opacity-85">
              {highPriorityTasks > 0 
                ? `You have ${highPriorityTasks} high-priority tasks requiring urgent focus.`
                : "Your workspace task priorities are well aligned and fully operational."
              }
            </p>
          </div>
          <span className="bg-[#D9A35F] hover:bg-[#c59150] text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all hover:scale-105 active:scale-95 whitespace-nowrap cursor-default">
            Active Workspace
          </span>
        </div>

        {/* Bento Box 7: Workspace Team Roster (4 Columns) */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-[24px] border border-brand-border p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-brand-border/40 pb-2">
              <p className="text-xs font-bold text-brand-text-secondary uppercase tracking-wider">Active Roster</p>
              <span className="text-xs bg-brand-bg text-brand-primary font-bold px-2 py-0.5 rounded-full">
                {members.length} members
              </span>
            </div>
            <div className="flex flex-wrap gap-2 py-1">
              {members.map((m) => (
                <div 
                  key={m.id} 
                  className="flex items-center gap-1.5 bg-brand-bg/40 border border-brand-border/30 rounded-lg pl-1.5 pr-2.5 py-1 text-xs text-brand-text-primary"
                  title={m.email}
                >
                  <div className="w-5 h-5 rounded-md bg-brand-primary text-white text-[9px] font-bold flex items-center justify-center font-mono">
                    {m.name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase()}
                  </div>
                  <span className="font-semibold truncate max-w-[90px]">{m.name.split(" ")[0]}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-[10px] text-brand-text-secondary leading-snug mt-3">
            Invite colleagues inside console settings to sync workload assignments dynamically.
          </p>
        </div>

      </div>

    </div>
  );
};
