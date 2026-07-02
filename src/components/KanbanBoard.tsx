import React, { useState, useEffect } from "react";
import { Project, Task, Comment, WorkspaceMember } from "../types";
import { api } from "../utils/api.js";
import { 
  Calendar, 
  Flag, 
  MessageSquare, 
  Plus, 
  Trash2, 
  X, 
  UserPlus, 
  CornerDownRight, 
  Search,
  Filter,
  CheckCircle2,
  ListFilter
} from "lucide-react";

interface KanbanBoardProps {
  project: Project;
  members: WorkspaceMember[];
  currentUser: { id: string; name: string };
  onTaskChange: () => void; // Trigger refresh of statistics and global logs
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  project,
  members,
  currentUser,
  onTaskChange
}) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");

  // Inline Quick Add State
  const [addingToColumn, setAddingToColumn] = useState<string | null>(null);
  const [quickTitle, setQuickTitle] = useState("");

  // Detailed Modal State
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newCommentText, setNewCommentText] = useState("");
  const [isSavingTask, setIsSavingTask] = useState(false);

  // Load tasks for active project
  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await api.get<{ tasks: Task[] }>(`/tasks?projectId=${project.id}`);
      setTasks(data.tasks);
      setError("");
    } catch (e: any) {
      setError(e.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
    setSelectedTask(null);
  }, [project.id]);

  // Load comments when a task is selected
  const loadComments = async (taskId: string) => {
    try {
      const data = await api.get<{ comments: Comment[] }>(`/comments?taskId=${taskId}`);
      setComments(data.comments);
    } catch (e) {
      console.error("Failed to load comments", e);
    }
  };

  useEffect(() => {
    if (selectedTask) {
      loadComments(selectedTask.id);
    }
  }, [selectedTask?.id]);

  // Handle Drag and Drop
  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData("text/plain", taskId);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDrop = async (e: React.DragEvent, targetColumn: Task["column"]) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("text/plain");
    if (!taskId) return;

    // Optimistic Update
    const originalTasks = [...tasks];
    const taskIdx = tasks.findIndex((t) => t.id === taskId);
    if (taskIdx === -1 || tasks[taskIdx].column === targetColumn) return;

    const movingTask = { ...tasks[taskIdx], column: targetColumn };
    const newTasksList = [...tasks];
    newTasksList[taskIdx] = movingTask;
    setTasks(newTasksList);

    try {
      await api.put(`/tasks/${taskId}`, { column: targetColumn });
      onTaskChange();
    } catch (err) {
      console.error("Failed to update task column in DB, rolling back", err);
      setTasks(originalTasks);
    }
  };

  // Create Task
  const handleCreateTask = async (columnId: Task["column"]) => {
    if (!quickTitle.trim()) {
      setAddingToColumn(null);
      return;
    }

    try {
      const data = await api.post<{ task: Task }>("/tasks", {
        projectId: project.id,
        workspaceId: project.workspaceId,
        title: quickTitle,
        column: columnId,
        priority: "medium",
      });
      
      setTasks((prev) => [...prev, data.task]);
      setQuickTitle("");
      setAddingToColumn(null);
      onTaskChange();
    } catch (err: any) {
      alert(err.message || "Failed to create task");
    }
  };

  // Save changes to selected task (Detail Modal)
  const handleSaveTaskDetails = async (updatedFields: Partial<Task>) => {
    if (!selectedTask) return;
    setIsSavingTask(true);

    try {
      const data = await api.put<{ task: Task }>(`/tasks/${selectedTask.id}`, updatedFields);
      
      // Update locally
      setTasks((prev) => prev.map((t) => (t.id === selectedTask.id ? data.task : t)));
      setSelectedTask(data.task);
      onTaskChange();
    } catch (err: any) {
      alert(err.message || "Failed to update task parameters");
    } finally {
      setIsSavingTask(false);
    }
  };

  // Delete Task
  const handleDeleteTask = async (taskId: string) => {
    if (!confirm("Are you sure you want to delete this task?")) return;

    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      setSelectedTask(null);
      onTaskChange();
    } catch (err: any) {
      alert(err.message || "Failed to delete task");
    }
  };

  // Post Comment
  const handlePostComment = async () => {
    if (!newCommentText.trim() || !selectedTask) return;

    try {
      const data = await api.post<{ comment: Comment }>("/comments", {
        taskId: selectedTask.id,
        text: newCommentText,
      });

      setComments((prev) => [...prev, data.comment]);
      setNewCommentText("");
    } catch (err: any) {
      alert(err.message || "Failed to add comment");
    }
  };

  // Priority styling helpers
  const getPriorityBadge = (priority: Task["priority"]) => {
    switch (priority) {
      case "high":
        return <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-red-50 text-red-600 border border-red-100 flex items-center gap-1"><Flag className="w-3 h-3" /> High</span>;
      case "medium":
        return <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-amber-50 text-amber-600 border border-amber-100 flex items-center gap-1"><Flag className="w-3 h-3" /> Medium</span>;
      default:
        return <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center gap-1"><Flag className="w-3 h-3" /> Low</span>;
    }
  };

  // Filters application
  const filteredTasks = tasks.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (t.description && t.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesPriority = priorityFilter === "all" || t.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  const columns: { id: Task["column"]; label: string; bg: string }[] = [
    { id: "todo", label: "To Do", bg: "bg-brand-bg/25" },
    { id: "in_progress", label: "In Progress", bg: "bg-amber-50/20" },
    { id: "review", label: "Review", bg: "bg-brand-bg/15" },
    { id: "done", label: "Completed", bg: "bg-brand-bg/5" },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-left">
      {/* Project Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-brand-border pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-4.5 h-4.5 rounded-full shadow-inner" style={{ backgroundColor: project.color }}></div>
            <h1 className="text-2xl font-bold font-display text-brand-text-primary">{project.name}</h1>
          </div>
          <p className="text-sm text-brand-text-secondary">{project.description || "Define milestones and drag cards to track completions."}</p>
        </div>

        {/* Board Actions (Search, Priority filter) */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-brand-text-secondary absolute left-3.5 top-3" />
            <input 
              type="text"
              placeholder="Search tasks on board..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 bg-white border border-brand-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary w-56 transition-all"
            />
          </div>

          <div className="flex items-center gap-2 bg-white border border-brand-border px-3 py-2 rounded-xl text-sm text-brand-text-secondary">
            <ListFilter className="w-4 h-4 text-brand-primary" />
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="bg-transparent text-xs font-bold text-brand-text-primary focus:outline-none cursor-pointer"
            >
              <option value="all">All Priorities</option>
              <option value="high">🔴 High Only</option>
              <option value="medium">🟡 Medium Only</option>
              <option value="low">🟢 Low Only</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="py-24 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-primary mx-auto mb-4"></div>
          <p className="text-sm text-brand-text-secondary">Aligning task logs...</p>
        </div>
      ) : (
        /* Columns Grid Container */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {columns.map((col) => {
            const columnTasks = filteredTasks.filter((t) => t.column === col.id);

            return (
              <div 
                key={col.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDrop(e, col.id)}
                className="flex flex-col rounded-[24px] border border-brand-border p-5 space-y-4 bg-white shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Column Title Header */}
                <div className="flex items-center justify-between pb-2.5 border-b border-brand-border/40">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-brand-text-primary tracking-tight font-display">{col.label}</span>
                    <span className="text-xs bg-brand-bg text-brand-primary border border-brand-border px-2 py-0.5 rounded-full font-bold">
                      {columnTasks.length}
                    </span>
                  </div>

                  {/* Add inline card button */}
                  <button 
                    onClick={() => setAddingToColumn(col.id)}
                    className="p-1 hover:bg-brand-bg rounded-lg text-brand-primary transition-all hover:scale-105"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Adding task form */}
                {addingToColumn === col.id && (
                  <div className="bg-white p-4 rounded-xl border-2 border-brand-primary space-y-3 shadow-md animate-fade-in">
                    <textarea
                      placeholder="Type a task title..."
                      value={quickTitle}
                      onChange={(e) => setQuickTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleCreateTask(col.id);
                        }
                      }}
                      className="w-full bg-transparent border-0 resize-none text-xs focus:outline-none focus:ring-0 text-brand-text-primary placeholder-brand-text-secondary"
                      rows={2}
                      autoFocus
                    />
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => setAddingToColumn(null)}
                        className="px-2.5 py-1 text-[11px] text-brand-text-secondary hover:underline"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={() => handleCreateTask(col.id)}
                        className="px-3 py-1 bg-brand-primary text-white text-[11px] font-bold rounded-lg hover:bg-brand-primary-hover"
                      >
                        Add Card
                      </button>
                    </div>
                  </div>
                )}

                {/* Cards List Container */}
                <div className="flex-1 space-y-3.5 overflow-y-auto max-h-[600px] pr-1">
                  {columnTasks.length === 0 ? (
                    <div className="h-24 border border-dashed border-brand-border/60 rounded-[18px] flex items-center justify-center text-[11px] text-brand-text-secondary">
                      Drop cards here
                    </div>
                  ) : (
                    columnTasks.map((task) => {
                      const assignee = members.find((m) => m.id === task.assigneeId);

                      return (
                        <div 
                          key={task.id}
                          draggable
                          onDragStart={(e) => handleDragStart(e, task.id)}
                          onClick={() => setSelectedTask(task)}
                          className="bg-white p-5 rounded-[20px] border border-zinc-100 hover:border-brand-primary/30 shadow-sm hover:shadow-md cursor-pointer transition-all space-y-3.5 text-left group hover:scale-[1.01]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            {getPriorityBadge(task.priority)}
                            <span className="text-[10px] text-brand-text-secondary font-mono">
                              #{task.id.replace("task_", "").substring(0, 4).toUpperCase()}
                            </span>
                          </div>

                          <h3 className="text-xs sm:text-sm font-bold text-brand-text-primary group-hover:text-brand-primary transition-colors leading-snug">
                            {task.title}
                          </h3>

                          {task.description && (
                            <p className="text-xs text-brand-text-secondary line-clamp-2">
                              {task.description}
                            </p>
                          )}

                          <div className="flex items-center justify-between pt-2.5 border-t border-brand-border/40 text-[10px] text-brand-text-secondary">
                            <div className="flex items-center gap-2">
                              {task.dueDate && (
                                <span className="flex items-center gap-1 bg-brand-bg/40 px-1.5 py-0.5 rounded text-[10px] text-brand-primary">
                                  <Calendar className="w-3 h-3" />
                                  {task.dueDate}
                                </span>
                              )}
                            </div>

                            {/* Assignee Avatar */}
                            {assignee ? (
                              <div className="w-5.5 h-5.5 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold font-mono text-[9px]" title={assignee.name}>
                                {assignee.name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase()}
                              </div>
                            ) : (
                              <div className="w-5.5 h-5.5 rounded-full border border-dashed border-brand-border flex items-center justify-center text-zinc-400" title="Unassigned">
                                <UserPlus className="w-3 h-3" />
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Task Details Modal (Right side drawer or center modal) */}
      {selectedTask && (
        <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl border border-brand-border shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-slide-up">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-brand-border bg-brand-bg/10">
              <div className="flex items-center gap-2.5">
                <span className="text-xs bg-brand-primary/10 text-brand-primary font-bold px-2 py-0.5 rounded-full">
                  Task Detail
                </span>
                <span className="text-xs text-brand-text-secondary font-mono">
                  #{selectedTask.id.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => handleDeleteTask(selectedTask.id)}
                  className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete task"
                >
                  <Trash2 className="w-4.5 h-4.5" />
                </button>
                <button 
                  onClick={() => setSelectedTask(null)}
                  className="p-1.5 text-brand-text-secondary hover:bg-brand-bg rounded-lg transition-colors"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="flex-1 overflow-y-auto p-6 grid md:grid-cols-12 gap-8 text-left">
              
              {/* Left Column: Title & Description (7 columns) */}
              <div className="md:col-span-7 space-y-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">Task Title</label>
                  <input
                    type="text"
                    defaultValue={selectedTask.title}
                    onBlur={(e) => handleSaveTaskDetails({ title: e.target.value })}
                    className="w-full text-lg font-bold font-display text-brand-text-primary border-b border-transparent hover:border-brand-border focus:border-brand-primary focus:outline-none pb-1"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">Description</label>
                  <textarea
                    defaultValue={selectedTask.description || ""}
                    placeholder="Describe this core deliverable, design parameters, or meeting links..."
                    onBlur={(e) => handleSaveTaskDetails({ description: e.target.value })}
                    rows={4}
                    className="w-full text-xs text-brand-text-primary border border-brand-border rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary"
                  />
                </div>

                {/* Comments Section */}
                <div className="space-y-4 pt-4 border-t border-brand-border/60">
                  <h4 className="font-display font-bold text-sm text-brand-text-primary flex items-center gap-1.5">
                    <MessageSquare className="w-4.5 h-4.5 text-brand-primary" />
                    Comment Stream ({comments.length})
                  </h4>

                  {/* Comment Input */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add an update or resource link..."
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handlePostComment();
                        }
                      }}
                      className="flex-1 text-xs border border-brand-border rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand-primary"
                    />
                    <button
                      onClick={handlePostComment}
                      className="px-3 py-2 bg-brand-primary text-white text-xs font-bold rounded-xl hover:bg-brand-primary-hover"
                    >
                      Post
                    </button>
                  </div>

                  {/* Comments List */}
                  <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                    {comments.length === 0 ? (
                      <p className="text-[11px] text-brand-text-secondary italic">No updates posted yet.</p>
                    ) : (
                      comments.map((comm) => (
                        <div key={comm.id} className="bg-brand-bg/30 p-2.5 rounded-xl space-y-1 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-brand-primary">{comm.userName}</span>
                            <span className="text-[9px] text-brand-text-secondary">
                              {new Date(comm.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-brand-text-primary leading-relaxed">{comm.text}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Parameters & Metadata (5 columns) */}
              <div className="md:col-span-5 bg-brand-bg/25 border border-brand-border rounded-xl p-4.5 space-y-4 h-fit">
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-brand-primary mb-2">Attributes</h4>

                {/* Column State */}
                <div className="space-y-1">
                  <span className="text-[10px] text-brand-text-secondary block font-semibold">Status Column</span>
                  <select
                    value={selectedTask.column}
                    onChange={(e) => handleSaveTaskDetails({ column: e.target.value as any })}
                    className="w-full text-xs font-semibold bg-white border border-brand-border rounded-lg p-1.5 focus:outline-none focus:ring-1 focus:ring-brand-primary text-brand-text-primary"
                  >
                    <option value="todo">To Do</option>
                    <option value="in_progress">In Progress</option>
                    <option value="review">Review</option>
                    <option value="done">Completed</option>
                  </select>
                </div>

                {/* Priority */}
                <div className="space-y-1">
                  <span className="text-[10px] text-brand-text-secondary block font-semibold">Priority</span>
                  <select
                    value={selectedTask.priority}
                    onChange={(e) => handleSaveTaskDetails({ priority: e.target.value as any })}
                    className="w-full text-xs font-semibold bg-white border border-brand-border rounded-lg p-1.5 focus:outline-none focus:ring-1 focus:ring-brand-primary text-brand-text-primary"
                  >
                    <option value="high">🔴 High</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="low">🟢 Low</option>
                  </select>
                </div>

                {/* Assignee */}
                <div className="space-y-1">
                  <span className="text-[10px] text-brand-text-secondary block font-semibold">Assignee</span>
                  <select
                    value={selectedTask.assigneeId || ""}
                    onChange={(e) => handleSaveTaskDetails({ assigneeId: e.target.value || undefined })}
                    className="w-full text-xs font-semibold bg-white border border-brand-border rounded-lg p-1.5 focus:outline-none focus:ring-1 focus:ring-brand-primary text-brand-text-primary"
                  >
                    <option value="">Unassigned</option>
                    {members.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Due Date */}
                <div className="space-y-1">
                  <span className="text-[10px] text-brand-text-secondary block font-semibold">Due Date</span>
                  <input
                    type="date"
                    value={selectedTask.dueDate || ""}
                    onChange={(e) => handleSaveTaskDetails({ dueDate: e.target.value || undefined })}
                    className="w-full text-xs bg-white border border-brand-border rounded-lg p-1.5 focus:outline-none focus:ring-1 focus:ring-brand-primary text-brand-text-primary"
                  />
                </div>

                {isSavingTask && (
                  <div className="text-[10px] text-brand-primary font-bold animate-pulse text-right">
                    Syncing updates...
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
