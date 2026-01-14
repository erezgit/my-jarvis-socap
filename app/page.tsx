"use client";

import { useEffect, useState } from "react";

// ============================================================================
// TYPES
// ============================================================================

interface Agent {
  id: string;
  taskTitle: string;
  status: "running" | "done" | "failed";
  startedAt: string;
  branch?: string;
}

interface Ticket {
  id: string;
  title: string;
  status: "todo" | "inprogress" | "inreview" | "done";
}

interface SessionData {
  tokenPercent: number;
  sessionDuration: string;
  lastSaved: string;
  messagesCount: number;
}

interface MemoryData {
  currentFocus: string;
  pendingItems: string[];
  lastUpdated: string;
}

interface SystemService {
  name: string;
  url: string;
  status: "online" | "offline" | "unknown";
}

// ============================================================================
// MOCK DATA (Replace with real API calls)
// ============================================================================

const mockAgents: Agent[] = [
  // Empty = no running agents. Populate when agents are dispatched.
];

const mockSession: SessionData = {
  tokenPercent: 12,
  sessionDuration: "8m",
  lastSaved: "22:05",
  messagesCount: 4,
};

const mockMemory: MemoryData = {
  currentFocus: "Session memory auto-save with hooks",
  pendingItems: [
    "Implement Option 3 (Hybrid approach)",
    "Clean up VK worktrees (8+ branches)",
    "Close completed VK tasks",
  ],
  lastUpdated: "Jan 12, 22:05",
};

const mockServices: SystemService[] = [
  { name: "My Jarvis App", url: "localhost:3200", status: "online" },
  { name: "My Jarvis Web", url: "localhost:3000", status: "unknown" },
  { name: "Vibe Kanban", url: "MCP Server", status: "online" },
];

// ============================================================================
// COMPONENTS
// ============================================================================

function StatusDot({ status }: { status: "online" | "offline" | "unknown" | "running" | "done" | "failed" }) {
  const colors = {
    online: "bg-[#3fb950]",
    running: "bg-[#58a6ff] animate-pulse",
    done: "bg-[#3fb950]",
    offline: "bg-[#f85149]",
    failed: "bg-[#f85149]",
    unknown: "bg-[#6e7681]",
  };
  return <div className={`w-2 h-2 rounded-full ${colors[status]}`} />;
}

function ProgressRing({ percent, size = 64, strokeWidth = 6 }: { percent: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percent / 100) * circumference;

  const getColor = (p: number) => {
    if (p < 50) return "#3fb950";
    if (p < 75) return "#f59e0b";
    return "#f85149";
  };

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      {/* Background circle */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#333"
        strokeWidth={strokeWidth}
      />
      {/* Progress circle */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={getColor(percent)}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        className="transition-all duration-500"
      />
    </svg>
  );
}

function BlockHeader({ title, icon }: { title: string; icon: string }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span className="text-base">{icon}</span>
      <span className="text-xs uppercase tracking-wider text-[#6e7681] font-medium">{title}</span>
    </div>
  );
}

// ============================================================================
// BLOCK 1: NOW - Current Focus
// ============================================================================

function NowBlock() {
  const activeTicket = {
    id: "196",
    title: "Session Memory Auto-Save with Hooks",
    status: "todo" as const,
    currentStep: "Architecture designed, ready to implement",
    progress: 2,
    total: 6,
  };

  return (
    <div className="h-full flex flex-col">
      <BlockHeader title="Now" icon="◉" />

      {activeTicket ? (
        <div className="flex-1 flex flex-col">
          {/* Active Ticket */}
          <div className="bg-[#1a1a1a] rounded-lg p-4 mb-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <span className="text-[#58a6ff] text-xs font-mono">#{activeTicket.id}</span>
                <h3 className="text-[#e6edf3] font-medium text-sm mt-1">{activeTicket.title}</h3>
              </div>
              <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider bg-[#333] text-[#8b949e] rounded">
                {activeTicket.status}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="mb-2">
              <div className="flex justify-between text-[10px] text-[#6e7681] mb-1">
                <span>Progress</span>
                <span>{activeTicket.progress}/{activeTicket.total} steps</span>
              </div>
              <div className="h-1.5 bg-[#333] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#58a6ff] rounded-full transition-all duration-300"
                  style={{ width: `${(activeTicket.progress / activeTicket.total) * 100}%` }}
                />
              </div>
            </div>

            <p className="text-[11px] text-[#8b949e] mt-3">{activeTicket.currentStep}</p>
          </div>

          {/* Quick Status */}
          <div className="mt-auto text-[11px] text-[#6e7681]">
            Last activity: Dashboard blocks design
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-2 opacity-30">○</div>
            <p className="text-[#6e7681] text-sm">No active task</p>
            <p className="text-[#6e7681] text-xs mt-1">Ready for next ticket</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// BLOCK 2: AGENTS - VK Worker Status
// ============================================================================

function AgentsBlock() {
  const [agents] = useState<Agent[]>(mockAgents);

  return (
    <div className="h-full flex flex-col">
      <BlockHeader title="Agents" icon="⚡" />

      {agents.length > 0 ? (
        <div className="flex-1 space-y-3 overflow-y-auto">
          {agents.map((agent) => (
            <div key={agent.id} className="bg-[#1a1a1a] rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <StatusDot status={agent.status} />
                <span className="text-xs text-[#8b949e] capitalize">{agent.status}</span>
                <span className="text-[10px] text-[#6e7681] ml-auto">{agent.startedAt}</span>
              </div>
              <p className="text-sm text-[#e6edf3] truncate">{agent.taskTitle}</p>
              {agent.branch && (
                <p className="text-[10px] text-[#6e7681] font-mono mt-1">{agent.branch}</p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#1a1a1a] flex items-center justify-center">
              <span className="text-xl opacity-40">⚡</span>
            </div>
            <p className="text-[#6e7681] text-sm">No agents running</p>
            <p className="text-[10px] text-[#6e7681] mt-1">Dispatch via VK to start</p>
          </div>
        </div>
      )}

      {/* Agent Stats */}
      <div className="mt-auto pt-3 border-t border-[#333] grid grid-cols-3 gap-2 text-center">
        <div>
          <div className="text-lg font-medium text-[#3fb950]">0</div>
          <div className="text-[10px] text-[#6e7681]">Running</div>
        </div>
        <div>
          <div className="text-lg font-medium text-[#58a6ff]">4</div>
          <div className="text-[10px] text-[#6e7681]">Today</div>
        </div>
        <div>
          <div className="text-lg font-medium text-[#8b949e]">8</div>
          <div className="text-[10px] text-[#6e7681]">Worktrees</div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// BLOCK 3: SESSION - Context Health
// ============================================================================

function SessionBlock() {
  const [session] = useState<SessionData>(mockSession);

  return (
    <div className="h-full flex flex-col">
      <BlockHeader title="Session" icon="◐" />

      {/* Token Usage Ring */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="relative">
          <ProgressRing percent={session.tokenPercent} size={80} strokeWidth={8} />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-medium text-[#e6edf3]">{session.tokenPercent}%</span>
          </div>
        </div>
        <p className="text-xs text-[#6e7681] mt-3">Context Usage</p>
      </div>

      {/* Session Stats */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="bg-[#1a1a1a] rounded-lg p-3 text-center">
          <div className="text-lg font-medium text-[#e6edf3]">{session.sessionDuration}</div>
          <div className="text-[10px] text-[#6e7681]">Duration</div>
        </div>
        <div className="bg-[#1a1a1a] rounded-lg p-3 text-center">
          <div className="text-lg font-medium text-[#e6edf3]">{session.messagesCount}</div>
          <div className="text-[10px] text-[#6e7681]">Messages</div>
        </div>
      </div>

      {/* Last Saved */}
      <div className="mt-4 pt-3 border-t border-[#333] flex items-center justify-between text-[11px]">
        <span className="text-[#6e7681]">Last saved</span>
        <span className="text-[#8b949e]">{session.lastSaved}</span>
      </div>
    </div>
  );
}

// ============================================================================
// BLOCK 4: TICKETS - Work Overview
// ============================================================================

function TicketsBlock() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch from VK API
    async function fetchTickets() {
      try {
        const res = await fetch("/api/vk/tasks");
        if (res.ok) {
          const data = await res.json();
          setTickets(data.tasks || []);
        }
      } catch {
        // Fallback to empty
      } finally {
        setLoading(false);
      }
    }
    fetchTickets();
  }, []);

  const counts = {
    todo: tickets.filter(t => t.status === "todo").length,
    inprogress: tickets.filter(t => t.status === "inprogress").length,
    inreview: tickets.filter(t => t.status === "inreview").length,
    done: tickets.filter(t => t.status === "done").length,
  };

  const recentTickets = tickets.slice(0, 3);

  return (
    <div className="h-full flex flex-col">
      <BlockHeader title="Tickets" icon="▣" />

      {/* Status Counts */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {[
          { key: "todo", label: "Todo", color: "#6e7681", count: counts.todo },
          { key: "inprogress", label: "Active", color: "#58a6ff", count: counts.inprogress },
          { key: "inreview", label: "Review", color: "#f59e0b", count: counts.inreview },
          { key: "done", label: "Done", color: "#3fb950", count: counts.done },
        ].map((item) => (
          <div key={item.key} className="text-center">
            <div className="text-xl font-medium" style={{ color: item.color }}>{item.count}</div>
            <div className="text-[10px] text-[#6e7681]">{item.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Tickets */}
      <div className="flex-1 space-y-2 overflow-y-auto">
        {loading ? (
          <div className="text-center py-4">
            <div className="text-[#6e7681] text-sm">Loading...</div>
          </div>
        ) : recentTickets.length > 0 ? (
          recentTickets.map((ticket) => (
            <div key={ticket.id} className="bg-[#1a1a1a] rounded-lg p-3">
              <div className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${
                  ticket.status === "done" ? "bg-[#3fb950]" :
                  ticket.status === "inprogress" ? "bg-[#58a6ff]" :
                  ticket.status === "inreview" ? "bg-[#f59e0b]" : "bg-[#6e7681]"
                }`} />
                <span className="text-sm text-[#e6edf3] truncate">{ticket.title}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-4">
            <div className="text-[#6e7681] text-sm">No tickets</div>
          </div>
        )}
      </div>

      {/* View All Link */}
      <div className="mt-auto pt-3 border-t border-[#333]">
        <a href="/tickets/erez" className="text-[11px] text-[#58a6ff] hover:underline">
          View all tickets →
        </a>
      </div>
    </div>
  );
}

// ============================================================================
// BLOCK 5: MEMORY - Session Context
// ============================================================================

function MemoryBlock() {
  const [memory] = useState<MemoryData>(mockMemory);

  return (
    <div className="h-full flex flex-col">
      <BlockHeader title="Memory" icon="◈" />

      {/* Current Focus */}
      <div className="bg-[#1a1a1a] rounded-lg p-3 mb-4">
        <div className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-2">Current Focus</div>
        <p className="text-sm text-[#e6edf3]">{memory.currentFocus}</p>
      </div>

      {/* Pending Items */}
      <div className="flex-1 overflow-y-auto">
        <div className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-2">Pending</div>
        <div className="space-y-2">
          {memory.pendingItems.map((item, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-[#6e7681] mt-0.5">○</span>
              <span className="text-xs text-[#8b949e]">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Last Updated */}
      <div className="mt-auto pt-3 border-t border-[#333] flex items-center justify-between text-[11px]">
        <span className="text-[#6e7681]">Summary updated</span>
        <span className="text-[#8b949e]">{memory.lastUpdated}</span>
      </div>
    </div>
  );
}

// ============================================================================
// BLOCK 6: SYSTEM - Health Status
// ============================================================================

function SystemBlock() {
  const [services] = useState<SystemService[]>(mockServices);
  const [gitStatus] = useState({
    branch: "main",
    uncommitted: 5,
    ahead: 0,
  });

  return (
    <div className="h-full flex flex-col">
      <BlockHeader title="System" icon="◎" />

      {/* Services */}
      <div className="space-y-2 mb-4">
        {services.map((service) => (
          <div key={service.name} className="flex items-center justify-between bg-[#1a1a1a] rounded-lg p-2.5">
            <div className="flex items-center gap-2">
              <StatusDot status={service.status} />
              <span className="text-xs text-[#e6edf3]">{service.name}</span>
            </div>
            <span className="text-[10px] text-[#6e7681] font-mono">{service.url}</span>
          </div>
        ))}
      </div>

      {/* Git Status */}
      <div className="bg-[#1a1a1a] rounded-lg p-3">
        <div className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-2">Git</div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#a78bfa]">{gitStatus.branch}</span>
          </div>
          <div className="flex items-center gap-3 text-[10px]">
            {gitStatus.uncommitted > 0 && (
              <span className="text-[#f59e0b]">+{gitStatus.uncommitted} uncommitted</span>
            )}
            {gitStatus.ahead > 0 && (
              <span className="text-[#58a6ff]">↑{gitStatus.ahead}</span>
            )}
          </div>
        </div>
      </div>

      {/* System Time */}
      <div className="mt-auto pt-3 border-t border-[#333] flex items-center justify-between text-[11px]">
        <span className="text-[#6e7681]">System</span>
        <span className="text-[#8b949e]">All systems operational</span>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN DASHBOARD
// ============================================================================

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-xs text-[#6e7681]">Jan 12, 2026</span>
          <span className="text-xs font-mono text-[#8b949e]">{currentTime}</span>
        </div>
      </div>

      {/* Responsive Grid - 1 col mobile, 2 cols tablet, 3 cols desktop */}
      <div className="p-3 md:p-5 min-h-0 md:h-[calc(100vh-65px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] md:h-full bg-[#333] rounded-lg overflow-hidden md:auto-rows-fr">
          {/* Block 1: Now */}
          <div className="bg-[#0d0d0d] p-3 md:p-4 min-h-[200px] md:min-h-0">
            <NowBlock />
          </div>
          {/* Block 2: Agents */}
          <div className="bg-[#0d0d0d] p-3 md:p-4 min-h-[200px] md:min-h-0">
            <AgentsBlock />
          </div>
          {/* Block 3: Session */}
          <div className="bg-[#0d0d0d] p-3 md:p-4 min-h-[200px] md:min-h-0">
            <SessionBlock />
          </div>
          {/* Block 4: Tickets */}
          <div className="bg-[#0d0d0d] p-3 md:p-4 min-h-[200px] md:min-h-0">
            <TicketsBlock />
          </div>
          {/* Block 5: Memory */}
          <div className="bg-[#0d0d0d] p-3 md:p-4 min-h-[200px] md:min-h-0">
            <MemoryBlock />
          </div>
          {/* Block 6: System */}
          <div className="bg-[#0d0d0d] p-3 md:p-4 min-h-[200px] md:min-h-0">
            <SystemBlock />
          </div>
        </div>
      </div>
    </div>
  );
}
