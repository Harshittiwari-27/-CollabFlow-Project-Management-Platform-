import React, { useState } from "react";
import { Task, Project, WorkspaceMember } from "../types";
import { Search, ListFilter, Calendar, Flag, UserPlus, Layers } from "lucide-react";

interface TasksViewProps {
  tasks: Task[];
  projects: Project[];
  members: WorkspaceMember[];
  onSelectTask: (task: Task) => void;
}

export const TasksView: React.FC<TasksViewProps> = ({
  tasks,
  projects,
  members,
  onSelectTask
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [projectFilter, setProjectFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  // Filter tasks based on settings
  const filteredTasks = tasks.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (t.description && t.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesProject = projectFilter === "all" || t.projectId === projectFilter;
    const matchesStatus = statusFilter === "all" || t.column === statusFilter;
    const matchesPriority = priorityFilter === "all" || t.priority === priorityFilter;

    return matchesSearch && matchesProject && matchesStatus && matchesPriority;
  });

  const getPriorityBadge = (priority: Task["priority"]) => {
    switch (priority) {
      case "high":
        return <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-red-50 text-red-600 border border-red-100">High</span>;
      case "medium":
        return <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-50 text-amber-600 border border-amber-100">Medium</span>;
      default:
        return <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-50 text-emerald-600 border border-emerald-100">Low</span>;
    }
  };

  const getStatusLabel = (column: Task["column"]) => {
    switch (column) {
      case "todo":
        return <span className="text-[11px] font-semibold text-zinc-600 uppercase font-mono tracking-wider">To Do</span>;
      case "in_progress":
        return <span className="text-[11px] font-semibold text-amber-600 uppercase font-mono tracking-wider">In Progress</span>;
      case "review":
        return <span className="text-[11px] font-semibold text-brand-primary uppercase font-mono tracking-wider">Review Queue</span>;
      default:
        return <span className="text-[11px] font-semibold text-emerald-600 uppercase font-mono tracking-wider line-through">Completed</span>;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in text-left">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold font-display text-brand-primary">All Tasks Spreadsheet</h1>
        <p className="text-sm text-brand-text-secondary">Workspace-wide spreadsheet layout. Double click or click any task to review detailed attributes.</p>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-5 rounded-[24px] border border-brand-border shadow-sm flex flex-wrap gap-4 items-center justify-between hover:shadow-md transition-all">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-brand-text-secondary absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search keywords or descriptions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-2 bg-brand-bg/10 border border-brand-border rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-brand-primary w-full"
          />
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Project Filter */}
          <div className="flex items-center gap-1.5 bg-brand-bg/20 border border-brand-border px-3 py-1.5 rounded-xl text-xs">
            <span className="text-brand-text-secondary font-semibold">Project:</span>
            <select
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
              className="bg-transparent font-bold text-brand-text-primary focus:outline-none cursor-pointer"
            >
              <option value="all">All Projects</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1.5 bg-brand-bg/20 border border-brand-border px-3 py-1.5 rounded-xl text-xs">
            <span className="text-brand-text-secondary font-semibold">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent font-bold text-brand-text-primary focus:outline-none cursor-pointer"
            >
              <option value="all">All Columns</option>
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="review">Review</option>
              <option value="done">Completed</option>
            </select>
          </div>

          {/* Priority Filter */}
          <div className="flex items-center gap-1.5 bg-brand-bg/20 border border-brand-border px-3 py-1.5 rounded-xl text-xs">
            <span className="text-brand-text-secondary font-semibold">Priority:</span>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="bg-transparent font-bold text-brand-text-primary focus:outline-none cursor-pointer"
            >
              <option value="all">All Priorities</option>
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Spreadsheet grid */}
      <div className="bg-white border border-brand-border rounded-[24px] shadow-sm overflow-hidden hover:shadow-md transition-all">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-brand-bg/40 border-b border-brand-border text-brand-text-secondary uppercase tracking-wider font-bold">
                <th className="py-3 px-4">Task Name</th>
                <th className="py-3 px-4">Project Scope</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">Status Column</th>
                <th className="py-3 px-4">Due Date</th>
                <th className="py-3 px-4">Assignee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/45">
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-brand-text-secondary">
                    <Layers className="w-10 h-10 text-zinc-300 mx-auto mb-2" />
                    No matching task deliverables logged.
                  </td>
                </tr>
              ) : (
                filteredTasks.map((t) => {
                  const proj = projects.find((p) => p.id === t.projectId);
                  const assignee = members.find((m) => m.id === t.assigneeId);

                  return (
                    <tr
                      key={t.id}
                      onClick={() => onSelectTask(t)}
                      className="hover:bg-brand-bg/10 cursor-pointer transition-colors"
                    >
                      <td className="py-3.5 px-4 font-bold text-brand-text-primary text-[13px]">
                        {t.title}
                        {t.description && (
                          <span className="block text-[10px] text-brand-text-secondary font-normal line-clamp-1">
                            {t.description}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-brand-text-secondary">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: proj?.color || "#e5e7eb" }}></span>
                          {proj ? proj.name : "N/A"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">{getPriorityBadge(t.priority)}</td>
                      <td className="py-3.5 px-4">{getStatusLabel(t.column)}</td>
                      <td className="py-3.5 px-4 font-mono text-brand-text-secondary">
                        {t.dueDate ? (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-brand-primary" />
                            {t.dueDate}
                          </span>
                        ) : (
                          "No Due Date"
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        {assignee ? (
                          <div className="flex items-center gap-1.5">
                            <div className="w-5 h-5 rounded-full bg-brand-primary text-white text-[9px] font-bold flex items-center justify-center">
                              {assignee.name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase()}
                            </div>
                            <span className="font-medium text-brand-text-primary text-[11px]">{assignee.name}</span>
                          </div>
                        ) : (
                          <span className="text-[11px] text-zinc-400 italic">Unassigned</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
