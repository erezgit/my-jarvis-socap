"use client";

import { useState } from "react";
import { Users, Search, Filter, MoreVertical, CheckCircle, XCircle, Clock } from "lucide-react";

// Sample user data - in production this would come from Supabase
const sampleUsers = [
  {
    id: "1",
    email: "erez@example.com",
    name: "Erez",
    status: "active",
    role: "admin",
    lastActive: "Just now",
    sessionsCount: 142,
    createdAt: "Dec 2024",
  },
  {
    id: "2",
    email: "user2@example.com",
    name: "Test User",
    status: "active",
    role: "user",
    lastActive: "2 hours ago",
    sessionsCount: 23,
    createdAt: "Jan 2026",
  },
  {
    id: "3",
    email: "demo@example.com",
    name: "Demo Account",
    status: "inactive",
    role: "user",
    lastActive: "3 days ago",
    sessionsCount: 5,
    createdAt: "Jan 2026",
  },
];

const statusConfig = {
  active: { icon: CheckCircle, color: "text-[#3fb950]", bg: "bg-[#1a3b1a]" },
  inactive: { icon: XCircle, color: "text-[#6e7681]", bg: "bg-[#333]" },
  pending: { icon: Clock, color: "text-[#d29922]", bg: "bg-[#3b3b00]" },
};

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredUsers = sampleUsers.filter((user) => {
    const matchesSearch =
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <div className="flex items-center gap-3">
          <Users className="w-5 h-5 text-[#58a6ff]" />
          <h1 className="text-lg font-bold text-[#e0e0e0]">User Management</h1>
        </div>
        <span className="text-xs text-[#6e7681]">{sampleUsers.length} users</span>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 px-5 py-3 border-b border-[#333]">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6e7681]" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#252525] border border-[#333] rounded-lg text-sm text-[#e0e0e0] placeholder-[#6e7681] focus:outline-none focus:border-[#58a6ff]"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#6e7681]" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#252525] border border-[#333] rounded-lg px-3 py-2 text-sm text-[#e0e0e0] focus:outline-none focus:border-[#58a6ff]"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="p-5">
        <div className="bg-card rounded-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-3 px-4 text-xs font-medium text-[#6e7681] uppercase tracking-wider">User</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-[#6e7681] uppercase tracking-wider">Status</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-[#6e7681] uppercase tracking-wider">Role</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-[#6e7681] uppercase tracking-wider">Sessions</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-[#6e7681] uppercase tracking-wider">Last Active</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-[#6e7681] uppercase tracking-wider">Joined</th>
                <th className="py-3 px-4"></th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => {
                const StatusIcon = statusConfig[user.status as keyof typeof statusConfig]?.icon || Clock;
                const statusColor = statusConfig[user.status as keyof typeof statusConfig]?.color || "text-[#6e7681]";
                const statusBg = statusConfig[user.status as keyof typeof statusConfig]?.bg || "bg-[#333]";

                return (
                  <tr key={user.id} className="border-b border-[#333] hover:bg-[#252525] transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#58a6ff] flex items-center justify-center text-white text-sm font-medium">
                          {user.name[0].toUpperCase()}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-[#e6edf3]">{user.name}</div>
                          <div className="text-xs text-[#6e7681]">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full ${statusBg}`}>
                        <StatusIcon className={`w-3 h-3 ${statusColor}`} />
                        <span className={`text-xs capitalize ${statusColor}`}>{user.status}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-2 py-1 rounded ${
                        user.role === "admin"
                          ? "bg-[#1a3b5c] text-[#58a6ff]"
                          : "bg-[#333] text-[#8b949e]"
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-[#c9d1d9]">{user.sessionsCount}</td>
                    <td className="py-3 px-4 text-sm text-[#8b949e]">{user.lastActive}</td>
                    <td className="py-3 px-4 text-sm text-[#8b949e]">{user.createdAt}</td>
                    <td className="py-3 px-4">
                      <button className="p-1 hover:bg-[#333] rounded transition-colors">
                        <MoreVertical className="w-4 h-4 text-[#6e7681]" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredUsers.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-sm text-[#6e7681]">No users found matching your criteria</p>
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-card rounded-lg p-4">
            <div className="text-2xl font-bold text-[#e0e0e0]">{sampleUsers.length}</div>
            <div className="text-xs text-[#6e7681]">Total Users</div>
          </div>
          <div className="bg-card rounded-lg p-4">
            <div className="text-2xl font-bold text-[#3fb950]">
              {sampleUsers.filter((u) => u.status === "active").length}
            </div>
            <div className="text-xs text-[#6e7681]">Active Users</div>
          </div>
          <div className="bg-card rounded-lg p-4">
            <div className="text-2xl font-bold text-[#58a6ff]">
              {sampleUsers.reduce((sum, u) => sum + u.sessionsCount, 0)}
            </div>
            <div className="text-xs text-[#6e7681]">Total Sessions</div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 p-4 bg-[#1e1e1e] border border-[#333] rounded-lg">
          <p className="text-xs text-[#6e7681]">
            User data is stored in Supabase. This page shows sample data for demonstration.
          </p>
        </div>
      </div>
    </div>
  );
}
