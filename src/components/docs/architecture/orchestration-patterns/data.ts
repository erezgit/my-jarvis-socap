import {
  ArrowRight,
  Bot,
  Users,
  GitBranch,
  Layers,
  RotateCw,
  MessageSquare,
  Zap,
  Target,
  CheckCircle2,
  Clock,
  FileText,
  Search,
  Code,
  TestTube,
  Server,
  Database,
  Bell,
  Eye,
} from "lucide-react";

// Our Current Workflow Phases
export const workflowPhases = [
  {
    name: "Discovery",
    description: "Research in chat until goal is clear",
    icon: Search,
    color: "#58a6ff",
    activities: ["Explore codebase", "Identify patterns", "Ask clarifying questions"],
  },
  {
    name: "Product",
    description: "Define what we're building",
    icon: Target,
    color: "#3fb950",
    activities: ["User stories", "Feature scope", "Success criteria"],
  },
  {
    name: "Architecture",
    description: "Design technical approach",
    icon: Layers,
    color: "#a78bfa",
    activities: ["System design", "Data flow", "Component structure"],
  },
  {
    name: "Implementation",
    description: "Write and deploy code",
    icon: Code,
    color: "#f0883e",
    activities: ["Code changes", "Testing", "Deployment"],
  },
  {
    name: "Testing",
    description: "Validate everything works",
    icon: TestTube,
    color: "#f85149",
    activities: ["Unit tests", "Integration tests", "User acceptance"],
  },
];

// Roadmap Document Structure
export const roadmapStructure = [
  { section: "Implementation Steps", description: "Numbered steps with status icons (🟠/🟡/✅)", color: "#58a6ff" },
  { section: "Product Section", description: "What we're building and why", color: "#3fb950" },
  { section: "Architecture Section", description: "Technical design and decisions", color: "#a78bfa" },
  { section: "Testing Section", description: "Test plan and validation approach", color: "#f85149" },
  { section: "Log Section", description: "Session-by-session progress notes", color: "#6e7681" },
];

// Orchestration Design Patterns
export const orchestrationDesigns = [
  {
    id: "A",
    name: "Single Agent Sequential",
    description: "One agent handles discovery→roadmap→implementation for one feature",
    pros: ["Simple to implement", "Full context retention", "No coordination overhead"],
    cons: ["Bottleneck on complex tasks", "Single point of failure", "Sequential execution only"],
    color: "#58a6ff",
    diagram: `
    ┌─────────────────────────────────────────────────────────┐
    │                    SINGLE AGENT                          │
    │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
    │  │Discovery │→ │ Roadmap  │→ │Implement │→ │  Test    │ │
    │  └──────────┘  └──────────┘  └──────────┘  └──────────┘ │
    └─────────────────────────────────────────────────────────┘
    `,
    useCase: "Small features, bug fixes, documentation tasks",
  },
  {
    id: "B",
    name: "Parallel Feature Teams",
    description: "Multiple agents each take a feature, work sequentially",
    pros: ["Parallel progress on features", "Feature isolation", "Scalable"],
    cons: ["Merge conflicts possible", "No shared learning", "Coordination needed"],
    color: "#3fb950",
    diagram: `
    ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
    │  Agent A    │     │  Agent B    │     │  Agent C    │
    │  Feature 1  │     │  Feature 2  │     │  Feature 3  │
    │  D→R→I→T    │     │  D→R→I→T    │     │  D→R→I→T    │
    └─────────────┘     └─────────────┘     └─────────────┘
           │                  │                  │
           └──────────────────┼──────────────────┘
                              ▼
                    ┌─────────────────┐
                    │    MERGE TO     │
                    │      MAIN       │
                    └─────────────────┘
    `,
    useCase: "Multiple independent features, parallel development sprints",
  },
  {
    id: "C",
    name: "Phase Specialists",
    description: "Different agents for Discovery, Architecture, Implementation, Testing",
    pros: ["Deep specialization", "Quality at each phase", "Expert prompts per phase"],
    cons: ["Context handoff overhead", "Sequential bottlenecks", "More coordination"],
    color: "#a78bfa",
    diagram: `
    ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
    │ DISCOVERY│    │ARCHITECT │    │IMPLEMENT │    │  TESTER  │
    │  AGENT   │ →  │  AGENT   │ →  │  AGENT   │ →  │  AGENT   │
    │          │    │          │    │          │    │          │
    │ Research │    │  Design  │    │   Code   │    │ Validate │
    └──────────┘    └──────────┘    └──────────┘    └──────────┘
         │              │               │               │
         └──────────────┴───────────────┴───────────────┘
                              │
                    ┌─────────────────┐
                    │  SHARED STATE   │
                    │   (Roadmap)     │
                    └─────────────────┘
    `,
    useCase: "Large features needing deep expertise at each phase",
  },
  {
    id: "D",
    name: "Hybrid Orchestrator",
    description: "Lead agent creates roadmap, then specialists implement phases in parallel",
    pros: ["Best of both worlds", "Parallel execution", "Coordinated planning"],
    cons: ["Complex orchestration", "Requires infrastructure", "Higher token cost"],
    color: "#f0883e",
    diagram: `
                    ┌─────────────────┐
                    │   LEAD AGENT    │
                    │  (Orchestrator) │
                    │  Creates Plan   │
                    └────────┬────────┘
                             │
           ┌─────────────────┼─────────────────┐
           │                 │                 │
           ▼                 ▼                 ▼
    ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
    │   Worker A   │  │   Worker B   │  │   Worker C   │
    │   Phase 1    │  │   Phase 2    │  │   Phase 3    │
    └──────────────┘  └──────────────┘  └──────────────┘
           │                 │                 │
           └─────────────────┼─────────────────┘
                             ▼
                    ┌─────────────────┐
                    │   LEAD AGENT    │
                    │   Synthesize    │
                    └─────────────────┘
    `,
    useCase: "Complex features with parallelizable sub-tasks",
  },
];

// Industry Patterns from Research
export const industryPatterns = [
  {
    name: "Sequential/Pipeline",
    description: "Assembly line: Agent A finishes → hands to Agent B",
    frameworks: ["ADK SequentialAgent", "LangGraph", "CrewAI"],
    characteristics: ["Linear", "Deterministic", "Easy to debug"],
    color: "#58a6ff",
  },
  {
    name: "Parallel Fan-Out",
    description: "Multiple agents work simultaneously, synthesizer combines results",
    frameworks: ["ADK ParallelAgent", "OpenAI Agents SDK", "CrewAI Flows"],
    characteristics: ["Concurrent", "Fast", "Diverse perspectives"],
    color: "#3fb950",
  },
  {
    name: "Manager/Router",
    description: "Central manager assigns tasks based on classification",
    frameworks: ["Microsoft Agent Framework", "AutoGen", "LangGraph"],
    characteristics: ["Centralized control", "Dynamic routing", "Single point of coordination"],
    color: "#a78bfa",
  },
  {
    name: "Handoff/Delegation",
    description: "Agents dynamically delegate to each other without central manager",
    frameworks: ["OpenAI Agents SDK", "CrewAI inter-agent delegation"],
    characteristics: ["Decentralized", "Flexible", "Resilient"],
    color: "#f0883e",
  },
  {
    name: "Reflection/Critic",
    description: "Generator agent + Critic agent in feedback loop",
    frameworks: ["ADK", "LangGraph", "Custom implementations"],
    characteristics: ["Quality improvement", "Iterative refinement", "Self-correction"],
    color: "#f85149",
  },
  {
    name: "Group Chat",
    description: "Agents collaborate through shared conversation thread",
    frameworks: ["AutoGen GroupChat", "CrewAI Crews"],
    characteristics: ["Collaborative", "Consensus-based", "Natural discussion"],
    color: "#6e7681",
  },
  {
    name: "Orchestrator-Worker",
    description: "Lead agent coordinates while subagents explore in parallel",
    frameworks: ["Anthropic Research System", "CrewAI Flows"],
    characteristics: ["Scalable", "Parallel research", "Coordinated synthesis"],
    color: "#58a6ff",
  },
  {
    name: "Divide-and-Conquer",
    description: "Decompose query into task forest, distributed concurrent processing",
    frameworks: ["AgentGroupChat-V2", "Custom implementations"],
    characteristics: ["Hierarchical", "Dependency-aware", "Highly parallel"],
    color: "#3fb950",
  },
];

// Research Sources
export const researchSources = [
  { name: "Anthropic Multi-Agent System", url: "anthropic.com/engineering", finding: "Orchestrator-worker with Opus lead + Sonnet workers = 90% better than single agent" },
  { name: "Google ADK Patterns", url: "developers.googleblog.com", finding: "Three workflow agents: Sequential, Parallel, Loop - can be nested" },
  { name: "CrewAI Architecture", url: "crewai.com", finding: "Crews (autonomous teams) + Flows (event-driven control) = 12M+ executions/day" },
  { name: "Microsoft Agent Framework", url: "learn.microsoft.com", finding: "Built-in patterns: sequential, concurrent, hand-off, Magentic" },
  { name: "Cursor Scaling", url: "cursor.com/blog", finding: "Hundreds of concurrent agents need role separation: Planners vs Workers" },
  { name: "M1-Parallel Research", url: "arxiv.org", finding: "Parallel multi-agent teams achieve 2.2x speedup with early termination" },
];

// Our Infrastructure
export const infrastructureComponents = [
  {
    name: "Vibe Kanban",
    description: "Agent dispatch and session management",
    features: ["Task → Workspace mapping", "Git worktree isolation", "Session follow-up API"],
    icon: Server,
    color: "#f0883e",
  },
  {
    name: "Self-Updating Cards",
    description: "Agents write their own progress status",
    features: ["Real-time step updates", "Status indicators", "Log entries"],
    icon: Eye,
    color: "#3fb950",
  },
  {
    name: "Hot Reload Dashboard",
    description: "Changes appear instantly via Next.js HMR",
    features: ["No page refresh needed", "Live progress visibility", "Immediate feedback"],
    icon: Zap,
    color: "#58a6ff",
  },
  {
    name: "Direct Mode",
    description: "Agents edit main repo directly for non-code tasks",
    features: ["No merge required", "Instant changes", "Research/docs workflow"],
    icon: GitBranch,
    color: "#a78bfa",
  },
  {
    name: "Follow-Up API",
    description: "Send messages to running/completed agents",
    features: ["Multi-turn conversations", "Context preserved", "Iterative guidance"],
    icon: MessageSquare,
    color: "#f85149",
  },
  {
    name: "Notification Loop",
    description: "Agents can notify Jarvis when complete (VK sessions)",
    features: ["Self-notification curl", "No polling needed", "Event-driven"],
    icon: Bell,
    color: "#6e7681",
  },
];

// Recommendations
export const recommendations = [
  {
    phase: "Start Here",
    approach: "Parallel Feature Teams (Design B)",
    reason: "We already have the infrastructure: VK worktrees provide isolation, agents can work independently, merge when done",
    color: "#3fb950",
  },
  {
    phase: "Add Next",
    approach: "Self-Updating Cards + Follow-Up API",
    reason: "Already implemented! Enables orchestrator-like visibility without building complex coordination",
    color: "#58a6ff",
  },
  {
    phase: "Evolve To",
    approach: "Hybrid Orchestrator (Design D)",
    reason: "When we need parallel sub-task execution within a single feature, add lead agent planning",
    color: "#a78bfa",
  },
  {
    phase: "Future",
    approach: "Phase Specialists with Shared State",
    reason: "Build specialized prompts per phase, share context via roadmap documents",
    color: "#f0883e",
  },
];

// Key Insight Callouts
export const keyInsights = [
  {
    source: "Anthropic",
    insight: "Multi-agent uses ~15x more tokens than chat. Tasks must be valuable enough to justify cost.",
    implication: "Reserve multi-agent for complex features, not simple fixes",
  },
  {
    source: "Cursor",
    insight: "Without hierarchy, agents become risk-averse. No one takes responsibility for hard problems.",
    implication: "Need clear role separation: Planners who decide, Workers who execute",
  },
  {
    source: "CrewAI",
    insight: "Flows (event-driven control) + Crews (autonomous teams) = best of both worlds",
    implication: "Orchestration layer should be explicit, not emergent",
  },
  {
    source: "Google ADK",
    insight: "Workflow agents (Sequential, Parallel, Loop) can be nested for complex patterns",
    implication: "Start simple, compose into more complex patterns as needed",
  },
];
