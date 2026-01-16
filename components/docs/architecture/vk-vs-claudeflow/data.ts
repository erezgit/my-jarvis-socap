import {
  Server,
  Layers,
  Database,
  GitBranch,
  Workflow,
  Code,
  Cpu,
  Users,
  Box,
} from "lucide-react";

// Platform data
export const platforms = {
  vibeKanban: {
    name: "Vibe Kanban",
    tagline: "Orchestrate AI Coding Agents",
    website: "https://www.vibekanban.com/",
    github: "https://github.com/BloopAI/vibe-kanban",
    color: "#a78bfa",
    company: "BloopAI (Y Combinator backed)",
    founders: "Louis & Gabriel",
    license: "Apache 2.0",
    language: "Rust (backend) + TypeScript/React (frontend)",
    launchDate: "July 2025",
    category: "AI Agent Orchestration Platform",
  },
  claudeFlow: {
    name: "Claude Flow",
    tagline: "Leading Agent Orchestration Platform for Claude",
    website: "https://claude-flow.ruv.io/",
    github: "https://github.com/ruvnet/claude-flow",
    color: "#58a6ff",
    company: "Independent (by Reuven Cohen / ruvnet)",
    founders: "Reuven 'Ruv' Cohen",
    license: "MIT",
    language: "TypeScript/Node.js",
    launchDate: "2024",
    category: "CLI Tool + MCP Server",
  },
};

// Key differences
export const keyDifferences = [
  {
    category: "Primary Purpose",
    vibeKanban: "Visual Kanban board for managing AI coding agents with task tracking and review workflows",
    claudeFlow: "CLI-based multi-agent swarm orchestration with hive-mind coordination",
    verdict: "Different tools for different use cases",
  },
  {
    category: "Architecture Type",
    vibeKanban: "Full-stack application (Rust backend + React frontend + SQLite)",
    claudeFlow: "CLI tool + MCP server (Node.js-based)",
    verdict: "VK is more complete; CF is more modular",
  },
  {
    category: "Agent Model",
    vibeKanban: "One agent per task in isolated git worktrees",
    claudeFlow: "Multi-agent swarms with queen/worker hierarchy",
    verdict: "CF more sophisticated for complex orchestration",
  },
  {
    category: "User Interface",
    vibeKanban: "Visual Kanban board in browser + VS Code extension",
    claudeFlow: "CLI commands + Web UI (optional)",
    verdict: "VK has better visual experience",
  },
  {
    category: "Git Integration",
    vibeKanban: "Built-in git worktrees, PR creation, merge handling",
    claudeFlow: "GitHub integration via MCP tools",
    verdict: "VK has superior git workflow support",
  },
  {
    category: "Backing/Support",
    vibeKanban: "Y Combinator backed startup with dedicated team",
    claudeFlow: "Solo developer passion project",
    verdict: "VK has more sustainable support model",
  },
];

// Feature comparison
export const featureComparison = [
  { feature: "Visual Task Management", vibeKanban: true, claudeFlow: false },
  { feature: "Multi-Agent Swarms", vibeKanban: false, claudeFlow: true },
  { feature: "Git Worktree Isolation", vibeKanban: true, claudeFlow: false },
  { feature: "Code Review Workflow", vibeKanban: true, claudeFlow: false },
  { feature: "MCP Server Support", vibeKanban: true, claudeFlow: true },
  { feature: "WebSocket Real-time Updates", vibeKanban: true, claudeFlow: true },
  { feature: "Persistent Memory System", vibeKanban: true, claudeFlow: true },
  { feature: "VS Code Extension", vibeKanban: true, claudeFlow: false },
  { feature: "Hive-Mind Coordination", vibeKanban: false, claudeFlow: true },
  { feature: "64+ Specialized Agents", vibeKanban: false, claudeFlow: true },
  { feature: "GitHub PR Integration", vibeKanban: true, claudeFlow: true },
  { feature: "Apache 2.0 License", vibeKanban: true, claudeFlow: false },
  { feature: "Y Combinator Backed", vibeKanban: true, claudeFlow: false },
  { feature: "Can Fork/Extend Easily", vibeKanban: true, claudeFlow: true },
];

// Architecture details
export const architectureDetails = {
  vibeKanban: {
    components: [
      { name: "Rust Backend", desc: "Axum web framework with SQLx for database", icon: Server },
      { name: "React Frontend", desc: "TypeScript with real-time WebSocket updates", icon: Layers },
      { name: "SQLite Database", desc: "Local-first data with db.sqlite", icon: Database },
      { name: "Git Integration", desc: "Dual git2 library + CLI for worktrees", icon: GitBranch },
      { name: "MCP Protocol", desc: "Both client and server implementation", icon: Workflow },
    ],
    dataFlow: "Git manages code state, SQLite manages workflow state",
    scalability: "Per-user isolation, parallel agent execution in separate worktrees",
  },
  claudeFlow: {
    components: [
      { name: "Node.js CLI", desc: "npm package with 140+ subcommands", icon: Code },
      { name: "MCP Server", desc: "100+ tools for swarm orchestration", icon: Server },
      { name: "SQLite Memory", desc: ".swarm/memory.db for persistence", icon: Database },
      { name: "AgentDB", desc: "96x-164x faster vector search (optional)", icon: Cpu },
      { name: "Hive-Mind System", desc: "Queen-led hierarchical coordination", icon: Users },
    ],
    dataFlow: "Swarm → Agents → Memory → LLM Providers with learning loop",
    scalability: "Up to 64 agents in coordinated swarms with various topologies",
  },
};

// Pros and Cons
export const prosAndCons = {
  vibeKanban: {
    pros: [
      "Y Combinator backed with professional team",
      "Excellent visual interface for task management",
      "Superior git worktree isolation prevents conflicts",
      "Built-in code review with line-by-line diffs",
      "VS Code extension for IDE integration",
      "Apache 2.0 license allows commercial use",
      "Active community on Discord and GitHub",
      "Supports 8+ coding agents (Claude, Gemini, Codex, etc.)",
    ],
    cons: [
      "No multi-agent swarm coordination within tasks",
      "Rust backend requires Rust knowledge to extend deeply",
      "Relatively new (July 2025 launch)",
      "Limited to coding-focused agent orchestration",
      "Requires understanding of git worktrees",
    ],
  },
  claudeFlow: {
    pros: [
      "Sophisticated multi-agent swarm architecture",
      "64+ specialized agents for different tasks",
      "Hive-mind coordination with learning capabilities",
      "MIT license is highly permissive",
      "Extensive MCP tool suite (100+ tools)",
      "AgentDB provides fast vector search",
      "Active development with frequent releases",
    ],
    cons: [
      "Solo developer project - sustainability concerns",
      "CLI-focused may not suit all users",
      "Less visual feedback than Vibe Kanban",
      "Complexity can be overwhelming for beginners",
      "Documentation scattered across wiki pages",
      "Some hooks described as 'fire-and-forget'",
    ],
  },
};

// Use case recommendations
export const useCases = [
  {
    scenario: "Managing daily AI-assisted development tasks",
    recommendation: "Vibe Kanban",
    reason: "Visual task tracking, code review workflow, and git integration provide excellent developer experience",
  },
  {
    scenario: "Complex multi-agent research or analysis",
    recommendation: "Claude Flow",
    reason: "Hive-mind swarms with specialized agents can tackle complex, multi-faceted problems",
  },
  {
    scenario: "Team collaboration on AI-generated code",
    recommendation: "Vibe Kanban",
    reason: "PR integration, code review, and visual board facilitate team workflows",
  },
  {
    scenario: "Building custom AI orchestration system",
    recommendation: "Either (depends on language preference)",
    reason: "VK for Rust/React stack, CF for Node.js/CLI approach",
  },
  {
    scenario: "Enterprise/production deployment",
    recommendation: "Vibe Kanban",
    reason: "YC backing provides more confidence in long-term support and stability",
  },
  {
    scenario: "Experimental AI agent research",
    recommendation: "Claude Flow",
    reason: "More experimental features, swarm topologies, and rapid iteration",
  },
];

// Implementation phases
export const implementationPhases = [
  {
    phase: "Phase 1",
    title: "Study Vibe Kanban Architecture",
    tasks: ["Clone and run Vibe Kanban locally", "Understand Rust backend patterns", "Map React frontend components to My Jarvis needs"],
    color: "#58a6ff",
  },
  {
    phase: "Phase 2",
    title: "Integrate Core Components",
    tasks: ["Extract git worktree management code", "Adapt task tracking system", "Implement WebSocket real-time updates"],
    color: "#3fb950",
  },
  {
    phase: "Phase 3",
    title: "Customize for My Jarvis",
    tasks: ["Add voice integration layer", "Build Supabase auth integration", "Implement user-specific agent deployment"],
    color: "#a78bfa",
  },
  {
    phase: "Phase 4",
    title: "Consider Claude Flow Integration",
    tasks: ["Evaluate if swarm features needed", "Add as optional MCP server", "Keep architecture flexible for future needs"],
    color: "#f0883e",
  },
];
