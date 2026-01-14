"use client";

import { Users, BarChart3, TrendingUp, TrendingDown, CheckCircle, AlertCircle, Clock, Shield, User, Activity } from "lucide-react";

// Overview metrics
const overviewMetrics = [
  { label: "Total Users", value: "25", color: "#58a6ff", icon: Users },
  { label: "Activated", value: "17", sub: "68%", color: "#3fb950", icon: CheckCircle },
  { label: "Total Tickets", value: "120+", color: "#a78bfa", icon: Activity }
];

// Use cases data
const useCases = [
  { name: "Business Operations", color: "#3fb950", user: "daniel-stern", metric: "79 docs", desc: "Brand bible, pricing strategy, templates" },
  { name: "Content Creation", color: "#f778ba", user: "liron", metric: "3 books", desc: "Celebrity content strategy, AI prompts" },
  { name: "Investment & Research", color: "#58a6ff", user: "iddo", metric: "22 tickets", desc: "Crypto analysis, geopolitical research" },
  { name: "Technical Documentation", color: "#f0883e", user: "elad", metric: "7 tickets", desc: "PLC programming, dairy separators" },
  { name: "Product Building", color: "#a78bfa", user: "yaron", metric: "63 tickets", badge: "CHAMPION", desc: "Daily power user building Jarvis" }
];

// Funnel data
const funnelStages = [
  { stage: "Signed Up", count: 25, percent: 100, color: "#58a6ff" },
  { stage: "Created Ticket", count: 17, percent: 68, color: "#3fb950" },
  { stage: "Active 7d", count: 15, percent: 60, color: "#a78bfa" },
  { stage: "Power User", count: 7, percent: 28, color: "#f0883e" }
];

// User statuses
const userStatuses = [
  { status: "Active", desc: "Currently engaged", color: "#3fb950" },
  { status: "Inactive", desc: "Not actively using", color: "#6e7681" },
  { status: "Pending", desc: "Awaiting setup", color: "#f0883e" }
];

export default function UsersPage() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Users</h1>
              <p className="text-sm text-[#6e7681]">Analytics & management</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Supabase Auth
          </div>
        </div>

        {/* ==================== ANALYTICS OVERVIEW ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 className="w-5 h-5 text-[#3fb950]" />
            <h2 className="text-lg font-semibold text-[#e6edf3]">Analytics Overview</h2>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-3 gap-6 mb-6">
            {overviewMetrics.map((metric, i) => {
              const Icon = metric.icon;
              return (
                <div
                  key={i}
                  className="rounded-xl p-6 text-center border-2"
                  style={{ backgroundColor: `${metric.color}10`, borderColor: metric.color }}
                >
                  <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: `${metric.color}20` }}>
                    <Icon className="w-6 h-6" style={{ color: metric.color }} />
                  </div>
                  <div className="text-3xl font-bold mb-1" style={{ color: metric.color }}>{metric.value}</div>
                  {metric.sub && <div className="text-sm text-[#6e7681]">{metric.sub}</div>}
                  <div className="text-sm text-[#8b949e]">{metric.label}</div>
                </div>
              );
            })}
          </div>

          {/* Activation Funnel */}
          <div className="bg-[#1e1e1e] rounded-xl p-6">
            <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Activation Funnel</h3>
            <div className="space-y-3">
              {funnelStages.map((stage, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-28 text-sm text-[#8b949e]">{stage.stage}</div>
                  <div className="flex-1 h-8 bg-[#252525] rounded-lg overflow-hidden">
                    <div
                      className="h-full rounded-lg flex items-center justify-end pr-3 transition-all"
                      style={{ width: `${stage.percent}%`, backgroundColor: `${stage.color}40` }}
                    >
                      <span className="text-xs font-medium" style={{ color: stage.color }}>{stage.count}</span>
                    </div>
                  </div>
                  <div className="w-12 text-right text-sm font-medium" style={{ color: stage.color }}>{stage.percent}%</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== USE CASES ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#a78bfa]/20 flex items-center justify-center">
              <Activity className="w-4 h-4 text-[#a78bfa]" />
            </div>
            <h2 className="text-lg font-semibold text-[#a78bfa]">Use Case Breakdown</h2>
          </div>

          <div className="grid grid-cols-5 gap-4">
            {useCases.map((useCase, i) => (
              <div
                key={i}
                className="bg-[#1e1e1e] rounded-xl p-4 border-l-4 transition-all hover:scale-[1.02]"
                style={{ borderColor: useCase.color }}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-bold" style={{ color: useCase.color }}>{useCase.name}</h3>
                  {useCase.badge && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#f0883e]/20 text-[#f0883e]">
                      {useCase.badge}
                    </span>
                  )}
                </div>
                <div className="text-xs text-[#6e7681] mb-2">@{useCase.user}</div>
                <div
                  className="text-xs px-2 py-1 rounded inline-block mb-2"
                  style={{ backgroundColor: `${useCase.color}20`, color: useCase.color }}
                >
                  {useCase.metric}
                </div>
                <p className="text-xs text-[#8b949e]">{useCase.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== INSIGHTS ==================== */}
        <section className="grid grid-cols-2 gap-6">
          {/* Strengths */}
          <div className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#3fb950]/20 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-[#3fb950]" />
              </div>
              <h2 className="text-lg font-semibold text-[#3fb950]">Strengths</h2>
            </div>
            <div className="space-y-3">
              {[
                { label: "Active in last 7 days", value: "60%" },
                { label: "Power users", value: "7 (28%)" },
                { label: "Total tickets created", value: "120+" },
                { label: "Diverse use cases", value: "5 categories" }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between bg-[#3fb950]/10 rounded-lg p-3">
                  <span className="text-sm text-[#8b949e]">{item.label}</span>
                  <span className="text-sm font-bold text-[#3fb950]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Areas to Address */}
          <div className="bg-[#0d1117] rounded-xl p-6 border border-[#f85149]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#f85149]/20 flex items-center justify-center">
                <TrendingDown className="w-4 h-4 text-[#f85149]" />
              </div>
              <h2 className="text-lg font-semibold text-[#f85149]">Areas to Address</h2>
            </div>
            <div className="space-y-3">
              {[
                { label: "Only onboarded", value: "32%", icon: AlertCircle },
                { label: "Dormant users", value: "4 (16%)", icon: Clock },
                { label: "At-risk users", value: "5", icon: AlertCircle }
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-center justify-between bg-[#f85149]/10 rounded-lg p-3">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-[#f85149]" />
                      <span className="text-sm text-[#8b949e]">{item.label}</span>
                    </div>
                    <span className="text-sm font-bold text-[#f85149]">{item.value}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================== USER MANAGEMENT ==================== */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-5 h-5 text-[#58a6ff]" />
            <h2 className="text-lg font-semibold text-[#e6edf3]">User Management</h2>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* User Statuses */}
            <div className="bg-[#1e1e1e] rounded-xl p-5">
              <h3 className="text-sm font-medium text-[#e6edf3] mb-4">User Statuses</h3>
              <div className="space-y-3">
                {userStatuses.map((status, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: status.color }} />
                    <span className="text-sm font-medium text-[#e6edf3]">{status.status}</span>
                    <span className="text-xs text-[#6e7681]">- {status.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Management Metrics */}
            <div className="bg-[#1e1e1e] rounded-xl p-5">
              <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Quick Stats</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: "3", label: "Total", color: "#58a6ff" },
                  { value: "2", label: "Active", color: "#3fb950" },
                  { value: "170", label: "Sessions", color: "#a78bfa" }
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="rounded-lg p-3 text-center"
                    style={{ backgroundColor: `${stat.color}15` }}
                  >
                    <div className="text-xl font-bold" style={{ color: stat.color }}>{stat.value}</div>
                    <div className="text-xs text-[#6e7681]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* User Roles */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#3fb950]/10 border-2 border-[#3fb950] rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-[#3fb950]/20 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-[#3fb950]" />
                </div>
                <h3 className="text-sm font-bold text-[#3fb950]">Admin</h3>
              </div>
              <div className="space-y-2">
                {["Full access to all features", "Can manage other users", "Access to analytics and settings"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                    <span className="text-xs text-[#8b949e]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#58a6ff]/10 border-2 border-[#58a6ff] rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-[#58a6ff]/20 flex items-center justify-center">
                  <User className="w-4 h-4 text-[#58a6ff]" />
                </div>
                <h3 className="text-sm font-bold text-[#58a6ff]">User</h3>
              </div>
              <div className="space-y-2">
                {["Standard platform access", "Personal workspace management", "Chat and document creation"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-[#58a6ff]" />
                    <span className="text-xs text-[#8b949e]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Actions Available */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Available Actions</h2>
          <div className="grid grid-cols-4 gap-4">
            {[
              { title: "Search users", desc: "Find by name or email", color: "#58a6ff" },
              { title: "Filter by status", desc: "Active, inactive, pending", color: "#3fb950" },
              { title: "View details", desc: "Activity and sessions", color: "#f0883e" },
              { title: "Manage roles", desc: "Assign permissions", color: "#a78bfa" }
            ].map((action, i) => (
              <div
                key={i}
                className="bg-[#252525] rounded-lg p-4 border-t-2"
                style={{ borderColor: action.color }}
              >
                <h3 className="text-sm font-medium" style={{ color: action.color }}>{action.title}</h3>
                <p className="text-xs text-[#6e7681] mt-1">{action.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
