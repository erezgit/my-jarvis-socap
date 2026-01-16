// Tool data for Claude Code Orchestration comparison
export const tools = {
  ccMirror: {
    name: "CC Mirror",
    tagline: "Unlocks Hidden Claude Code Multi-Agent Orchestration",
    website: "https://github.com/numman-ali/cc-mirror",
    github: "https://github.com/numman-ali/cc-mirror",
    color: "#f59e0b",
    creator: "Numman Ali",
    license: "MIT",
    language: "JavaScript/Node.js (npx)",
    launchDate: "2025",
    category: "Native Claude Code Enhancement",
    stars: "200+",
    activity: "Active - frequent commits",
  },
  ccswarm: {
    name: "ccswarm",
    tagline: "Rust-Based Multi-Agent Orchestration System",
    website: "https://crates.io/crates/ccswarm",
    github: "https://github.com/nwiizo/ccswarm",
    color: "#f97316",
    creator: "nwiizo",
    license: "MIT",
    language: "Rust",
    launchDate: "2025",
    category: "High-Performance Orchestrator",
    stars: "50+",
    activity: "Active - v0.3.8 latest",
  },
  codeConductor: {
    name: "Code Conductor",
    tagline: "GitHub-Native Parallel Agent Orchestration",
    website: "https://github.com/ryanmac/code-conductor",
    github: "https://github.com/ryanmac/code-conductor",
    color: "#3b82f6",
    creator: "ryanmac",
    license: "MIT",
    language: "Python + Bash",
    launchDate: "2025",
    category: "GitHub Actions Orchestration",
    stars: "58",
    activity: "Active - v0.1.3",
  },
  agentrooms: {
    name: "Claude Code Agentrooms",
    tagline: "Desktop App for Multi-Agent Coordination",
    website: "https://claudecode.run/",
    github: "https://github.com/baryhuang/claude-code-by-agents",
    color: "#8b5cf6",
    creator: "Bary Huang",
    license: "MIT",
    language: "TypeScript (Deno backend + React frontend)",
    launchDate: "2025",
    category: "Desktop Application",
    stars: "100+",
    activity: "Active development",
  },
};

// Key differences between tools
export const keyDifferences = [
  {
    category: "Installation",
    ccMirror: "npx cc-mirror quick --provider mirror",
    ccswarm: "cargo install ccswarm",
    codeConductor: "bash <(curl -fsSL .../conductor-init.sh)",
    agentrooms: "Download desktop app + deno task dev",
  },
  {
    category: "Architecture",
    ccMirror: "Task JSON files + Native Claude Code background execution",
    ccswarm: "Rust channels + WebSocket (ACP) to Claude Code",
    codeConductor: "GitHub Actions + Git worktrees",
    agentrooms: "Deno backend + Electron frontend + HTTP agents",
  },
  {
    category: "Agent Coordination",
    ccMirror: "Conductor pattern with dependency graphs",
    ccswarm: "Master/Worker with specialized agents",
    codeConductor: "Autonomous agents claiming GitHub issues",
    agentrooms: "@mentions routing to specific agents",
  },
  {
    category: "Git Integration",
    ccMirror: "Native Claude Code git tools",
    ccswarm: "Built-in worktree isolation",
    codeConductor: "GitHub-first with auto PR creation",
    agentrooms: "Agent-specific repositories",
  },
];

// Feature comparison
export const featureComparison = [
  { feature: "Zero External Dependencies", ccMirror: true, ccswarm: false, codeConductor: false, agentrooms: false },
  { feature: "Dependency Task Graphs", ccMirror: true, ccswarm: true, codeConductor: false, agentrooms: true },
  { feature: "Background Agent Execution", ccMirror: true, ccswarm: true, codeConductor: true, agentrooms: true },
  { feature: "Git Worktree Isolation", ccMirror: false, ccswarm: true, codeConductor: true, agentrooms: false },
  { feature: "Custom AI Providers", ccMirror: true, ccswarm: true, codeConductor: false, agentrooms: false },
  { feature: "Visual Dashboard/UI", ccMirror: false, ccswarm: true, codeConductor: false, agentrooms: true },
  { feature: "GitHub Actions Integration", ccMirror: false, ccswarm: false, codeConductor: true, agentrooms: false },
  { feature: "Remote Agent Support", ccMirror: false, ccswarm: false, codeConductor: false, agentrooms: true },
  { feature: "Self-Reflection Engine", ccMirror: false, ccswarm: true, codeConductor: false, agentrooms: false },
  { feature: "Session Persistence", ccMirror: false, ccswarm: true, codeConductor: false, agentrooms: false },
  { feature: "Specialized Agent Roles", ccMirror: false, ccswarm: true, codeConductor: true, agentrooms: true },
  { feature: "Security Scanning", ccMirror: false, ccswarm: true, codeConductor: false, agentrooms: false },
  { feature: "Cross-Platform Desktop App", ccMirror: false, ccswarm: false, codeConductor: false, agentrooms: true },
  { feature: "MCP Protocol Support", ccMirror: false, ccswarm: true, codeConductor: false, agentrooms: false },
];

// Architecture details
export const architectureDetails = {
  ccMirror: {
    title: "The Conductor Pattern",
    description: "Unlocks Claude Code's hidden multi-agent orchestration. Zero external dependencies - uses native Task tools and background execution.",
    components: [
      { name: "Task JSON Files", desc: "Stores tasks with blockedBy/blocks relationships" },
      { name: "Orchestrator Skill", desc: "Teaches Claude proven patterns (Fan-Out, Pipeline, Map-Reduce)" },
      { name: "Background Agents", desc: "All agents run with run_in_background=True by default" },
      { name: "Team Mode", desc: "TaskCreate, TaskGet, TaskUpdate, TaskList tools" },
      { name: "Isolated Variants", desc: "Each CC Mirror instance has own config/sessions" },
    ],
    workflow: "User Request → Clarify → Decompose → Set Dependencies → Spawn Background Agents → Process Notifications → Synthesize → Deliver",
    strengths: ["Purest form of Claude Code orchestration", "Zero overhead", "Native tool usage", "Task dependency graphs"],
    weaknesses: ["No visual UI", "Limited to Claude Code features", "No specialized agent types"],
  },
  ccswarm: {
    title: "Rust-Native High-Performance System",
    description: "Built with Rust zero-cost abstractions, type-state patterns, and channel-based communication for efficient task delegation.",
    components: [
      { name: "ProactiveMaster", desc: "Autonomous orchestration with predictive intelligence" },
      { name: "Claude ACP Integration", desc: "WebSocket to ws://localhost:9100 with JSON-RPC 2.0" },
      { name: "Specialized Agents", desc: "Frontend, Backend, DevOps, QA, Search, Master" },
      { name: "Sangha System", desc: "Democratic decision-making for agent improvements" },
      { name: "Quality Review", desc: "LLM-based evaluation across 8 dimensions" },
    ],
    workflow: "ccswarm start → Master Claude analyzes → Delegates to specialized agents → Git worktree isolation → Results merged",
    strengths: ["93% token reduction via session persistence", "Self-reflection engine", "Security scanning", "TUI monitoring"],
    weaknesses: ["Requires Rust/Cargo", "More complex setup", "External dependencies"],
  },
  codeConductor: {
    title: "GitHub-Native Orchestration",
    description: "Fully autonomous operation where agents claim GitHub issues, work in isolated worktrees, and create PRs automatically.",
    components: [
      { name: "GitHub Issues", desc: "Tasks created as issues with conductor:task label" },
      { name: "Git Worktrees", desc: "Each agent works in isolated worktree" },
      { name: "GitHub Actions", desc: "Automated CI/CD with built-in authentication" },
      { name: "Auto-Detection", desc: "Installer detects stack (React, Python, Go, etc.)" },
      { name: "Agent Pool", desc: "Frontend, backend, dev agents work in parallel" },
    ],
    workflow: "Create Issue → Agent Claims → Worktree Created → Implementation → PR Created → AI Code Review → Merge",
    strengths: ["Zero manual intervention workflow", "Native GitHub integration", "Auto PR creation", "Stack auto-detection"],
    weaknesses: ["Mac-only Conductor.build app", "GitHub-dependent", "Less control over agent behavior"],
  },
  agentrooms: {
    title: "Desktop Multi-Agent Workspace",
    description: "Electron desktop app with Deno backend for coordinating local and remote Claude Code agents through @mentions.",
    components: [
      { name: "Electron Frontend", desc: "Cross-platform desktop app (Win/Mac/Linux)" },
      { name: "Deno Backend", desc: "Orchestrator running on localhost:8080" },
      { name: "Local Agents", desc: "Multiple agents on different localhost ports" },
      { name: "Remote Agents", desc: "Connect to Mac Mini, cloud instances, etc." },
      { name: "@mentions Routing", desc: "Direct tasks with @agent-name syntax" },
    ],
    workflow: "User → @agent-name command → HTTP to agent endpoint → Claude Code execution → Response aggregation",
    strengths: ["Visual workspace", "Remote agent support", "No API key needed (uses CLI auth)", "Easy agent configuration"],
    weaknesses: ["Requires separate backend start", "Single room support currently", "More moving parts"],
  },
};

// Pros and Cons
export const prosAndCons = {
  ccMirror: {
    pros: [
      "Zero external dependencies - uses native Claude Code",
      "Task dependency graphs with blockedBy/blocks",
      "Background-first agent execution",
      "Supports multiple providers (Z.ai, MiniMax, OpenRouter)",
      "Battle-tested orchestrator skill included",
      "Teaches Claude proven patterns automatically",
      "Completely isolated from main Claude Code",
      "Simple installation via npx",
    ],
    cons: [
      "No visual UI or dashboard",
      "Limited to what Claude Code natively supports",
      "Relies on hidden/disabled Claude Code features",
      "No specialized agent roles",
      "No built-in git worktree isolation",
      "Relatively new project",
    ],
  },
  ccswarm: {
    pros: [
      "High-performance Rust implementation",
      "Specialized agent roles (Frontend, Backend, DevOps, QA)",
      "Self-reflection engine for continuous improvement",
      "93% token reduction via session persistence",
      "Built-in security scanning (OWASP Top 10)",
      "Real-time TUI monitoring",
      "Git worktree isolation built-in",
      "Democratic decision-making via Sangha system",
    ],
    cons: [
      "Requires Rust/Cargo installation",
      "More complex setup than npx",
      "Heavier external dependencies",
      "Learning curve for Rust ecosystem",
      "Still in active development (v0.3.x)",
      "Limited documentation",
    ],
  },
  codeConductor: {
    pros: [
      "Fully autonomous workflow possible",
      "GitHub-native task management",
      "Auto PR creation and merge",
      "Stack auto-detection during install",
      "No GitHub token manual setup needed",
      "Agents work completely in parallel",
      "Built-in AI code review",
      "Simple bash installer",
    ],
    cons: [
      "Conductor.build app is Mac-only",
      "Tied to GitHub ecosystem",
      "Less control over agent behavior",
      "Python required for orchestration scripts",
      "Known bugs with Claude Agent SDK async",
      "Security concerns about full GitHub access",
      "No agent coordination within tasks",
    ],
  },
  agentrooms: {
    pros: [
      "Visual desktop workspace",
      "Supports local and remote agents",
      "No separate API key needed",
      "Cross-platform support (Win/Mac/Linux)",
      "@mentions for intuitive agent routing",
      "Orchestrator handles task decomposition",
      "Easy to add/remove agents via UI",
      "Open source and actively developed",
    ],
    cons: [
      "Requires starting backend separately",
      "Currently supports only one agent room",
      "More moving parts to manage",
      "Desktop app required (no pure CLI)",
      "Less sophisticated than ccswarm orchestration",
      "Limited specialized agent support",
    ],
  },
};

// Use case recommendations
export const useCases = [
  {
    scenario: "Simplest multi-agent setup with minimal overhead",
    recommendation: "CC Mirror",
    reason: "Zero dependencies, uses native Claude Code features, simple npx install",
    icon: "Zap",
  },
  {
    scenario: "High-performance production orchestration",
    recommendation: "ccswarm",
    reason: "Rust performance, session persistence, security scanning, specialized agents",
    icon: "Rocket",
  },
  {
    scenario: "Fully autonomous GitHub workflow",
    recommendation: "Code Conductor",
    reason: "Agents claim issues, create PRs, merge autonomously with no intervention",
    icon: "GitBranch",
  },
  {
    scenario: "Managing remote agents across machines",
    recommendation: "Agentrooms",
    reason: "Only tool supporting remote agent coordination via HTTP",
    icon: "Cloud",
  },
  {
    scenario: "Learning Claude Code multi-agent patterns",
    recommendation: "CC Mirror",
    reason: "Exposes native patterns without abstraction layers",
    icon: "GraduationCap",
  },
  {
    scenario: "Building custom specialized agents",
    recommendation: "ccswarm",
    reason: "Best support for Frontend/Backend/DevOps/QA agent specialization",
    icon: "Users",
  },
  {
    scenario: "Team with non-technical stakeholders",
    recommendation: "Agentrooms",
    reason: "Visual desktop UI makes agent work visible and understandable",
    icon: "Eye",
  },
  {
    scenario: "Existing GitHub-centric workflow",
    recommendation: "Code Conductor",
    reason: "Native GitHub issues/PRs as task management",
    icon: "Github",
  },
];

// Questions answered
export const questionsAnswered = [
  {
    question: "Which tool is most actively maintained?",
    answer: "All four are actively maintained in early 2026. ccswarm has the most frequent releases (v0.3.8). CC Mirror has regular commits. Code Conductor and Agentrooms are both under active development.",
  },
  {
    question: "Which has the best architecture for autonomous operation?",
    answer: "Code Conductor for GitHub-centric autonomous workflows (agents claim issues, create PRs automatically). ccswarm for autonomous task generation and self-reflection. CC Mirror for native Claude Code autonomous patterns.",
  },
  {
    question: "Which supports the conductor/supervisor pattern best?",
    answer: "CC Mirror literally implements 'The Conductor' pattern with task decomposition and dependency graphs. ccswarm has Master Claude as supervisor. Both excel at hierarchical coordination.",
  },
  {
    question: "Which integrates best with existing workflows?",
    answer: "Code Conductor for GitHub workflows. CC Mirror for existing Claude Code users. Agentrooms for teams needing visual management. ccswarm for teams wanting specialized agent roles.",
  },
  {
    question: "How do they handle agent failures and recovery?",
    answer: "ccswarm has explicit session persistence and crash recovery. CC Mirror uses Claude Code's native error handling. Code Conductor relies on GitHub Actions retry. Agentrooms depends on Deno backend stability.",
  },
  {
    question: "What's the learning curve for each?",
    answer: "CC Mirror: Lowest (npx install, uses existing Claude patterns). Agentrooms: Low (visual UI). Code Conductor: Medium (GitHub Actions knowledge helps). ccswarm: Highest (Rust ecosystem, TUI commands).",
  },
  {
    question: "Can they be combined?",
    answer: "Yes! CC Mirror orchestration patterns could work with Vibe Kanban's UI. ccswarm agents could feed into GitHub via Code Conductor. Agentrooms could coordinate CC Mirror instances on remote machines.",
  },
  {
    question: "Which is production-ready vs experimental?",
    answer: "ccswarm is most production-focused (87.5% test coverage, security scanning). CC Mirror is stable but relies on hidden features. Code Conductor has known bugs with Claude SDK. Agentrooms is early but functional.",
  },
];

// Implementation recommendation
export const recommendation = {
  primary: "CC Mirror",
  secondary: "ccswarm",
  reasoning: [
    "CC Mirror provides the purest form of multi-agent orchestration with zero overhead - it unlocks native Claude Code capabilities that Anthropic built but disabled",
    "The 'Conductor' pattern with task dependency graphs matches the autonomous company vision",
    "Zero external dependencies means maximum stability and minimal maintenance burden",
    "Can be combined with Vibe Kanban for visual task management",
    "ccswarm as secondary for when specialized agent roles and session persistence become critical",
  ],
  implementationPath: [
    { phase: "Phase 1", title: "Start with CC Mirror", tasks: ["Install and test CC Mirror", "Learn the Conductor pattern", "Understand task JSON structure", "Test background agent execution"] },
    { phase: "Phase 2", title: "Integrate with Vibe Kanban", tasks: ["Use VK for visual task management", "CC Mirror for actual orchestration", "Map VK tasks to CC Mirror task graphs", "Build bridge between systems"] },
    { phase: "Phase 3", title: "Add ccswarm for specialized agents", tasks: ["Install ccswarm for specialized roles", "Use Frontend/Backend/DevOps agents", "Implement session persistence", "Add security scanning to pipeline"] },
    { phase: "Phase 4", title: "Consider distributed execution", tasks: ["Evaluate Agentrooms for remote agents", "Code Conductor for GitHub automation", "Build unified orchestration layer", "Scale to multiple machines"] },
  ],
};

// Activity and community data
export const activityData = {
  ccMirror: {
    commits: "Active",
    issues: "Low (early project)",
    community: "Growing (Twitter presence)",
    documentation: "Good (README + docs folder)",
    lastUpdate: "January 2026",
  },
  ccswarm: {
    commits: "Very Active",
    issues: "Moderate",
    community: "Small but dedicated",
    documentation: "Moderate (CHANGELOG detailed)",
    lastUpdate: "January 2026",
  },
  codeConductor: {
    commits: "Active",
    issues: "Active (bug reports)",
    community: "Growing",
    documentation: "Good (FAQ, Installation guides)",
    lastUpdate: "January 2026",
  },
  agentrooms: {
    commits: "Active",
    issues: "Growing",
    community: "Small",
    documentation: "Basic (README focused)",
    lastUpdate: "January 2026",
  },
};
