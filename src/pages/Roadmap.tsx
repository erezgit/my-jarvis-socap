"use client";

import { Link } from "react-router-dom";
import {
  Rocket,
  CheckCircle2,
  Circle,
  Clock,
  Cpu,
  Database,
  Mic,
  FileText,
  BookOpen,
  Users,
  UserPlus,
  Download,
  Sparkles,
  Bot,
  Network,
  Wrench,
  Share2,
  Puzzle,
  Target,
  Server,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

type FeatureStatus = "todo" | "in_progress" | "done";

interface Feature {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  status: FeatureStatus;
  note?: string;
  tag?: string;
}

// MVP Feature Checklist
const mvpFeatures: Feature[] = [
  // Done
  { id: "opus-sonnet", label: "Implement Opus/Sonnet switching", icon: Cpu, status: "done", tag: "Backend" },
  // In Progress
  { id: "voice-recording", label: "Build internal voice recording", icon: Mic, status: "in_progress", tag: "Product" },
  // Todo - Agent
  { id: "auto-memory", label: "Build auto memory system", icon: Database, status: "todo", tag: "Agent" },
  // Todo - Backend
  { id: "token-tracking", label: "Track token usage precisely", icon: Cpu, status: "todo", tag: "Backend" },
  { id: "payment-system", label: "Integrate payment system", icon: Rocket, status: "todo", tag: "Backend" },
  { id: "auth-system", label: "Add Google and email login", icon: Users, status: "todo", tag: "Backend" },
  // Todo - Agent
  { id: "pdf-reading", label: "Fix large PDF reading", icon: FileText, status: "todo", tag: "Agent" },
  { id: "claude-md", label: "Define general purpose quality", icon: BookOpen, status: "todo", tag: "Agent" },
  { id: "user-skills", label: "Define general skills for users", icon: Users, status: "todo", tag: "Agent" },
  // Todo - Product
  { id: "onboarding", label: "Design new user onboarding", icon: UserPlus, status: "todo", tag: "Product" },
  { id: "file-download", label: "Enable file downloads from Jarvis", icon: Download, status: "todo", tag: "Product" },
  { id: "doc-viewers", label: "Add document viewers (PDF, Docs)", icon: FileText, status: "todo", tag: "Product" },
];

// Future Vision Features
const futureFeatures: Feature[] = [
  { id: "jarvis-in-jarvis", label: "Build Jarvis inside Jarvis", icon: Bot, status: "todo", tag: "Agent" },
  { id: "multi-agent", label: "Enable multi-agent orchestration", icon: Network, status: "todo", tag: "Agent" },
  { id: "custom-tools", label: "Enable custom tool creation", icon: Wrench, status: "todo", tag: "Agent" },
  { id: "team-collab", label: "Add team collaboration features", icon: Share2, status: "todo", tag: "Product" },
  { id: "plugin-ecosystem", label: "Build plugin ecosystem", icon: Puzzle, status: "todo", tag: "Backend" },
];

// Kanban Column Component
function KanbanColumn({
  title,
  features,
  color,
  icon: Icon
}: {
  title: string;
  features: Feature[];
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="flex-1 min-w-0">
      {/* Column Header */}
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#333]">
        <Icon className="w-4 h-4" style={{ color }} />
        <span className="text-sm font-medium" style={{ color }}>{title}</span>
        <span className="text-xs text-[#6e7681] bg-[#252525] px-2 py-0.5 rounded-full ml-auto">
          {features.length}
        </span>
      </div>

      {/* Cards */}
      <div className="space-y-2">
        {features.length === 0 ? (
          <div className="text-xs text-[#6e7681] text-center py-4 bg-[#1a1a1a] rounded-lg border border-dashed border-[#333]">
            No items
          </div>
        ) : (
          features.map((feature) => {
            const FeatureIcon = feature.icon;
            return (
              <div
                key={feature.id}
                className="bg-[#1e1e1e] rounded-lg p-3 border border-[#333] hover:border-[#444] transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="p-1.5 rounded bg-[#252525] flex-shrink-0">
                    <FeatureIcon className="w-3.5 h-3.5 text-[#8b949e]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm text-[#e6edf3] leading-tight">{feature.label}</p>
                      {feature.tag && (
                        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded flex-shrink-0 ${
                          feature.tag === "Agent" ? "bg-[#3fb950]/20 text-[#3fb950]" :
                          feature.tag === "Backend" ? "bg-[#58a6ff]/20 text-[#58a6ff]" :
                          feature.tag === "Product" ? "bg-[#a78bfa]/20 text-[#a78bfa]" :
                          "bg-[#f59e0b]/20 text-[#f59e0b]"
                        }`}>
                          {feature.tag}
                        </span>
                      )}
                    </div>
                    {feature.note && (
                      <p className="text-xs text-[#6e7681] mt-1">{feature.note}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

// Kanban Board Component
function KanbanBoard({
  title,
  subtitle,
  icon: HeaderIcon,
  iconColor,
  features,
}: {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  features: Feature[];
}) {
  const todoFeatures = features.filter(f => f.status === "todo");
  const inProgressFeatures = features.filter(f => f.status === "in_progress");
  const doneFeatures = features.filter(f => f.status === "done");

  const totalFeatures = features.length;
  const completedFeatures = doneFeatures.length;
  const progressPercent = Math.round((completedFeatures / totalFeatures) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-lg" style={{ backgroundColor: `${iconColor}20`, color: iconColor }}>
            <HeaderIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#e6edf3]">{title}</h2>
            <p className="text-sm text-[#6e7681]">{subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-lg font-bold text-[#e6edf3]">{progressPercent}%</div>
            <div className="text-xs text-[#6e7681]">{completedFeatures}/{totalFeatures} done</div>
          </div>
          <div className="w-14 h-14 relative">
            <svg className="w-14 h-14 transform -rotate-90">
              <circle
                cx="28"
                cy="28"
                r="24"
                fill="none"
                stroke="#252525"
                strokeWidth="4"
              />
              <circle
                cx="28"
                cy="28"
                r="24"
                fill="none"
                stroke={iconColor}
                strokeWidth="4"
                strokeDasharray={`${progressPercent * 1.51} 151`}
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-3 gap-6">
        <KanbanColumn
          title="Todo"
          features={todoFeatures}
          color="#6e7681"
          icon={Circle}
        />
        <KanbanColumn
          title="In Progress"
          features={inProgressFeatures}
          color="#f59e0b"
          icon={Clock}
        />
        <KanbanColumn
          title="Done"
          features={doneFeatures}
          color="#3fb950"
          icon={CheckCircle2}
        />
      </div>
    </div>
  );
}

// Strategic Pillars
const pillars = [
  {
    id: "mvp-ready",
    title: "MVP Ready",
    description: "Share with first users",
    icon: Target,
    color: "#58a6ff",
    status: "In Progress",
    items: ["Voice done", "Opus/Sonnet done", "Onboarding flow", "Memory system"],
  },
  {
    id: "infrastructure",
    title: "Revenue Ready",
    description: "Users can pay & use",
    icon: Server,
    color: "#f59e0b",
    status: "Needs Work",
    items: ["Token tracking", "Payment (Stripe)", "Auth (Google/email)"],
  },
  {
    id: "learning",
    title: "Learning & Fun",
    description: "Personal growth system",
    icon: GraduationCap,
    color: "#a78bfa",
    status: "New",
    href: "/learning",
    items: ["YouTube analysis", "Jarvis-created lessons", "Learning paths"],
  },
];

export default function RoadmapPage() {
  return (
    <div className="h-full overflow-y-auto bg-[#121212]">
      <div className="max-w-6xl mx-auto px-8 pt-6 pb-8 space-y-8">
        {/* Goal Banner */}
        <div className="text-center py-4">
          <h1 className="text-2xl font-bold text-[#e6edf3] mb-1">Goal: My Jarvis for First Users</h1>
          <p className="text-sm text-[#6e7681]">100 paying users at $10-20/month</p>
        </div>

        {/* Three Pillars */}
        <div className="grid grid-cols-3 gap-4">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            const content = (
              <div
                className={`bg-[#1e1e1e] rounded-xl p-5 border border-[#333] h-full ${
                  pillar.href ? "hover:border-[#444] transition-colors cursor-pointer" : ""
                }`}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${pillar.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: pillar.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-[#e6edf3]">{pillar.title}</h3>
                      {pillar.href && (
                        <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                      )}
                    </div>
                    <p className="text-xs text-[#6e7681]">{pillar.description}</p>
                  </div>
                </div>

                {/* Status */}
                <div
                  className="text-xs font-medium px-2 py-1 rounded-full w-fit mb-3"
                  style={{
                    backgroundColor: `${pillar.color}20`,
                    color: pillar.color,
                  }}
                >
                  {pillar.status}
                </div>

                {/* Items */}
                <ul className="space-y-1.5">
                  {pillar.items.map((item, i) => (
                    <li key={i} className="text-xs text-[#8b949e] flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#6e7681]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );

            return pillar.href ? (
              <Link key={pillar.id} to={pillar.href}>
                {content}
              </Link>
            ) : (
              <div key={pillar.id}>{content}</div>
            );
          })}
        </div>

        {/* Divider */}
        <div className="border-t border-[#333]" />

        {/* MVP Board */}
        <KanbanBoard
          title="MVP Features"
          subtitle="Transform from chat interface into intelligent assistant"
          icon={Rocket}
          iconColor="#58a6ff"
          features={mvpFeatures}
        />

        {/* Divider */}
        <div className="border-t border-[#333]" />

        {/* Future Vision Board */}
        <KanbanBoard
          title="Future Vision"
          subtitle="A self-improving AI assistant"
          icon={Sparkles}
          iconColor="#a78bfa"
          features={futureFeatures}
        />
      </div>
    </div>
  );
}
