import { Code2, Activity, Map, Search, Target, DollarSign } from "lucide-react";

// ============================================================================
// TYPES
// ============================================================================
interface ConsultingSession {
  client: string;
  hours: number;
  rate: number;
  date: string;
  status: "completed" | "scheduled" | "pending";
}

// ============================================================================
// DATA
// ============================================================================
const consultingSessions: ConsultingSession[] = [
  { client: "Dan Ariely", hours: 2, rate: 200, date: "Jan 2026", status: "completed" },
  { client: "Quantum Machines - Mikaela", hours: 2, rate: 150, date: "Jan 2026", status: "pending" },
  { client: "Quantum Machines - Yonatan", hours: 2, rate: 150, date: "Jan 2026", status: "pending" },
  { client: "Quantum Machines - Product Team", hours: 4, rate: 150, date: "Jan 2026", status: "pending" },
];

const developmentStatus = {
  currentTicket: { id: "001", title: "Vite Integration", progress: 85 },
  recentWork: [
    "Voice player for multi-terminal workflow",
    "Collapsible UI with smooth 60fps progress",
    "Sidebar consolidated (16→7 items)",
    "Knowledge Base page created",
  ],
  techStack: ["Next.js", "Vite", "Fly.io", "Claude Code"],
};

const systemHealth = {
  services: [
    { name: "my-jarvis-web", status: "online", url: "Vercel" },
    { name: "my-jarvis-agent", status: "online", url: "Fly.io" },
    { name: "my-jarvis-app", status: "online", url: "localhost:3200" },
    { name: "Vibe Kanban", status: "online", url: "MCP" },
  ],
  version: "v2.0.16",
  lastDeploy: "Jan 30, 2026",
};

const roadmapData = {
  currentPhase: "Foundation",
  items: [
    { title: "Dashboard Redesign", status: "inprogress" },
    { title: "Template Business Model", status: "inprogress" },
    { title: "User Provisioning", status: "done" },
    { title: "Voice Integration", status: "done" },
    { title: "Multi-agent Orchestration", status: "planned" },
  ],
};

const researchAreas = [
  { topic: "Live Canvas Architecture", finding: "File edits = instant UI control via Vite HMR" },
  { topic: "Multi-terminal Workflow", finding: "Two Claude Code terminals + dashboard = optimal" },
  { topic: "Context Management", finding: "Frequent /clear, focused sessions, memory in app" },
];

const positioning = {
  tagline: "AI that truly knows its user",
  differentiators: [
    "Persistent memory across sessions",
    "Live canvas - code IS the interface",
    "Multi-agent orchestration",
    "Voice-first interaction",
  ],
  targetUsers: "Technical founders, power users",
  pricing: "$10-20/month target",
};

// ============================================================================
// COMPONENTS
// ============================================================================
function BlockHeader({ title, icon: Icon }: { title: string; icon: React.ElementType }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <Icon className="w-4 h-4 text-[#58a6ff]" />
      <span className="text-sm font-medium text-[#e6edf3]">{title}</span>
    </div>
  );
}

function StatusDot({ status }: { status: string }) {
  const colors: Record<string, string> = {
    online: "bg-[#3fb950]",
    offline: "bg-[#f85149]",
    done: "bg-[#3fb950]",
    inprogress: "bg-[#58a6ff] animate-pulse",
    planned: "bg-[#6e7681]",
    completed: "bg-[#3fb950]",
    scheduled: "bg-[#f59e0b]",
    pending: "bg-[#6e7681]",
  };
  return <div className={`w-2 h-2 rounded-full ${colors[status] || "bg-[#6e7681]"}`} />;
}

// ============================================================================
// BLOCK 1: DEVELOPMENT
// ============================================================================
function DevelopmentBlock() {
  return (
    <div className="h-full flex flex-col">
      <BlockHeader title="Development" icon={Code2} />

      {/* Current Ticket */}
      <div className="bg-[#1a1a1a] rounded-lg p-3 mb-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-[#58a6ff] font-mono">#{developmentStatus.currentTicket.id}</span>
          <span className="text-xs text-[#3fb950]">{developmentStatus.currentTicket.progress}%</span>
        </div>
        <p className="text-sm text-[#e6edf3]">{developmentStatus.currentTicket.title}</p>
        <div className="mt-2 h-1.5 bg-[#333] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#3fb950] rounded-full"
            style={{ width: `${developmentStatus.currentTicket.progress}%` }}
          />
        </div>
      </div>

      {/* Recent Work */}
      <div className="flex-1 overflow-y-auto">
        <div className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-2">Recent</div>
        <div className="space-y-1.5">
          {developmentStatus.recentWork.map((item, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-[#3fb950] text-xs">✓</span>
              <span className="text-xs text-[#8b949e]">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="mt-auto pt-3 border-t border-[#333]">
        <div className="flex flex-wrap gap-1.5">
          {developmentStatus.techStack.map((tech) => (
            <span key={tech} className="px-2 py-0.5 text-[10px] bg-[#333] text-[#8b949e] rounded">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// BLOCK 2: USERS & REVENUE
// ============================================================================
function RevenueBlock() {
  const totalRevenue = consultingSessions.reduce((sum, s) => sum + (s.hours * s.rate), 0);

  return (
    <div className="h-full flex flex-col">
      <BlockHeader title="Revenue" icon={DollarSign} />

      {/* Consulting Sessions */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {consultingSessions.map((session, i) => (
          <div key={i} className="flex items-center justify-between bg-[#1a1a1a] rounded-lg p-2.5">
            <div className="flex items-center gap-2">
              <StatusDot status={session.status} />
              <span className="text-xs text-[#e6edf3]">{session.client}</span>
            </div>
            <span className="text-xs text-[#8b949e]">${session.hours * session.rate}</span>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="mt-auto pt-3 border-t border-[#333] flex items-center justify-between">
        <span className="text-xs text-[#6e7681]">Total</span>
        <span className="text-sm font-bold text-[#3fb950]">${totalRevenue}</span>
      </div>
    </div>
  );
}

// ============================================================================
// BLOCK 3: SYSTEM HEALTH
// ============================================================================
function SystemHealthBlock() {
  return (
    <div className="h-full flex flex-col">
      <BlockHeader title="System Health" icon={Activity} />

      {/* Services */}
      <div className="space-y-2 mb-3">
        {systemHealth.services.map((service) => (
          <div key={service.name} className="flex items-center justify-between bg-[#1a1a1a] rounded-lg p-2.5">
            <div className="flex items-center gap-2">
              <StatusDot status={service.status} />
              <span className="text-xs text-[#e6edf3]">{service.name}</span>
            </div>
            <span className="text-[10px] text-[#6e7681]">{service.url}</span>
          </div>
        ))}
      </div>

      {/* Version Info */}
      <div className="mt-auto bg-[#1a1a1a] rounded-lg p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-[#6e7681]">Version</span>
          <span className="text-xs font-mono text-[#a78bfa]">{systemHealth.version}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#6e7681]">Last deploy</span>
          <span className="text-xs text-[#8b949e]">{systemHealth.lastDeploy}</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// BLOCK 4: ROADMAP
// ============================================================================
function RoadmapBlock() {
  return (
    <div className="h-full flex flex-col">
      <BlockHeader title="Roadmap" icon={Map} />

      {/* Current Phase */}
      <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-3 mb-3">
        <div className="text-[10px] uppercase tracking-wider text-[#58a6ff] mb-1">Current Phase</div>
        <div className="text-sm font-medium text-[#e6edf3]">{roadmapData.currentPhase}</div>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {roadmapData.items.map((item, i) => (
          <div key={i} className="flex items-center gap-2 bg-[#1a1a1a] rounded-lg p-2.5">
            <StatusDot status={item.status} />
            <span className="text-xs text-[#e6edf3] flex-1">{item.title}</span>
            <span className="text-[10px] text-[#6e7681] capitalize">{item.status}</span>
          </div>
        ))}
      </div>

      {/* Goal */}
      <div className="mt-auto pt-3 border-t border-[#333] text-[11px]">
        <span className="text-[#6e7681]">Goal: </span>
        <span className="text-[#8b949e]">100 paying users @ $10-20/mo</span>
      </div>
    </div>
  );
}

// ============================================================================
// BLOCK 5: RESEARCH
// ============================================================================
function ResearchBlock() {
  return (
    <div className="h-full flex flex-col">
      <BlockHeader title="Research" icon={Search} />

      {/* Research Areas */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {researchAreas.map((area, i) => (
          <div key={i} className="bg-[#1a1a1a] rounded-lg p-3">
            <div className="text-xs font-medium text-[#f59e0b] mb-1">{area.topic}</div>
            <p className="text-[11px] text-[#8b949e]">{area.finding}</p>
          </div>
        ))}
      </div>

      {/* Latest Insight */}
      <div className="mt-auto pt-3 border-t border-[#333]">
        <div className="text-[10px] text-[#6e7681] italic">
          "Dashboard becomes the unified interface for multi-agent workflow"
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// BLOCK 6: POSITIONING
// ============================================================================
function PositioningBlock() {
  return (
    <div className="h-full flex flex-col">
      <BlockHeader title="Positioning" icon={Target} />

      {/* Tagline */}
      <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-3 mb-3">
        <div className="text-sm font-medium text-[#a78bfa] text-center italic">
          "{positioning.tagline}"
        </div>
      </div>

      {/* Differentiators */}
      <div className="flex-1 overflow-y-auto">
        <div className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-2">Differentiators</div>
        <div className="space-y-1.5">
          {positioning.differentiators.map((diff, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-[#a78bfa] text-xs">◆</span>
              <span className="text-xs text-[#8b949e]">{diff}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Target & Pricing */}
      <div className="mt-auto pt-3 border-t border-[#333] space-y-1">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-[#6e7681]">Target</span>
          <span className="text-[#8b949e]">{positioning.targetUsers}</span>
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-[#6e7681]">Pricing</span>
          <span className="text-[#8b949e]">{positioning.pricing}</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN DASHBOARD
// ============================================================================
export default function Dashboard() {
  const today = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  return (
    <div className="min-h-screen bg-[#121212]">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">My Jarvis</h1>
        <span className="text-xs text-[#6e7681]">{today}</span>
      </div>

      {/* 6-Box Grid */}
      <div className="p-3 md:p-5 min-h-0 md:h-[calc(100vh-65px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] md:h-full bg-[#333] rounded-lg overflow-hidden md:auto-rows-fr">
          {/* Row 1 */}
          <div className="bg-[#121212] p-3 md:p-4 min-h-[250px] md:min-h-0">
            <DevelopmentBlock />
          </div>
          <div className="bg-[#121212] p-3 md:p-4 min-h-[250px] md:min-h-0">
            <PositioningBlock />
          </div>
          <div className="bg-[#121212] p-3 md:p-4 min-h-[250px] md:min-h-0">
            <SystemHealthBlock />
          </div>
          {/* Row 2 */}
          <div className="bg-[#121212] p-3 md:p-4 min-h-[250px] md:min-h-0">
            <RoadmapBlock />
          </div>
          <div className="bg-[#121212] p-3 md:p-4 min-h-[250px] md:min-h-0">
            <ResearchBlock />
          </div>
          <div className="bg-[#121212] p-3 md:p-4 min-h-[250px] md:min-h-0">
            <RevenueBlock />
          </div>
        </div>
      </div>
    </div>
  );
}
