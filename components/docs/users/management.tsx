"use client";

import {
  Users,
  UserCheck,
  UserX,
  Clock,
  Shield,
  Search,
  Filter,
  Eye,
  Settings,
  Database,
  Activity,
  Key,
  Mail,
  Calendar,
  Hash,
  CheckCircle,
  AlertCircle,
  Info,
} from "lucide-react";

// User Statuses
const userStatuses = [
  {
    status: "Active",
    color: "#3fb950",
    icon: UserCheck,
    description: "User has verified email and can access all features",
  },
  {
    status: "Inactive",
    color: "#6e7681",
    icon: UserX,
    description: "User account is disabled or deactivated",
  },
  {
    status: "Pending",
    color: "#f0883e",
    icon: Clock,
    description: "User registered but email not yet verified",
  },
];

// Sample User Data
const sampleUsers = [
  {
    id: "usr_001",
    name: "Erez Admin",
    email: "erez@example.com",
    role: "Admin",
    status: "Active",
    statusColor: "#3fb950",
    sessions: 150,
    lastActive: "2024-01-15",
  },
  {
    id: "usr_002",
    name: "Test User",
    email: "test@example.com",
    role: "User",
    status: "Active",
    statusColor: "#3fb950",
    sessions: 15,
    lastActive: "2024-01-14",
  },
  {
    id: "usr_003",
    name: "Demo Account",
    email: "demo@example.com",
    role: "User",
    status: "Pending",
    statusColor: "#f0883e",
    sessions: 5,
    lastActive: "2024-01-10",
  },
];

// Key Metrics
const keyMetrics = [
  {
    label: "Total Users",
    value: "3",
    icon: Users,
    color: "#58a6ff",
  },
  {
    label: "Active Users",
    value: "2",
    icon: UserCheck,
    color: "#3fb950",
  },
  {
    label: "Total Sessions",
    value: "170",
    icon: Activity,
    color: "#a78bfa",
  },
];

// User Roles
const userRoles = [
  {
    role: "Admin",
    color: "#f0883e",
    icon: Shield,
    permissions: [
      "Full access to all features",
      "Manage users and roles",
      "Access analytics dashboard",
    ],
  },
  {
    role: "User",
    color: "#58a6ff",
    icon: Users,
    permissions: [
      "Standard access to platform",
      "Access to workspace",
      "Chat and documentation",
    ],
  },
];

// Actions Available
const actionsAvailable = [
  {
    action: "Search Users",
    icon: Search,
    description: "Find users by name or email",
    color: "#58a6ff",
  },
  {
    action: "Filter by Status",
    icon: Filter,
    description: "Filter by active, inactive, or pending",
    color: "#3fb950",
  },
  {
    action: "View Details",
    icon: Eye,
    description: "See full user profile and activity",
    color: "#a78bfa",
  },
  {
    action: "Manage Roles",
    icon: Settings,
    description: "Assign or modify user roles",
    color: "#f0883e",
  },
];

export default function Management() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Users Management</h1>
              <p className="text-sm text-[#6e7681]">User administration and access control</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            My Jarvis Platform
          </div>
        </div>

        {/* Overview Banner */}
        <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <Database className="w-5 h-5 text-[#58a6ff]" />
            <div>
              <p className="text-sm text-[#e6edf3] font-medium">Overview</p>
              <p className="text-sm text-[#8b949e]">
                User data is stored and managed in Supabase, providing secure authentication and real-time data synchronization.
              </p>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Metrics</h2>
          <div className="grid grid-cols-3 gap-4">
            {keyMetrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.label}
                  className="bg-[#1e1e1e] rounded-xl p-5 border-l-4"
                  style={{ borderColor: metric.color }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#6e7681] mb-1">{metric.label}</p>
                      <p className="text-3xl font-bold" style={{ color: metric.color }}>
                        {metric.value}
                      </p>
                    </div>
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${metric.color}20` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: metric.color }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* User Statuses Table */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">User Statuses</h2>
          <div className="overflow-hidden rounded-lg border border-[#333]">
            <table className="w-full">
              <thead>
                <tr className="bg-[#1e1e1e]">
                  <th className="text-left text-xs font-medium text-[#6e7681] uppercase tracking-wider px-4 py-3">
                    Status
                  </th>
                  <th className="text-left text-xs font-medium text-[#6e7681] uppercase tracking-wider px-4 py-3">
                    Icon
                  </th>
                  <th className="text-left text-xs font-medium text-[#6e7681] uppercase tracking-wider px-4 py-3">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#333]">
                {userStatuses.map((item) => {
                  const Icon = item.icon;
                  return (
                    <tr key={item.status} className="bg-[#0d1117] hover:bg-[#161b22]">
                      <td className="px-4 py-4">
                        <span
                          className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                          style={{
                            backgroundColor: `${item.color}20`,
                            color: item.color,
                          }}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${item.color}20` }}
                        >
                          <Icon className="w-4 h-4" style={{ color: item.color }} />
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-[#8b949e]">
                        {item.description}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Sample User Data Table */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Sample User Data</h2>
          <div className="overflow-hidden rounded-lg border border-[#333]">
            <table className="w-full">
              <thead>
                <tr className="bg-[#1e1e1e]">
                  <th className="text-left text-xs font-medium text-[#6e7681] uppercase tracking-wider px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Hash className="w-3 h-3" />
                      ID
                    </div>
                  </th>
                  <th className="text-left text-xs font-medium text-[#6e7681] uppercase tracking-wider px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Users className="w-3 h-3" />
                      Name
                    </div>
                  </th>
                  <th className="text-left text-xs font-medium text-[#6e7681] uppercase tracking-wider px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Mail className="w-3 h-3" />
                      Email
                    </div>
                  </th>
                  <th className="text-left text-xs font-medium text-[#6e7681] uppercase tracking-wider px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Shield className="w-3 h-3" />
                      Role
                    </div>
                  </th>
                  <th className="text-left text-xs font-medium text-[#6e7681] uppercase tracking-wider px-4 py-3">
                    Status
                  </th>
                  <th className="text-left text-xs font-medium text-[#6e7681] uppercase tracking-wider px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Activity className="w-3 h-3" />
                      Sessions
                    </div>
                  </th>
                  <th className="text-left text-xs font-medium text-[#6e7681] uppercase tracking-wider px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      Last Active
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#333]">
                {sampleUsers.map((user) => (
                  <tr key={user.id} className="bg-[#0d1117] hover:bg-[#161b22]">
                    <td className="px-4 py-4">
                      <code className="text-xs text-[#58a6ff] bg-[#58a6ff]/10 px-2 py-1 rounded">
                        {user.id}
                      </code>
                    </td>
                    <td className="px-4 py-4 text-sm text-[#e6edf3] font-medium">
                      {user.name}
                    </td>
                    <td className="px-4 py-4 text-sm text-[#8b949e]">
                      {user.email}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                          user.role === "Admin"
                            ? "bg-[#f0883e]/20 text-[#f0883e]"
                            : "bg-[#58a6ff]/20 text-[#58a6ff]"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: `${user.statusColor}20`,
                          color: user.statusColor,
                        }}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-[#e6edf3]">
                      {user.sessions}
                    </td>
                    <td className="px-4 py-4 text-sm text-[#6e7681]">
                      {user.lastActive}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* User Roles */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">User Roles</h2>
          <div className="grid grid-cols-2 gap-6">
            {userRoles.map((role) => {
              const Icon = role.icon;
              return (
                <div
                  key={role.role}
                  className="bg-[#1e1e1e] rounded-xl p-5 border-l-4"
                  style={{ borderColor: role.color }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${role.color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: role.color }} />
                    </div>
                    <h3 className="text-base font-medium" style={{ color: role.color }}>
                      {role.role}
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {role.permissions.map((permission, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-[#8b949e]">
                        <CheckCircle className="w-4 h-4" style={{ color: role.color }} />
                        {permission}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Actions Available */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Actions Available</h2>
          <div className="grid grid-cols-4 gap-4">
            {actionsAvailable.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.action}
                  className="bg-[#1e1e1e] rounded-xl p-4 text-center hover:bg-[#252525] transition-colors"
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: item.color }} />
                  </div>
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{item.action}</h3>
                  <p className="text-xs text-[#6e7681]">{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Notes Section */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Integration Notes</h2>
          <div className="space-y-4">
            <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#58a6ff]">
              <div className="flex items-start gap-3">
                <Key className="w-5 h-5 text-[#58a6ff] mt-0.5" />
                <div>
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-1">Supabase Auth Integration</h3>
                  <p className="text-xs text-[#8b949e]">
                    Authentication is handled through Supabase Auth, providing secure JWT-based sessions,
                    email verification, and password recovery flows out of the box.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f0883e]">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#f0883e] mt-0.5" />
                <div>
                  <h3 className="text-sm font-medium text-[#f0883e] mb-1">Admin Provisioning</h3>
                  <p className="text-xs text-[#8b949e]">
                    Admin users must be provisioned manually by an existing admin or through direct database access.
                    The first admin account should be created during initial system setup.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[#3fb950] mt-0.5" />
                <div>
                  <h3 className="text-sm font-medium text-[#3fb950] mb-1">Data Synchronization</h3>
                  <p className="text-xs text-[#8b949e]">
                    User data syncs in real-time with Supabase Realtime, ensuring all connected clients
                    receive immediate updates when user records are modified.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
