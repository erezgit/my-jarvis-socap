"use client";

import { useState } from "react";
import {
  Play,
  Pause,
  CheckCircle2,
  Circle,
  GitBranch,
  ArrowRight,
  ArrowDown,
  User,
  Bot,
  AlertCircle,
  Zap,
  Search,
  Code,
  TestTube,
  Rocket,
  MessageSquare,
  Eye,
  RefreshCw,
  FileCode,
  Bug,
  Lightbulb,
  Target,
  HelpCircle,
  Split,
} from "lucide-react";

// Types for our journey system
type NodeStatus = "pending" | "active" | "completed" | "blocked" | "decision";
type NodeType = "start" | "task" | "decision" | "human" | "end";
type ActorType = "agent" | "human" | "jarvis";

interface JourneyNode {
  id: string;
  label: string;
  type: NodeType;
  status: NodeStatus;
  actor: ActorType;
  description?: string;
  branches?: { label: string; targetId: string; condition?: string }[];
}

interface Journey {
  id: string;
  title: string;
  description: string;
  icon: typeof GitBranch;
  color: string;
  nodes: JourneyNode[];
  currentNodeId: string;
}

// Example Journey 1: Feature Development
const featureDevelopmentJourney: Journey = {
  id: "feature-dev",
  title: "Feature Development",
  description: "End-to-end flow for building a new feature",
  icon: Code,
  color: "#3fb950",
  currentNodeId: "discovery",
  nodes: [
    {
      id: "start",
      label: "User Request",
      type: "start",
      status: "completed",
      actor: "human",
      description: "User describes what they want to build",
    },
    {
      id: "discovery",
      label: "Discovery",
      type: "task",
      status: "active",
      actor: "jarvis",
      description: "Jarvis explores codebase, asks clarifying questions",
    },
    {
      id: "decision-scope",
      label: "Scope Clear?",
      type: "decision",
      status: "pending",
      actor: "jarvis",
      branches: [
        { label: "Yes", targetId: "plan", condition: "Requirements understood" },
        { label: "No", targetId: "clarify", condition: "Need more info" },
      ],
    },
    {
      id: "clarify",
      label: "Ask User",
      type: "human",
      status: "pending",
      actor: "human",
      description: "Get clarification on ambiguous requirements",
    },
    {
      id: "plan",
      label: "Create Plan",
      type: "task",
      status: "pending",
      actor: "jarvis",
      description: "Design the journey graph for this feature",
    },
    {
      id: "decision-approve",
      label: "Plan OK?",
      type: "decision",
      status: "pending",
      actor: "human",
      branches: [
        { label: "Approve", targetId: "dispatch", condition: "User approves plan" },
        { label: "Modify", targetId: "plan", condition: "User wants changes" },
      ],
    },
    {
      id: "dispatch",
      label: "Dispatch Agent",
      type: "task",
      status: "pending",
      actor: "jarvis",
      description: "Send agent to implement first step",
    },
    {
      id: "implement",
      label: "Implementation",
      type: "task",
      status: "pending",
      actor: "agent",
      description: "Agent writes code, creates tests",
    },
    {
      id: "decision-tests",
      label: "Tests Pass?",
      type: "decision",
      status: "pending",
      actor: "agent",
      branches: [
        { label: "Yes", targetId: "review", condition: "All tests green" },
        { label: "No", targetId: "fix-bugs", condition: "Tests failing" },
      ],
    },
    {
      id: "fix-bugs",
      label: "Fix Issues",
      type: "task",
      status: "pending",
      actor: "agent",
      description: "Agent fixes failing tests",
    },
    {
      id: "review",
      label: "Code Review",
      type: "human",
      status: "pending",
      actor: "human",
      description: "User reviews the implementation",
    },
    {
      id: "decision-review",
      label: "Approved?",
      type: "decision",
      status: "pending",
      actor: "human",
      branches: [
        { label: "Yes", targetId: "merge", condition: "Code looks good" },
        { label: "Changes", targetId: "implement", condition: "Need modifications" },
      ],
    },
    {
      id: "merge",
      label: "Merge & Deploy",
      type: "task",
      status: "pending",
      actor: "agent",
      description: "Agent merges to main, deploys if configured",
    },
    {
      id: "end",
      label: "Complete",
      type: "end",
      status: "pending",
      actor: "jarvis",
      description: "Feature delivered!",
    },
  ],
};

// Example Journey 2: Bug Investigation
const bugInvestigationJourney: Journey = {
  id: "bug-investigation",
  title: "Bug Investigation",
  description: "Systematic approach to finding and fixing bugs",
  icon: Bug,
  color: "#f85149",
  currentNodeId: "reproduce",
  nodes: [
    {
      id: "start",
      label: "Bug Report",
      type: "start",
      status: "completed",
      actor: "human",
      description: "User reports unexpected behavior",
    },
    {
      id: "reproduce",
      label: "Reproduce",
      type: "task",
      status: "active",
      actor: "agent",
      description: "Agent attempts to reproduce the bug",
    },
    {
      id: "decision-repro",
      label: "Reproducible?",
      type: "decision",
      status: "pending",
      actor: "agent",
      branches: [
        { label: "Yes", targetId: "investigate", condition: "Bug confirmed" },
        { label: "No", targetId: "gather-info", condition: "Cannot reproduce" },
      ],
    },
    {
      id: "gather-info",
      label: "Gather Info",
      type: "human",
      status: "pending",
      actor: "human",
      description: "Ask user for more details, logs, screenshots",
    },
    {
      id: "investigate",
      label: "Root Cause",
      type: "task",
      status: "pending",
      actor: "agent",
      description: "Agent traces through code to find root cause",
    },
    {
      id: "decision-found",
      label: "Found It?",
      type: "decision",
      status: "pending",
      actor: "agent",
      branches: [
        { label: "Yes", targetId: "propose-fix", condition: "Root cause identified" },
        { label: "No", targetId: "escalate", condition: "Need human insight" },
      ],
    },
    {
      id: "escalate",
      label: "Pair Debug",
      type: "human",
      status: "pending",
      actor: "jarvis",
      description: "Jarvis + Human debug together interactively",
    },
    {
      id: "propose-fix",
      label: "Propose Fix",
      type: "task",
      status: "pending",
      actor: "agent",
      description: "Agent creates fix and regression test",
    },
    {
      id: "verify",
      label: "Verify Fix",
      type: "task",
      status: "pending",
      actor: "agent",
      description: "Run tests, confirm bug is fixed",
    },
    {
      id: "end",
      label: "Resolved",
      type: "end",
      status: "pending",
      actor: "jarvis",
      description: "Bug squashed!",
    },
  ],
};

// Example Journey 3: Research & Exploration
const researchJourney: Journey = {
  id: "research",
  title: "Research & Exploration",
  description: "When you need to understand before you build",
  icon: Search,
  color: "#a78bfa",
  currentNodeId: "define-question",
  nodes: [
    {
      id: "start",
      label: "Curiosity",
      type: "start",
      status: "completed",
      actor: "human",
      description: "User has a question or wants to explore options",
    },
    {
      id: "define-question",
      label: "Define Question",
      type: "task",
      status: "active",
      actor: "jarvis",
      description: "Refine the question, identify what we need to learn",
    },
    {
      id: "research",
      label: "Deep Dive",
      type: "task",
      status: "pending",
      actor: "agent",
      description: "Agent explores codebase, reads docs, searches web",
    },
    {
      id: "synthesize",
      label: "Synthesize",
      type: "task",
      status: "pending",
      actor: "jarvis",
      description: "Jarvis summarizes findings, creates comparison",
    },
    {
      id: "decision-enough",
      label: "Enough Info?",
      type: "decision",
      status: "pending",
      actor: "human",
      branches: [
        { label: "Yes", targetId: "recommend", condition: "Ready to decide" },
        { label: "More", targetId: "research", condition: "Need deeper dive" },
        { label: "Pivot", targetId: "define-question", condition: "Wrong question" },
      ],
    },
    {
      id: "recommend",
      label: "Recommendation",
      type: "task",
      status: "pending",
      actor: "jarvis",
      description: "Present options with pros/cons, make a recommendation",
    },
    {
      id: "decision-action",
      label: "Next Step?",
      type: "decision",
      status: "pending",
      actor: "human",
      branches: [
        { label: "Build It", targetId: "end-build", condition: "Move to implementation" },
        { label: "Defer", targetId: "end-defer", condition: "Save for later" },
        { label: "Discard", targetId: "end-discard", condition: "Not worth pursuing" },
      ],
    },
    {
      id: "end-build",
      label: "→ Feature Dev",
      type: "end",
      status: "pending",
      actor: "jarvis",
      description: "Transition to Feature Development journey",
    },
    {
      id: "end-defer",
      label: "Documented",
      type: "end",
      status: "pending",
      actor: "jarvis",
      description: "Findings saved for future reference",
    },
    {
      id: "end-discard",
      label: "Closed",
      type: "end",
      status: "pending",
      actor: "jarvis",
      description: "Decision documented, moving on",
    },
  ],
};

// Example Journey 4: Deployment Pipeline
const deploymentJourney: Journey = {
  id: "deployment",
  title: "Deployment Pipeline",
  description: "Safe path from code to production",
  icon: Rocket,
  color: "#f0883e",
  currentNodeId: "pre-checks",
  nodes: [
    {
      id: "start",
      label: "Deploy Request",
      type: "start",
      status: "completed",
      actor: "human",
      description: "User wants to deploy changes to production",
    },
    {
      id: "pre-checks",
      label: "Pre-Deploy Checks",
      type: "task",
      status: "active",
      actor: "agent",
      description: "Run tests, lint, type check, audit",
    },
    {
      id: "decision-checks",
      label: "All Green?",
      type: "decision",
      status: "pending",
      actor: "agent",
      branches: [
        { label: "Yes", targetId: "stage", condition: "All checks pass" },
        { label: "No", targetId: "fix-issues", condition: "Issues found" },
      ],
    },
    {
      id: "fix-issues",
      label: "Fix Issues",
      type: "task",
      status: "pending",
      actor: "agent",
      description: "Agent fixes lint/type/test issues",
    },
    {
      id: "stage",
      label: "Deploy Staging",
      type: "task",
      status: "pending",
      actor: "agent",
      description: "Deploy to staging environment",
    },
    {
      id: "smoke-test",
      label: "Smoke Test",
      type: "task",
      status: "pending",
      actor: "agent",
      description: "Automated smoke tests on staging",
    },
    {
      id: "decision-staging",
      label: "Staging OK?",
      type: "decision",
      status: "pending",
      actor: "agent",
      branches: [
        { label: "Yes", targetId: "confirm-prod", condition: "Staging verified" },
        { label: "No", targetId: "rollback-stage", condition: "Issues in staging" },
      ],
    },
    {
      id: "rollback-stage",
      label: "Rollback",
      type: "task",
      status: "pending",
      actor: "agent",
      description: "Revert staging, investigate issues",
    },
    {
      id: "confirm-prod",
      label: "Confirm Prod",
      type: "human",
      status: "pending",
      actor: "human",
      description: "User confirms production deployment",
    },
    {
      id: "deploy-prod",
      label: "Deploy Prod",
      type: "task",
      status: "pending",
      actor: "agent",
      description: "Deploy to production",
    },
    {
      id: "monitor",
      label: "Monitor",
      type: "task",
      status: "pending",
      actor: "agent",
      description: "Watch metrics, logs for 15 minutes",
    },
    {
      id: "decision-prod",
      label: "Healthy?",
      type: "decision",
      status: "pending",
      actor: "agent",
      branches: [
        { label: "Yes", targetId: "end", condition: "All metrics normal" },
        { label: "No", targetId: "rollback-prod", condition: "Issues detected" },
      ],
    },
    {
      id: "rollback-prod",
      label: "Rollback Prod",
      type: "task",
      status: "pending",
      actor: "agent",
      description: "Emergency rollback to previous version",
    },
    {
      id: "end",
      label: "Deployed!",
      type: "end",
      status: "pending",
      actor: "jarvis",
      description: "Production deployment successful",
    },
  ],
};

// Helper to get status color
const getStatusColor = (status: NodeStatus): string => {
  switch (status) {
    case "completed":
      return "#3fb950";
    case "active":
      return "#58a6ff";
    case "blocked":
      return "#f85149";
    case "decision":
      return "#f0883e";
    default:
      return "#6e7681";
  }
};

// Helper to get actor icon
const getActorIcon = (actor: ActorType) => {
  switch (actor) {
    case "human":
      return User;
    case "agent":
      return Bot;
    case "jarvis":
      return Zap;
  }
};

// Node Component
function JourneyNodeCard({ node, isActive }: { node: JourneyNode; isActive: boolean }) {
  const statusColor = getStatusColor(node.status);
  const ActorIcon = getActorIcon(node.actor);

  return (
    <div
      className={`relative bg-[#1e1e1e] rounded-lg p-4 border-2 transition-all ${
        isActive ? "border-[#58a6ff] shadow-lg shadow-[#58a6ff]/20" : "border-[#333]"
      }`}
      style={{ minWidth: "180px" }}
    >
      {/* Status indicator */}
      <div
        className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center"
        style={{ backgroundColor: statusColor }}
      >
        {node.status === "completed" && <CheckCircle2 className="w-4 h-4 text-black" />}
        {node.status === "active" && <Play className="w-4 h-4 text-black" />}
        {node.status === "pending" && <Circle className="w-4 h-4 text-black" />}
        {node.status === "blocked" && <AlertCircle className="w-4 h-4 text-black" />}
        {node.status === "decision" && <Split className="w-4 h-4 text-black" />}
      </div>

      {/* Node type icon */}
      <div className="flex items-center gap-2 mb-2">
        {node.type === "decision" ? (
          <HelpCircle className="w-4 h-4 text-[#f0883e]" />
        ) : node.type === "start" ? (
          <Play className="w-4 h-4 text-[#3fb950]" />
        ) : node.type === "end" ? (
          <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
        ) : (
          <FileCode className="w-4 h-4 text-[#6e7681]" />
        )}
        <span className="text-sm font-medium text-[#e6edf3]">{node.label}</span>
      </div>

      {/* Description */}
      {node.description && (
        <p className="text-xs text-[#6e7681] mb-3">{node.description}</p>
      )}

      {/* Actor badge */}
      <div className="flex items-center gap-1 text-xs">
        <ActorIcon className="w-3 h-3" style={{ color: statusColor }} />
        <span className="text-[#6e7681] capitalize">{node.actor}</span>
      </div>

      {/* Branches for decision nodes */}
      {node.type === "decision" && node.branches && (
        <div className="mt-3 pt-3 border-t border-[#333] space-y-1">
          {node.branches.map((branch, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
              <ArrowRight className="w-3 h-3 text-[#f0883e]" />
              <span className="text-[#e6edf3]">{branch.label}</span>
              {branch.condition && (
                <span className="text-[#6e7681]">({branch.condition})</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Journey Visualization Component
function JourneyVisualization({ journey }: { journey: Journey }) {
  const Icon = journey.icon;

  // Group nodes into rows for visualization (simplified linear layout)
  // In a real implementation, you'd use React Flow for proper graph layout
  const rows: JourneyNode[][] = [];
  let currentRow: JourneyNode[] = [];

  journey.nodes.forEach((node, index) => {
    currentRow.push(node);
    // Break row after decision nodes or every 4 nodes
    if (node.type === "decision" || currentRow.length >= 4 || index === journey.nodes.length - 1) {
      rows.push(currentRow);
      currentRow = [];
    }
  });

  return (
    <div className="bg-[#1a1a1a] rounded-xl p-6 space-y-6">
      {/* Journey Header */}
      <div className="flex items-center gap-4">
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${journey.color}20` }}
        >
          <Icon className="w-6 h-6" style={{ color: journey.color }} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#e6edf3]">{journey.title}</h3>
          <p className="text-sm text-[#6e7681]">{journey.description}</p>
        </div>
      </div>

      {/* Journey Flow */}
      <div className="space-y-4 overflow-x-auto">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex}>
            <div className="flex items-center gap-4">
              {row.map((node, nodeIndex) => (
                <div key={node.id} className="flex items-center gap-4">
                  <JourneyNodeCard
                    node={node}
                    isActive={node.id === journey.currentNodeId}
                  />
                  {nodeIndex < row.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-[#6e7681] flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
            {rowIndex < rows.length - 1 && (
              <div className="flex justify-start pl-20 py-2">
                <ArrowDown className="w-5 h-5 text-[#6e7681]" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 pt-4 border-t border-[#333]">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-[#a78bfa]" />
          <span className="text-xs text-[#6e7681]">Human</span>
        </div>
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-[#58a6ff]" />
          <span className="text-xs text-[#6e7681]">Agent</span>
        </div>
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-[#f0883e]" />
          <span className="text-xs text-[#6e7681]">Jarvis (Orchestrator)</span>
        </div>
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-[#f0883e]" />
          <span className="text-xs text-[#6e7681]">Decision Point</span>
        </div>
      </div>
    </div>
  );
}

// Main Component
export default function AgentJourneys() {
  const [selectedJourney, setSelectedJourney] = useState<string>("feature-dev");

  const journeys = [
    featureDevelopmentJourney,
    bugInvestigationJourney,
    researchJourney,
    deploymentJourney,
  ];

  const currentJourney = journeys.find((j) => j.id === selectedJourney) || journeys[0];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <GitBranch className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Agent Journeys</h1>
              <p className="text-sm text-[#6e7681]">
                Visualizing agents as cursors moving through workflow graphs
              </p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Product Vision: The Game Interface
          </div>
        </div>

        {/* Core Concept */}
        <div className="bg-[#58a6ff]/10 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <Lightbulb className="w-6 h-6 text-[#58a6ff] flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-sm font-semibold text-[#58a6ff] mb-2">The Paradigm Shift</h3>
              <p className="text-sm text-[#8b949e] mb-4">
                Instead of agents as static cards with checklists, imagine them as <strong>players on a game board</strong>.
                Each journey is a map. Agents are pieces moving through nodes. Decision points create branches.
                You (the human) control the branching, agents execute the paths.
              </p>
              <div className="grid grid-cols-3 gap-4 text-xs">
                <div className="bg-[#1a1a1a] rounded-lg p-3">
                  <div className="text-[#3fb950] font-medium mb-1">Before: Card Model</div>
                  <div className="text-[#6e7681]">Agent → Steps → Done</div>
                  <div className="text-[#6e7681]">Static, linear, fire-and-forget</div>
                </div>
                <div className="bg-[#1a1a1a] rounded-lg p-3">
                  <div className="text-[#58a6ff] font-medium mb-1">After: Journey Model</div>
                  <div className="text-[#6e7681]">Agent → Graph → Decisions → Adapt</div>
                  <div className="text-[#6e7681]">Dynamic, branching, interactive</div>
                </div>
                <div className="bg-[#1a1a1a] rounded-lg p-3">
                  <div className="text-[#f0883e] font-medium mb-1">Key Difference</div>
                  <div className="text-[#6e7681]">You see the game being played</div>
                  <div className="text-[#6e7681]">Not just the score at the end</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Journey Selector */}
        <div className="flex gap-2">
          {journeys.map((journey) => {
            const Icon = journey.icon;
            return (
              <button
                key={journey.id}
                onClick={() => setSelectedJourney(journey.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedJourney === journey.id
                    ? "text-[#e6edf3]"
                    : "bg-[#1a1a1a] text-[#6e7681] hover:text-[#e6edf3]"
                }`}
                style={
                  selectedJourney === journey.id
                    ? { backgroundColor: `${journey.color}20`, color: journey.color }
                    : {}
                }
              >
                <Icon className="w-4 h-4" />
                {journey.title}
              </button>
            );
          })}
        </div>

        {/* Current Journey Visualization */}
        <JourneyVisualization journey={currentJourney} />

        {/* The Vision Section */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-[#1e1e1e] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#a78bfa]" />
              What You See (Mission Control 2.0)
            </h3>
            <ul className="space-y-3 text-xs text-[#8b949e]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3 h-3 mt-0.5 text-[#3fb950]" />
                <span>Real-time position of agents on their journeys</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3 h-3 mt-0.5 text-[#3fb950]" />
                <span>Decision points that need your input highlighted</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3 h-3 mt-0.5 text-[#3fb950]" />
                <span>Multiple journeys running in parallel</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3 h-3 mt-0.5 text-[#3fb950]" />
                <span>History of paths taken (for learning)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3 h-3 mt-0.5 text-[#3fb950]" />
                <span>ETA estimates based on historical data</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#1e1e1e] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#58a6ff]" />
              Your Role (The Human in the Loop)
            </h3>
            <ul className="space-y-3 text-xs text-[#8b949e]">
              <li className="flex items-start gap-2">
                <Circle className="w-3 h-3 mt-0.5 text-[#58a6ff]" />
                <span>Talk to Jarvis to start new journeys</span>
              </li>
              <li className="flex items-start gap-2">
                <Circle className="w-3 h-3 mt-0.5 text-[#58a6ff]" />
                <span>Approve/modify plans before agents execute</span>
              </li>
              <li className="flex items-start gap-2">
                <Circle className="w-3 h-3 mt-0.5 text-[#58a6ff]" />
                <span>Make decisions at branching points</span>
              </li>
              <li className="flex items-start gap-2">
                <Circle className="w-3 h-3 mt-0.5 text-[#58a6ff]" />
                <span>Review agent work at checkpoints</span>
              </li>
              <li className="flex items-start gap-2">
                <Circle className="w-3 h-3 mt-0.5 text-[#58a6ff]" />
                <span>Override or redirect agents when needed</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Implementation Notes */}
        <div className="bg-[#f0883e]/10 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <Target className="w-6 h-6 text-[#f0883e] flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-sm font-semibold text-[#f0883e] mb-2">Implementation Path</h3>
              <div className="grid grid-cols-4 gap-4 text-xs">
                <div className="bg-[#1a1a1a] rounded-lg p-3">
                  <div className="text-[#3fb950] font-medium mb-1">Phase 1</div>
                  <div className="text-[#8b949e]">Define journey schemas</div>
                  <div className="text-[#6e7681]">JSON/YAML templates for common flows</div>
                </div>
                <div className="bg-[#1a1a1a] rounded-lg p-3">
                  <div className="text-[#58a6ff] font-medium mb-1">Phase 2</div>
                  <div className="text-[#8b949e]">React Flow visualization</div>
                  <div className="text-[#6e7681]">Interactive graph rendering</div>
                </div>
                <div className="bg-[#1a1a1a] rounded-lg p-3">
                  <div className="text-[#a78bfa] font-medium mb-1">Phase 3</div>
                  <div className="text-[#8b949e]">State machine integration</div>
                  <div className="text-[#6e7681]">Connect to VK agent system</div>
                </div>
                <div className="bg-[#1a1a1a] rounded-lg p-3">
                  <div className="text-[#f0883e] font-medium mb-1">Phase 4</div>
                  <div className="text-[#8b949e]">Real-time updates</div>
                  <div className="text-[#6e7681]">WebSocket sync for live progress</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
