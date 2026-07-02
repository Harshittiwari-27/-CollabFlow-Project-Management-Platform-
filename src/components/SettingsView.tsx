import React, { useState } from "react";
import { Workspace } from "../types";
import { api } from "../utils/api.js";
import { Settings, UserPlus, Users, CheckCircle2, RefreshCw } from "lucide-react";

interface SettingsViewProps {
  workspace: Workspace;
  onWorkspaceUpdated: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  workspace,
  onWorkspaceUpdated
}) => {
  const [name, setName] = useState(workspace.name);
  const [inviteEmail, setInviteEmail] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [isInviting, setIsInviting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleUpdateName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setIsUpdating(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      // Direct post to recreate or update workspace name
      await api.post(`/workspaces`, { name });
      setSuccessMsg("Workspace properties updated successfully.");
      onWorkspaceUpdated();
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to update workspace name");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setIsInviting(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      await api.post(`/workspaces/invite`, {
        workspaceId: workspace.id,
        email: inviteEmail
      });
      setSuccessMsg(`Successfully invited ${inviteEmail} to collaborate.`);
      setInviteEmail("");
      onWorkspaceUpdated();
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to invite member");
    } finally {
      setIsInviting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in text-left">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold font-display text-brand-primary">Workspace Settings</h1>
        <p className="text-sm text-brand-text-secondary">Configure branding assets, rename workspace categories, or invite team members.</p>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          {successMsg}
        </div>
      )}

      {errorMsg && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-xs font-semibold rounded-xl">
          ⚠️ {errorMsg}
        </div>
      )}

      {/* Grid: Forms */}
      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Left: General Settings Form */}
        <div className="bg-white p-6 md:p-8 rounded-[24px] border border-brand-border shadow-sm space-y-4 hover:shadow-md transition-all duration-300">
          <h3 className="font-display font-bold text-sm uppercase tracking-wider text-brand-primary flex items-center gap-1.5 border-b border-brand-border pb-3">
            <Settings className="w-4.5 h-4.5" />
            General Information
          </h3>

          <form onSubmit={handleUpdateName} className="space-y-4 pt-1">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">Workspace Label</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-xs border border-brand-border rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary font-semibold text-brand-text-primary"
              />
            </div>

            <button
              type="submit"
              disabled={isUpdating}
              className="px-4 py-2.5 bg-brand-primary hover:bg-brand-primary-hover disabled:bg-zinc-300 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center gap-2 uppercase tracking-wider"
            >
              {isUpdating && <RefreshCw className="w-4.5 h-4.5 animate-spin" />}
              Save Workspace
            </button>
          </form>
        </div>

        {/* Right: Invite Members Form */}
        <div className="bg-white p-6 md:p-8 rounded-[24px] border border-brand-border shadow-sm space-y-4 hover:shadow-md transition-all duration-300">
          <h3 className="font-display font-bold text-sm uppercase tracking-wider text-brand-primary flex items-center gap-1.5 border-b border-brand-border pb-3">
            <UserPlus className="w-4.5 h-4.5" />
            Invite Collaborators
          </h3>

          <form onSubmit={handleInvite} className="space-y-4 pt-1">
            <p className="text-xs text-brand-text-secondary leading-relaxed">
              Input a teammate's corporate or private email. We will register them instantly and load them into active task selectors.
            </p>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">Member Email</label>
              <input
                type="email"
                required
                placeholder="teammate@company.io"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="w-full text-xs border border-brand-border rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={isInviting}
              className="px-4 py-2.5 bg-brand-primary hover:bg-brand-primary-hover disabled:bg-zinc-300 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center gap-2 uppercase tracking-wider"
            >
              {isInviting && <RefreshCw className="w-4.5 h-4.5 animate-spin" />}
              Send Invite
            </button>
          </form>
        </div>

      </div>

      {/* Team Roster Grid */}
      <div className="bg-white p-6 md:p-8 rounded-[24px] border border-brand-border shadow-sm space-y-4 hover:shadow-md transition-all duration-300">
        <h3 className="font-display font-bold text-sm uppercase tracking-wider text-brand-primary flex items-center gap-1.5 border-b border-brand-border pb-3">
          <Users className="w-4.5 h-4.5" />
          Collaborator Roster ({workspace.members.length})
        </h3>

        <div className="divide-y divide-brand-border/45">
          {workspace.members.map((member) => (
            <div key={member.id} className="py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-primary text-white text-[11px] font-bold flex items-center justify-center font-mono">
                  {member.name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase()}
                </div>
                <div className="text-left leading-tight">
                  <h4 className="text-xs font-bold text-brand-text-primary">{member.name}</h4>
                  <p className="text-[10px] text-brand-text-secondary font-mono">{member.email}</p>
                </div>
              </div>

              <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${member.role === "Owner" ? "bg-amber-50 text-brand-accent-gold border border-amber-100" : "bg-brand-bg text-brand-primary border border-brand-primary/15"}`}>
                {member.role}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
