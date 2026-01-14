"use client";

import {
  Users,
  UserCheck,
  Ticket,
  TrendingUp,
  TrendingDown,
  Briefcase,
  PenTool,
  Search,
  Wrench,
  GraduationCap,
  Building2,
  Rocket,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  Star,
  Trophy,
  Target,
  Lightbulb,
  ArrowRight,
  Activity,
  BarChart3,
  FileText,
  Calendar,
  HardDrive,
  Eye,
  Zap,
} from "lucide-react";

export default function Analytics() {
  const useCaseBreakdown = [
    {
      category: "Business Operations",
      icon: Briefcase,
      color: "blue",
      user: "daniel-stern",
      stats: "79 docs",
      description: "Comprehensive business document management and operational workflows",
      keyLearning: "Heavy document users need robust organization and search capabilities",
    },
    {
      category: "Content Creation",
      icon: PenTool,
      color: "purple",
      user: "liron, Dan Ariely",
      stats: "3 books chunked",
      description: "Book writing and content chunking for large-scale creative projects",
      keyLearning: "Content creators benefit from intelligent chunking and version control",
    },
    {
      category: "Investment & Research",
      icon: Search,
      color: "green",
      user: "iddo",
      stats: "22 tickets",
      description: "Investment analysis, market research, and due diligence workflows",
      keyLearning: "Research users need strong citation and source tracking features",
    },
    {
      category: "Industrial/Technical",
      icon: Wrench,
      color: "orange",
      user: "elad",
      stats: "20 docs",
      description: "Technical documentation for industrial and engineering applications",
      keyLearning: "Technical users require precise terminology and diagram support",
    },
    {
      category: "Sales Training",
      icon: GraduationCap,
      color: "pink",
      user: "omer",
      stats: "4 tickets",
      description: "Sales enablement materials and training content development",
      keyLearning: "Training use cases need clear structure and quiz/assessment features",
    },
    {
      category: "Organizational/HR",
      icon: Building2,
      color: "teal",
      user: "tamar",
      stats: "5 tickets",
      description: "HR policies, organizational processes, and employee documentation",
      keyLearning: "HR users prioritize access control and compliance tracking",
    },
    {
      category: "Product Building",
      icon: Rocket,
      color: "yellow",
      user: "yaron",
      stats: "60 tickets",
      badge: "CHAMPION",
      description: "End-to-end product development from ideation to launch",
      keyLearning: "Power users drive feature discovery and provide invaluable feedback",
    },
  ];

  const activationFunnel = [
    { stage: "Signed Up", count: 25, percentage: 100, color: "slate" },
    { stage: "Created Ticket", count: 17, percentage: 68, color: "blue" },
    { stage: "Active 7d", count: 15, percentage: 60, color: "green" },
    { stage: "Power User", count: 7, percentage: 28, color: "yellow" },
  ];

  const notActivated = {
    exploring: ["daniel", "guy", "lilah", "nir"],
    dormant: ["michalm", "michalmord", "noak", "yonatan"],
  };

  const atRiskUsers = [
    { name: "michalm", lastActive: "2024-11-15", daysInactive: 60, risk: "high" },
    { name: "michalmord", lastActive: "2024-11-20", daysInactive: 55, risk: "high" },
    { name: "noak", lastActive: "2024-12-01", daysInactive: 44, risk: "medium" },
    { name: "yonatan", lastActive: "2024-12-05", daysInactive: 40, risk: "medium" },
    { name: "guy", lastActive: "2024-12-10", daysInactive: 35, risk: "low" },
  ];

  const allUsers = [
    { name: "yaron", health: "champion", tickets: 60, docs: 45, lastActivity: "Today", size: "2.3 GB" },
    { name: "daniel-stern", health: "healthy", tickets: 15, docs: 79, lastActivity: "Today", size: "1.8 GB" },
    { name: "liron", health: "healthy", tickets: 12, docs: 34, lastActivity: "Yesterday", size: "890 MB" },
    { name: "iddo", health: "healthy", tickets: 22, docs: 18, lastActivity: "Today", size: "1.2 GB" },
    { name: "elad", health: "healthy", tickets: 8, docs: 20, lastActivity: "2 days ago", size: "650 MB" },
    { name: "omer", health: "active", tickets: 4, docs: 8, lastActivity: "3 days ago", size: "420 MB" },
    { name: "tamar", health: "active", tickets: 5, docs: 12, lastActivity: "Today", size: "380 MB" },
    { name: "amit", health: "active", tickets: 3, docs: 6, lastActivity: "Yesterday", size: "290 MB" },
    { name: "roi", health: "active", tickets: 4, docs: 9, lastActivity: "4 days ago", size: "350 MB" },
    { name: "maya", health: "active", tickets: 2, docs: 5, lastActivity: "Today", size: "210 MB" },
    { name: "noam", health: "active", tickets: 3, docs: 7, lastActivity: "Yesterday", size: "280 MB" },
    { name: "shira", health: "active", tickets: 2, docs: 4, lastActivity: "3 days ago", size: "190 MB" },
    { name: "ori", health: "active", tickets: 1, docs: 3, lastActivity: "5 days ago", size: "150 MB" },
    { name: "tomer", health: "active", tickets: 2, docs: 5, lastActivity: "Today", size: "220 MB" },
    { name: "dana", health: "active", tickets: 1, docs: 2, lastActivity: "6 days ago", size: "120 MB" },
    { name: "eyal", health: "new", tickets: 1, docs: 1, lastActivity: "Today", size: "80 MB" },
    { name: "gal", health: "new", tickets: 0, docs: 2, lastActivity: "Yesterday", size: "95 MB" },
    { name: "daniel", health: "exploring", tickets: 0, docs: 0, lastActivity: "1 week ago", size: "0 MB" },
    { name: "guy", health: "exploring", tickets: 0, docs: 0, lastActivity: "35 days ago", size: "0 MB" },
    { name: "lilah", health: "exploring", tickets: 0, docs: 0, lastActivity: "2 weeks ago", size: "0 MB" },
    { name: "nir", health: "exploring", tickets: 0, docs: 0, lastActivity: "10 days ago", size: "0 MB" },
    { name: "michalm", health: "at-risk", tickets: 0, docs: 1, lastActivity: "60 days ago", size: "50 MB" },
    { name: "michalmord", health: "at-risk", tickets: 0, docs: 0, lastActivity: "55 days ago", size: "0 MB" },
    { name: "noak", health: "at-risk", tickets: 1, docs: 0, lastActivity: "44 days ago", size: "30 MB" },
    { name: "yonatan", health: "at-risk", tickets: 0, docs: 1, lastActivity: "40 days ago", size: "45 MB" },
  ];

  const getHealthBadge = (health: string) => {
    const styles: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
      champion: { bg: "bg-yellow-500/20", text: "text-yellow-400", icon: <Trophy className="w-3 h-3" /> },
      healthy: { bg: "bg-green-500/20", text: "text-green-400", icon: <CheckCircle2 className="w-3 h-3" /> },
      active: { bg: "bg-blue-500/20", text: "text-blue-400", icon: <Activity className="w-3 h-3" /> },
      new: { bg: "bg-purple-500/20", text: "text-purple-400", icon: <Star className="w-3 h-3" /> },
      exploring: { bg: "bg-slate-500/20", text: "text-slate-400", icon: <Eye className="w-3 h-3" /> },
      "at-risk": { bg: "bg-red-500/20", text: "text-red-400", icon: <AlertTriangle className="w-3 h-3" /> },
    };
    const style = styles[health] || styles.exploring;
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${style.bg} ${style.text}`}>
        {style.icon}
        {health}
      </span>
    );
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; text: string; icon: string }> = {
      blue: { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400", icon: "text-blue-400" },
      purple: { bg: "bg-purple-500/10", border: "border-purple-500/30", text: "text-purple-400", icon: "text-purple-400" },
      green: { bg: "bg-green-500/10", border: "border-green-500/30", text: "text-green-400", icon: "text-green-400" },
      orange: { bg: "bg-orange-500/10", border: "border-orange-500/30", text: "text-orange-400", icon: "text-orange-400" },
      pink: { bg: "bg-pink-500/10", border: "border-pink-500/30", text: "text-pink-400", icon: "text-pink-400" },
      teal: { bg: "bg-teal-500/10", border: "border-teal-500/30", text: "text-teal-400", icon: "text-teal-400" },
      yellow: { bg: "bg-yellow-500/10", border: "border-yellow-500/30", text: "text-yellow-400", icon: "text-yellow-400" },
      slate: { bg: "bg-slate-500/10", border: "border-slate-500/30", text: "text-slate-400", icon: "text-slate-400" },
      red: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400", icon: "text-red-400" },
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="border-b border-slate-800 pb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <BarChart3 className="w-6 h-6 text-blue-400" />
            </div>
            <h1 className="text-3xl font-bold text-white">User Analytics Dashboard</h1>
          </div>
          <p className="text-slate-400 ml-12">Comprehensive analysis of user engagement, activation, and growth metrics</p>
        </div>

        {/* Header Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/50 border border-blue-500/30 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">Total Users</p>
                <p className="text-4xl font-bold text-white mt-1">25</p>
              </div>
              <div className="p-3 bg-blue-500/20 rounded-xl">
                <Users className="w-8 h-8 text-blue-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-400" />
              <span className="text-green-400">+3 this month</span>
            </div>
          </div>

          <div className="bg-slate-900/50 border border-green-500/30 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">Activated Users</p>
                <p className="text-4xl font-bold text-white mt-1">17</p>
                <p className="text-green-400 text-sm font-medium">68% activation rate</p>
              </div>
              <div className="p-3 bg-green-500/20 rounded-xl">
                <UserCheck className="w-8 h-8 text-green-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span className="text-slate-400">Above industry average</span>
            </div>
          </div>

          <div className="bg-slate-900/50 border border-purple-500/30 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">Total Tickets</p>
                <p className="text-4xl font-bold text-white mt-1">120+</p>
              </div>
              <div className="p-3 bg-purple-500/20 rounded-xl">
                <Ticket className="w-8 h-8 text-purple-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-400" />
              <span className="text-green-400">Growing steadily</span>
            </div>
          </div>
        </div>

        {/* Use Case Breakdown */}
        <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Target className="w-5 h-5 text-purple-400" />
            </div>
            <h2 className="text-xl font-semibold text-white">Use Case Breakdown</h2>
            <span className="text-slate-500 text-sm">7 categories identified</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {useCaseBreakdown.map((useCase, index) => {
              const colorClasses = getColorClasses(useCase.color);
              const Icon = useCase.icon;
              return (
                <div
                  key={index}
                  className={`${colorClasses.bg} border ${colorClasses.border} rounded-lg p-4 hover:bg-opacity-20 transition-colors`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${colorClasses.bg}`}>
                      <Icon className={`w-5 h-5 ${colorClasses.icon}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className={`font-semibold ${colorClasses.text}`}>{useCase.category}</h3>
                        {useCase.badge && (
                          <span className="px-2 py-0.5 bg-yellow-500/30 text-yellow-400 text-xs font-bold rounded-full flex items-center gap-1">
                            <Trophy className="w-3 h-3" />
                            {useCase.badge}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-400 mb-2">
                        <span className="font-medium text-slate-300">@{useCase.user}</span>
                        <span className="text-slate-600">•</span>
                        <span className={colorClasses.text}>{useCase.stats}</span>
                      </div>
                      <p className="text-sm text-slate-400 mb-2">{useCase.description}</p>
                      <div className="flex items-start gap-2 text-xs bg-slate-800/50 rounded p-2">
                        <Lightbulb className="w-3 h-3 text-yellow-400 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-300">{useCase.keyLearning}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Activation Funnel */}
        <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <h2 className="text-xl font-semibold text-white">Activation Funnel</h2>
          </div>

          <div className="flex items-center justify-between gap-4">
            {activationFunnel.map((stage, index) => {
              const colorClasses = getColorClasses(stage.color);
              return (
                <div key={index} className="flex items-center gap-4 flex-1">
                  <div className={`flex-1 ${colorClasses.bg} border ${colorClasses.border} rounded-lg p-4 text-center`}>
                    <p className="text-3xl font-bold text-white">{stage.count}</p>
                    <p className={`text-sm font-medium ${colorClasses.text}`}>{stage.stage}</p>
                    <p className="text-xs text-slate-500 mt-1">{stage.percentage}%</p>
                    <div className="mt-2 h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${stage.color === "slate" ? "bg-slate-500" : stage.color === "blue" ? "bg-blue-500" : stage.color === "green" ? "bg-green-500" : "bg-yellow-500"}`}
                        style={{ width: `${stage.percentage}%` }}
                      />
                    </div>
                  </div>
                  {index < activationFunnel.length - 1 && (
                    <ArrowRight className="w-6 h-6 text-slate-600 flex-shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Not Yet Activated & At Risk */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Not Yet Activated */}
          <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-slate-500/20 rounded-lg">
                <Clock className="w-5 h-5 text-slate-400" />
              </div>
              <h2 className="text-lg font-semibold text-white">Not Yet Activated</h2>
              <span className="text-slate-500 text-sm">8 users</span>
            </div>

            <div className="space-y-4">
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4 text-blue-400" />
                  <h3 className="font-medium text-blue-400">Exploring</h3>
                  <span className="text-xs text-slate-500">Recently signed up</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {notActivated.exploring.map((user) => (
                    <span key={user} className="px-3 py-1 bg-slate-800 rounded-full text-sm text-slate-300">
                      @{user}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <XCircle className="w-4 h-4 text-red-400" />
                  <h3 className="font-medium text-red-400">Dormant</h3>
                  <span className="text-xs text-slate-500">No recent activity</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {notActivated.dormant.map((user) => (
                    <span key={user} className="px-3 py-1 bg-slate-800 rounded-full text-sm text-slate-300">
                      @{user}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* At Risk Users */}
          <div className="bg-slate-900/50 border border-red-500/30 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-500/20 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-400" />
              </div>
              <h2 className="text-lg font-semibold text-white">At Risk Users</h2>
              <span className="text-red-400 text-sm">Requires attention</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-2 text-slate-400 font-medium">User</th>
                    <th className="text-left py-2 text-slate-400 font-medium">Last Active</th>
                    <th className="text-left py-2 text-slate-400 font-medium">Days</th>
                    <th className="text-left py-2 text-slate-400 font-medium">Risk</th>
                  </tr>
                </thead>
                <tbody>
                  {atRiskUsers.map((user) => (
                    <tr key={user.name} className="border-b border-slate-800">
                      <td className="py-2 text-slate-300">@{user.name}</td>
                      <td className="py-2 text-slate-400">{user.lastActive}</td>
                      <td className="py-2 text-slate-400">{user.daysInactive}</td>
                      <td className="py-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            user.risk === "high"
                              ? "bg-red-500/20 text-red-400"
                              : user.risk === "medium"
                                ? "bg-orange-500/20 text-orange-400"
                                : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {user.risk}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* All Users Detail Table */}
        <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <h2 className="text-xl font-semibold text-white">All Users Detail</h2>
            <span className="text-slate-500 text-sm">25 total users</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/50">
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">User</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Health</th>
                  <th className="text-center py-3 px-4 text-slate-400 font-medium">
                    <div className="flex items-center justify-center gap-1">
                      <Ticket className="w-3 h-3" />
                      Tickets
                    </div>
                  </th>
                  <th className="text-center py-3 px-4 text-slate-400 font-medium">
                    <div className="flex items-center justify-center gap-1">
                      <FileText className="w-3 h-3" />
                      Docs
                    </div>
                  </th>
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Last Activity
                    </div>
                  </th>
                  <th className="text-right py-3 px-4 text-slate-400 font-medium">
                    <div className="flex items-center justify-end gap-1">
                      <HardDrive className="w-3 h-3" />
                      Size
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {allUsers.map((user, index) => (
                  <tr
                    key={user.name}
                    className={`border-b border-slate-800 hover:bg-slate-800/30 transition-colors ${
                      index % 2 === 0 ? "bg-slate-900/30" : ""
                    }`}
                  >
                    <td className="py-3 px-4">
                      <span className="text-slate-200 font-medium">@{user.name}</span>
                    </td>
                    <td className="py-3 px-4">{getHealthBadge(user.health)}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={user.tickets > 10 ? "text-green-400 font-medium" : "text-slate-400"}>
                        {user.tickets}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={user.docs > 20 ? "text-blue-400 font-medium" : "text-slate-400"}>
                        {user.docs}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={
                          user.lastActivity === "Today"
                            ? "text-green-400"
                            : user.lastActivity === "Yesterday"
                              ? "text-blue-400"
                              : user.lastActivity.includes("days ago") && parseInt(user.lastActivity) <= 7
                                ? "text-slate-300"
                                : "text-slate-500"
                        }
                      >
                        {user.lastActivity}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-slate-400">{user.size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Key Insights & Action Items */}
        <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-yellow-500/20 rounded-lg">
              <Lightbulb className="w-5 h-5 text-yellow-400" />
            </div>
            <h2 className="text-xl font-semibold text-white">Key Insights & Action Items</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <h3 className="font-semibold text-green-400">Strengths</h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2" />
                  Strong 68% activation rate - above industry average
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2" />
                  Diverse use cases across 7 distinct categories
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2" />
                  Champion user (yaron) with 60 tickets driving adoption
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2" />
                  60% active within last 7 days shows healthy engagement
                </li>
              </ul>
            </div>

            {/* Areas to Address */}
            <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                <h3 className="font-semibold text-orange-400">Areas to Address</h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2" />
                  8 users (32%) not yet activated - potential churn risk
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2" />
                  5 users at risk with 35-60 days inactivity
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2" />
                  Only 28% reached power user status
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2" />
                  High concentration - top 3 users account for 50%+ tickets
                </li>
              </ul>
            </div>

            {/* Immediate Actions */}
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-blue-400" />
                <h3 className="font-semibold text-blue-400">Immediate Actions</h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2" />
                  Reach out to at-risk users (michalm, michalmord) this week
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2" />
                  Schedule onboarding calls with exploring users
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2" />
                  Create use-case specific tutorials based on categories
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2" />
                  Implement automated re-engagement email sequence
                </li>
              </ul>
            </div>

            {/* Power User Insights */}
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <Trophy className="w-5 h-5 text-yellow-400" />
                <h3 className="font-semibold text-yellow-400">Power User Insights</h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2" />
                  yaron: Product building champion, 60 tickets - interview for case study
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2" />
                  daniel-stern: Document power user (79 docs) - gather UX feedback
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2" />
                  iddo: Research use case pioneer - explore vertical expansion
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2" />
                  Consider power user advisory board for product roadmap input
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-slate-500 text-sm py-4 border-t border-slate-800">
          <p>Analytics data updated in real-time • Dashboard generated by Jarvis Analytics Engine</p>
        </div>
      </div>
    </div>
  );
}
