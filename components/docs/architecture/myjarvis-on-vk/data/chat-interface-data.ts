// VK to Jarvis concept mapping - used by chat-interface-tab
export const conceptMapping = [
  { vk: "Project", jarvis: "User Account", color: "#58a6ff" },
  { vk: "Task", jarvis: "Conversation", color: "#3fb950" },
  { vk: "Workspace", jarvis: "Agent Context", color: "#a78bfa" },
  { vk: "Session", jarvis: "Agent Dispatch", color: "#f0883e" },
  { vk: "Execution Process", jarvis: "Agent Action", color: "#f85149" },
];

// Task status mapping
export const statusMapping = [
  { status: "todo", meaning: "Draft conversation (not started)", color: "#6e7681" },
  { status: "inprogress", meaning: "Active conversation with running agents", color: "#58a6ff" },
  { status: "inreview", meaning: "Waiting for user review", color: "#f0883e" },
  { status: "done", meaning: "Completed conversation", color: "#3fb950" },
  { status: "cancelled", meaning: "Abandoned/deleted conversation", color: "#f85149" },
];

// Chat History Management (also used here)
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

// Session Management (also used here)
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
