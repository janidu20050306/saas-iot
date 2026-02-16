"use client";

import { useState } from "react";
import { Users, Mail, Shield, MoreVertical, UserPlus, Crown, X } from "lucide-react";
import { useToast } from "@/components/ToastProvider";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "owner" | "admin" | "member" | "viewer";
  status: "active" | "pending" | "suspended";
  joinedDate: string;
  lastActive: string;
  avatar?: string;
}

const mockTeamMembers: TeamMember[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@energypulse.com",
    role: "owner",
    status: "active",
    joinedDate: "2025-11-01",
    lastActive: "2 minutes ago",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@energypulse.com",
    role: "admin",
    status: "active",
    joinedDate: "2025-11-15",
    lastActive: "1 hour ago",
  },
  {
    id: "3",
    name: "Mike Chen",
    email: "mike@energypulse.com",
    role: "member",
    status: "active",
    joinedDate: "2025-12-01",
    lastActive: "3 hours ago",
  },
  {
    id: "4",
    name: "Emma Wilson",
    email: "emma@energypulse.com",
    role: "viewer",
    status: "pending",
    joinedDate: "2026-02-10",
    lastActive: "Never",
  },
];

export function TeamManagement() {
  const { showToast } = useToast();
  const [members, setMembers] = useState<TeamMember[]>(mockTeamMembers);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<TeamMember["role"]>("member");

  const roleColors = {
    owner: "bg-violet-500/10 text-violet-500 border-violet-500/20",
    admin: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    member: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    viewer: "bg-gray-500/10 text-gray-500 border-gray-500/20",
  };

  const roleIcons = {
    owner: Crown,
    admin: Shield,
    member: Users,
    viewer: Users,
  };

  const statusColors = {
    active: "bg-emerald-500/10 text-emerald-500",
    pending: "bg-amber-500/10 text-amber-500",
    suspended: "bg-red-500/10 text-red-500",
  };

  const handleInvite = () => {
    if (!inviteEmail) {
      showToast("error", "Please enter an email address");
      return;
    }

    const newMember: TeamMember = {
      id: String(members.length + 1),
      name: inviteEmail.split("@")[0],
      email: inviteEmail,
      role: inviteRole,
      status: "pending",
      joinedDate: new Date().toISOString().split("T")[0],
      lastActive: "Never",
    };

    setMembers([...members, newMember]);
    showToast("success", `Invitation sent to ${inviteEmail}`);
    setIsInviteModalOpen(false);
    setInviteEmail("");
    setInviteRole("member");
  };

  const handleRemoveMember = (memberId: string) => {
    setMembers(members.filter((m) => m.id !== memberId));
    showToast("success", "Team member removed");
  };

  const handleChangeRole = (memberId: string, newRole: TeamMember["role"]) => {
    setMembers(
      members.map((m) => (m.id === memberId ? { ...m, role: newRole } : m))
    );
    showToast("success", "Role updated successfully");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Team Management</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Manage team members and their access levels
          </p>
        </div>
        <button
          onClick={() => setIsInviteModalOpen(true)}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2 shadow-lg shadow-emerald-500/20"
        >
          <UserPlus className="h-5 w-5" />
          Invite Member
        </button>
      </div>

      {/* Team Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="text-sm text-muted-foreground mb-1">Total Members</div>
          <div className="text-2xl font-bold">{members.length}</div>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="text-sm text-muted-foreground mb-1">Active</div>
          <div className="text-2xl font-bold text-emerald-500">
            {members.filter((m) => m.status === "active").length}
          </div>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="text-sm text-muted-foreground mb-1">Pending</div>
          <div className="text-2xl font-bold text-amber-500">
            {members.filter((m) => m.status === "pending").length}
          </div>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="text-sm text-muted-foreground mb-1">Admins</div>
          <div className="text-2xl font-bold text-violet-500">
            {members.filter((m) => m.role === "admin" || m.role === "owner").length}
          </div>
        </div>
      </div>

      {/* Team Members List */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="text-left p-4 text-sm font-semibold">Member</th>
                <th className="text-left p-4 text-sm font-semibold">Role</th>
                <th className="text-left p-4 text-sm font-semibold">Status</th>
                <th className="text-left p-4 text-sm font-semibold">Joined</th>
                <th className="text-left p-4 text-sm font-semibold">Last Active</th>
                <th className="text-right p-4 text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => {
                const RoleIcon = roleIcons[member.role];
                return (
                  <tr key={member.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center text-white font-semibold">
                          {member.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium">{member.name}</div>
                          <div className="text-sm text-muted-foreground">{member.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${roleColors[member.role]}`}>
                        <RoleIcon className="h-3 w-3" />
                        {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[member.status]}`}>
                        {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">
                      {new Date(member.joinedDate).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{member.lastActive}</td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        {member.role !== "owner" && (
                          <>
                            <select
                              value={member.role}
                              onChange={(e) => handleChangeRole(member.id, e.target.value as TeamMember["role"])}
                              className="px-2 py-1 rounded border border-border bg-background text-xs"
                            >
                              <option value="admin">Admin</option>
                              <option value="member">Member</option>
                              <option value="viewer">Viewer</option>
                            </select>
                            <button
                              onClick={() => handleRemoveMember(member.id)}
                              className="p-1 hover:bg-red-500/10 text-red-500 rounded transition-colors"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md rounded-xl border border-border bg-card shadow-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Invite Team Member</h3>
              <button
                onClick={() => setIsInviteModalOpen(false)}
                className="rounded-lg p-2 hover:bg-muted transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Email Address</label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="colleague@company.com"
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Role</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as TeamMember["role"])}
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                >
                  <option value="admin">Admin - Full access except billing</option>
                  <option value="member">Member - Can manage devices and view analytics</option>
                  <option value="viewer">Viewer - Read-only access</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setIsInviteModalOpen(false)}
                  className="flex-1 px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleInvite}
                  className="flex-1 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors shadow-lg shadow-emerald-500/20"
                >
                  Send Invitation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
