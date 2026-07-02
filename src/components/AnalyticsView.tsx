import React from "react";
import { Project, Task, WorkspaceMember } from "../types";
import { 
  TrendingUp, 
  CheckCircle2, 
  Layers, 
  Flag, 
  Clock, 
  User, 
  Award,
  AlertCircle
} from "lucide-react";

interface AnalyticsViewProps {
  projects: Project[];
  tasks: Task[];
  members: WorkspaceMember[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  projects,
  tasks,
  members
}) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.column === "done").length;
  const inProgress = tasks.filter((t) => t.column === "in_progress").length;
  const review = tasks.filter((t) => t.column === "review").length;
  const todo = tasks.filter((t) => t.column === "todo").length;

  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Breakdown by Priorities
  const highTotal = tasks.filter((t) => t.priority === "high").length;
  const medTotal = tasks.filter((t) => t.priority === "medium").length;
  const lowTotal = tasks.filter((t) => t.priority === "low").length;

  const highComp = tasks.filter((t) => t.priority === "high" && t.column === "done").length;
  const highCompRate = highTotal > 0 ? Math.round((highComp / highTotal) * 100) : 0;

  return (
    <div className="space-y-8 animate-fade-in text-left">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold font-display text-brand-primary">Workspace Analytics</h1>
        <p className="text-sm text-brand-text-secondary">Track operational KPIs, deliverables status, and individual team workload breakdowns.</p>
      </div>

      {/* Main Row: Big Gauge & Status Bars */}
      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Progress Gauge (5 Columns) */}
        <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-[32px] border border-brand-border shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
          <div className="border-b border-brand-border pb-3 mb-4 flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-brand-text-primary uppercase tracking-wider">Overall Completion</h3>
            <span className="text-xs text-brand-text-secondary">All Projects</span>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center py-6 space-y-4">
            <div className="relative w-40 h-40 flex items-center justify-center">
              {/* Svg Circle Gauge */}
              <svg className="absolute w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  className="stroke-zinc-100 fill-none"
                  strokeWidth="12"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  className="stroke-brand-primary fill-none transition-all duration-1000 ease-out"
                  strokeWidth="12"
                  strokeDasharray={440}
                  strokeDashoffset={440 - (440 * rate) / 100}
                  strokeLinecap="round"
                />
              </svg>
              <div className="text-center space-y-0.5">
                <span className="text-4xl font-display font-black text-brand-primary">{rate}%</span>
                <p className="text-[10px] text-brand-text-secondary font-bold uppercase tracking-widest">Rate</p>
              </div>
            </div>

            <p className="text-xs text-brand-text-secondary text-center leading-relaxed max-w-xs">
              Your team has resolved <span className="font-bold text-brand-primary">{completed}</span> of <span className="font-bold text-brand-text-primary">{total}</span> total logged tasks.
            </p>
          </div>
        </div>

        {/* Deliverables Breakdown (7 Columns) */}
        <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-[32px] border border-brand-border shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
          <div className="border-b border-brand-border pb-3 mb-4">
            <h3 className="font-display font-bold text-sm text-brand-text-primary uppercase tracking-wider">Lifecycle Allocation</h3>
          </div>

          <div className="space-y-5 flex-1 flex flex-col justify-center">
            
            {/* Status 1 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-brand-text-primary">Completed ({completed})</span>
                <span className="text-brand-primary">{total > 0 ? Math.round((completed / total) * 100) : 0}%</span>
              </div>
              <div className="w-full bg-zinc-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-brand-primary h-full rounded-full" style={{ width: `${total > 0 ? (completed / total) * 100 : 0}%` }}></div>
              </div>
            </div>

            {/* Status 2 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-amber-700">In Progress ({inProgress})</span>
                <span className="text-amber-600">{total > 0 ? Math.round((inProgress / total) * 100) : 0}%</span>
              </div>
              <div className="w-full bg-zinc-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full" style={{ width: `${total > 0 ? (inProgress / total) * 100 : 0}%` }}></div>
              </div>
            </div>

            {/* Status 3 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-brand-primary">Review Queue ({review})</span>
                <span className="text-brand-primary">{total > 0 ? Math.round((review / total) * 100) : 0}%</span>
              </div>
              <div className="w-full bg-zinc-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-brand-primary-container h-full rounded-full" style={{ width: `${total > 0 ? (review / total) * 100 : 0}%` }}></div>
              </div>
            </div>

            {/* Status 4 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-brand-text-secondary">Todo Backlog ({todo})</span>
                <span className="text-brand-text-secondary">{total > 0 ? Math.round((todo / total) * 100) : 0}%</span>
              </div>
              <div className="w-full bg-zinc-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-zinc-300 h-full rounded-full" style={{ width: `${total > 0 ? (todo / total) * 100 : 0}%` }}></div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Grid: Priorities & Workload Breakdown */}
      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Priorities Metrics */}
        <div className="bg-white p-6 md:p-8 rounded-[24px] border border-brand-border shadow-sm space-y-4 hover:shadow-md transition-all">
          <div className="border-b border-brand-border pb-3">
            <h3 className="font-display font-bold text-sm text-brand-text-primary uppercase tracking-wider flex items-center gap-1.5">
              <Flag className="w-4 h-4 text-brand-accent-gold" />
              Priority Distribution
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center py-2">
            <div className="bg-red-50/50 p-4 rounded-xl border border-red-100">
              <span className="text-[10px] text-red-600 font-bold uppercase tracking-wider block">High</span>
              <p className="text-2xl font-bold text-red-700 mt-1">{highTotal}</p>
              <span className="text-[10px] text-brand-text-secondary block mt-0.5">{highCompRate}% done</span>
            </div>
            <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100">
              <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider block">Medium</span>
              <p className="text-2xl font-bold text-amber-700 mt-1">{medTotal}</p>
            </div>
            <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
              <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider block">Low</span>
              <p className="text-2xl font-bold text-emerald-700 mt-1">{lowTotal}</p>
            </div>
          </div>
        </div>

        {/* Member Workload Loader */}
        <div className="bg-white p-6 md:p-8 rounded-[24px] border border-brand-border shadow-sm space-y-4 hover:shadow-md transition-all">
          <div className="border-b border-brand-border pb-3">
            <h3 className="font-display font-bold text-sm text-brand-text-primary uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-4 h-4 text-brand-primary" />
              Member Workload
            </h3>
          </div>

          <div className="space-y-4 max-h-48 overflow-y-auto pr-1">
            {members.map((m) => {
              const userTasks = tasks.filter((t) => t.assigneeId === m.id);
              const userCompleted = userTasks.filter((t) => t.column === "done").length;
              const userActiveCount = userTasks.length - userCompleted;

              return (
                <div key={m.id} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-brand-primary text-white text-[10px] font-bold flex items-center justify-center">
                      {m.name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase()}
                    </div>
                    <span className="font-semibold text-brand-text-primary">{m.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-brand-text-secondary">
                      {userCompleted} solved
                    </span>
                    <span className="font-bold text-brand-primary bg-brand-bg px-2 py-0.5 rounded-full text-[10px]">
                      {userActiveCount} active
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Unassigned Tasks */}
            {(() => {
              const unassignedTasks = tasks.filter((t) => !t.assigneeId);
              return (
                <div className="flex items-center justify-between text-xs border-t border-brand-border/40 pt-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full border border-dashed border-brand-border flex items-center justify-center text-zinc-400">
                      ?
                    </div>
                    <span className="font-semibold text-brand-text-secondary">Unassigned Backup</span>
                  </div>
                  <span className="font-bold text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded-full text-[10px]">
                    {unassignedTasks.length} tasks
                  </span>
                </div>
              );
            })()}
          </div>
        </div>

      </div>

    </div>
  );
};
