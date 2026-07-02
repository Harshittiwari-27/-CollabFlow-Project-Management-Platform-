import React, { useState } from "react";
import { Project } from "../types";
import { api } from "../utils/api.js";
import { FolderGit2, Edit3, Trash2, Plus, X, Calendar } from "lucide-react";

interface ProjectsViewProps {
  projects: Project[];
  workspaceId: string;
  onProjectsChanged: () => void;
  onSelectProject: (projectId: string) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  projects,
  workspaceId,
  onProjectsChanged,
  onSelectProject
}) => {
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("#40674D");

  const colors = ["#40674D", "#D9A35F", "#3b82f6", "#ef4444", "#a855f7", "#ec4899", "#14b8a6"];

  const handleOpenAdd = () => {
    setName("");
    setDescription("");
    setColor("#40674D");
    setIsAdding(true);
    setEditingProject(null);
  };

  const handleOpenEdit = (proj: Project, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering project load on row click
    setEditingProject(proj);
    setName(proj.name);
    setDescription(proj.description || "");
    setColor(proj.color);
    setIsAdding(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      if (editingProject) {
        // Edit API
        await api.put(`/projects/${editingProject.id}`, { name, description, color });
      } else {
        // Create API
        await api.post("/projects", { workspaceId, name, description, color });
      }
      onProjectsChanged();
      setIsAdding(false);
      setEditingProject(null);
    } catch (err: any) {
      alert(err.message || "Failed to save project");
    }
  };

  const handleDelete = async (projId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this project? All associated tasks, checklists, and comments will be permanently destroyed.")) return;

    try {
      await api.delete(`/projects/${projId}`);
      onProjectsChanged();
    } catch (err: any) {
      alert(err.message || "Failed to delete project");
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-left">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-brand-primary">Projects Core</h1>
          <p className="text-sm text-brand-text-secondary">Track visual project parameters or add new design sprints.</p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-primary-hover text-white px-4 py-2.5 rounded-xl text-sm font-medium shadow-sm transition-all self-start"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      {/* Main projects list / grid */}
      {projects.length === 0 ? (
        <div className="bg-white py-16 text-center border border-brand-border rounded-[32px] shadow-sm space-y-4">
          <FolderGit2 className="w-16 h-16 text-zinc-300 mx-auto" />
          <div className="space-y-1">
            <h3 className="font-display font-bold text-base text-brand-text-primary">No projects launched yet</h3>
            <p className="text-sm text-brand-text-secondary max-w-sm mx-auto">Create separate categories for each client, marketing campaign, or core product release.</p>
          </div>
          <button 
            onClick={handleOpenAdd}
            className="px-4 py-2 bg-brand-primary text-white text-xs font-semibold rounded-lg hover:bg-brand-primary-hover transition-all"
          >
            Launch Project
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <div 
              key={proj.id}
              onClick={() => onSelectProject(proj.id)}
              className="bg-white rounded-[24px] border border-brand-border hover:border-brand-primary/20 shadow-sm hover:shadow-md transition-all p-6 flex flex-col justify-between h-52 cursor-pointer group text-left"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-4 h-4 rounded-full shadow-inner" style={{ backgroundColor: proj.color }}></div>
                  
                  {/* Actions buttons */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={(e) => handleOpenEdit(proj, e)}
                      className="p-1 hover:bg-brand-bg rounded text-brand-text-secondary hover:text-brand-primary transition-all"
                      title="Edit project properties"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={(e) => handleDelete(proj.id, e)}
                      className="p-1 hover:bg-red-50 rounded text-red-500 hover:text-red-600 transition-all"
                      title="Delete project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display font-bold text-brand-text-primary group-hover:text-brand-primary transition-colors text-base line-clamp-1">
                    {proj.name}
                  </h3>
                  <p className="text-xs text-brand-text-secondary line-clamp-3 leading-relaxed">
                    {proj.description || "No project goals drafted yet."}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-brand-border/45 flex items-center justify-between text-[11px] text-brand-text-secondary">
                <span className="flex items-center gap-1 font-mono">
                  <Calendar className="w-3.5 h-3.5 text-brand-primary" />
                  {new Date(proj.createdAt).toLocaleDateString()}
                </span>
                <span className="font-semibold text-brand-primary group-hover:underline">View Board &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Project Slider Modal */}
      {(isAdding || editingProject) && (
        <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl border border-brand-border shadow-2xl overflow-hidden animate-slide-up">
            <div className="flex items-center justify-between p-5 border-b border-brand-border bg-brand-bg/10">
              <h3 className="font-display font-bold text-brand-text-primary text-sm uppercase tracking-wider">
                {editingProject ? "Edit Project Properties" : "Launch New Project"}
              </h3>
              <button 
                onClick={() => { setIsAdding(false); setEditingProject(null); }}
                className="p-1 text-brand-text-secondary hover:bg-brand-bg rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">Project Name</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Acme Website Revamp"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs border border-brand-border rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">Project Goals / Description</label>
                <textarea 
                  rows={3}
                  placeholder="Outline the core objective, design scopes, or target timeline..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full text-xs border border-brand-border rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-primary uppercase tracking-wider block mb-1">Brand Palette Tag</label>
                <div className="flex gap-2">
                  {colors.map((c) => (
                    <button 
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`w-6 h-6 rounded-full border-2 transition-transform shadow-sm ${color === c ? "scale-125 border-brand-primary" : "border-transparent"}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-brand-primary text-white font-bold text-xs rounded-xl shadow-sm hover:bg-brand-primary-hover transition-all mt-4 uppercase tracking-wider"
              >
                {editingProject ? "Apply Updates" : "Initialize Project"}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
