// Executor types - used by agents-tab
export const executors = [
  { name: "Claude Code", key: "CLAUDE_CODE", status: "Primary", color: "#f0883e" },
  { name: "Codex", key: "CODEX", status: "Supported", color: "#3fb950" },
  { name: "Gemini", key: "GEMINI", status: "Supported", color: "#58a6ff" },
  { name: "Cursor", key: "CURSOR_AGENT", status: "Supported", color: "#a78bfa" },
  { name: "Opencode", key: "OPENCODE", status: "Supported", color: "#6e7681" },
];

// Agent Panel Design
export const agentPanelArchitecture = {
  title: "Agent Panel with Tab Switcher",
  description: "Left panel has tabs: Chat History | Agents. Agents shows working/done columns.",
  layout: {
    tabs: ["History", "Agents"],
    historyTab: "List of archived Jarvis workspaces (conversation history)",
    agentsTab: "Two sections: Working (is_running=true) + Done (completed)",
  },
  agentLifecycle: {
    dispatch: "Jarvis dispatches agent → appears in Working section",
    running: "Agent shows progress, status updates via WebSocket",
    complete: "Agent moves to Done section",
    cleanup: "Done agents removed after viewing (or auto-cleanup)",
  },
  filtering: {
    jarvisSessions: "Workspace name starts with 'Jarvis:'",
    agentSessions: "Workspace name starts with 'Agent:'",
    working: "is_running=true from find_all_with_status()",
    done: "is_running=false AND not archived",
  },
  vkCodeReuse: [
    { component: "CollapsibleSection", usage: "Working/Done sections" },
    { component: "WorkspaceSummary", usage: "Agent cards with status" },
    { component: "is_running field", usage: "Filter working vs done" },
    { component: "WebSocket streaming", usage: "Real-time agent status" },
  ],
};

// Chat History Management
export const chatHistoryArchitecture = {
  title: "Chat History = Archived Workspaces",
  description: "Each Jarvis conversation is a workspace. History uses VK's existing archive mechanism.",
  keyInsight: "VK already has active/archived workspace filtering - we reuse it perfectly",
  mechanism: {
    newChat: "Plus button → archive current workspace, create new one",
    history: "Left panel shows archived Jarvis workspaces (archived=true)",
    filter: "Filter by workspace name prefix: 'Jarvis:' for conversations",
    archiveTrigger: "Archive when new session sends first message (not on click)",
  },
  vkCodeReuse: [
    { component: "WorkspacesSidebar.tsx", usage: "Two sections: active + archived" },
    { component: "useWorkspaceSessions.ts", usage: "Session selection: new vs existing" },
    { component: "Workspace.set_archived()", usage: "Mark workspace as history" },
    { component: "find_all_with_status(archived: true)", usage: "Fetch history list" },
  ],
};

// Session Management
export const sessionManagement = {
  title: "Jarvis Session = VK Workspace",
  mapping: {
    jarvisConversation: "VK Workspace with name='Jarvis: [first message]'",
    agentDispatch: "VK Workspace with name='Agent: [task description]'",
    chatHistory: "Archived workspaces filtered by 'Jarvis:' prefix",
    agentHistory: "Completed workspaces filtered by 'Agent:' prefix",
  },
  sessionFlow: [
    { step: 1, action: "User opens My Jarvis", result: "Load or create Jarvis workspace" },
    { step: 2, action: "User sends message", result: "Create session, start execution" },
    { step: 3, action: "User clicks Plus (new chat)", result: "Archive current, create new workspace" },
    { step: 4, action: "User views history", result: "Show archived Jarvis workspaces" },
    { step: 5, action: "User clicks history item", result: "Load that workspace's sessions" },
  ],
  archiveTiming: "Archive when NEW session sends first message - prevents empty history entries",
};
