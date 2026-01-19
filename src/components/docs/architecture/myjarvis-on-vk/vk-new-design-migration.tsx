"use client";

import { ArrowRight, Plus, History, MessageSquare, EyeOff, Eye, Layers, GitBranch, Settings, Layout } from "lucide-react";

// VK New Design Current Structure
const vkNewDesignPanels = [
  {
    name: "Sidebar",
    description: "Workspace list with search, create button, active/archived sections",
    visible: "isSidebarVisible",
    color: "#a78bfa",
    components: ["WorkspacesSidebar"],
    wantForJarvis: true,
    jarvisUse: "History view - shows past conversations"
  },
  {
    name: "Main Panel",
    description: "Chat interface with ConversationList and SessionChatBoxContainer",
    visible: "isMainPanelVisible",
    color: "#58a6ff",
    components: ["WorkspacesMainContainer", "ConversationList", "SessionChatBoxContainer"],
    wantForJarvis: true,
    jarvisUse: "Chat view - the main Jarvis conversation"
  },
  {
    name: "Changes/Logs/Preview Panel",
    description: "Middle panel that appears when viewing code, logs, or preview",
    visible: "isChangesMode || isLogsMode || isPreviewMode",
    color: "#f0883e",
    components: ["ChangesPanelContainer", "LogsContentContainer", "PreviewBrowserContainer"],
    wantForJarvis: false,
    jarvisUse: "Hide for now - not needed for basic Jarvis"
  },
  {
    name: "Git Panel",
    description: "Right panel with git operations, file tree, PR info",
    visible: "isGitPanelVisible",
    color: "#3fb950",
    components: ["GitPanel", "FileTreeContainer", "ProcessListContainer"],
    wantForJarvis: false,
    jarvisUse: "Hide - Jarvis doesn't need git operations"
  },
  {
    name: "Navbar",
    description: "Top bar with workspace title, tree icon, mode toggles",
    visible: "always",
    color: "#f85149",
    components: ["NavbarContainer"],
    wantForJarvis: false,
    jarvisUse: "Replace with JarvisNavbar"
  },
];

// What we want to show/hide
const panelVisibility = [
  { panel: "Sidebar", vkDefault: true, jarvisChat: false, jarvisHistory: true },
  { panel: "Main Panel", vkDefault: true, jarvisChat: true, jarvisHistory: false },
  { panel: "Changes Panel", vkDefault: false, jarvisChat: false, jarvisHistory: false },
  { panel: "Git Panel", vkDefault: true, jarvisChat: false, jarvisHistory: false },
  { panel: "VK Navbar", vkDefault: true, jarvisChat: false, jarvisHistory: false },
  { panel: "Jarvis Navbar", vkDefault: false, jarvisChat: true, jarvisHistory: true },
];

// Jarvis Navbar spec - Order: Plus (left), History (middle), Chat (right)
const jarvisNavbarButtons = [
  { icon: "Plus", label: "New", action: "Create new workspace, switch to Chat view", color: "#3fb950" },
  { icon: "History", label: "History", action: "Show Sidebar only, hide Main Panel", color: "#a78bfa" },
  { icon: "MessageSquare", label: "Chat", action: "Show Main Panel only, hide Sidebar", color: "#58a6ff" },
];

// Layout Store changes needed
const layoutStoreChanges = [
  {
    property: "isJarvisMode",
    type: "boolean",
    purpose: "Master flag to enable Jarvis-specific behavior",
    default: "false (or read from env/config)"
  },
  {
    property: "jarvisView",
    type: "'chat' | 'history'",
    purpose: "Which view is active in Jarvis mode",
    default: "'chat'"
  },
  {
    property: "setJarvisView",
    type: "function",
    purpose: "Toggle between chat and history views",
    default: "n/a"
  },
];

// Implementation steps
const implementationSteps = [
  {
    step: 1,
    title: "Add Jarvis mode to layout store",
    description: "Add isJarvisMode and jarvisView to useLayoutStore",
    files: ["stores/useLayoutStore.ts"],
    effort: "Small"
  },
  {
    step: 2,
    title: "Create JarvisNavbar component",
    description: "Three buttons: Chat, History, Plus. Controls jarvisView state.",
    files: ["components/ui-new/views/JarvisNavbar.tsx"],
    effort: "Small"
  },
  {
    step: 3,
    title: "Modify WorkspacesLayout",
    description: "When isJarvisMode: hide Git Panel, Changes/Logs/Preview, swap Navbar",
    files: ["containers/WorkspacesLayout.tsx"],
    effort: "Medium"
  },
  {
    step: 4,
    title: "Add exclusive view logic",
    description: "In Jarvis mode, show ONLY Sidebar OR Main Panel, never both",
    files: ["containers/WorkspacesLayout.tsx"],
    effort: "Small"
  },
  {
    step: 5,
    title: "Implement Plus button action",
    description: "Create workspace via API, navigate to it, switch to chat view",
    files: ["views/JarvisNavbar.tsx", "contexts/WorkspaceContext.tsx"],
    effort: "Medium"
  },
  {
    step: 6,
    title: "Enable via config/env",
    description: "Set JARVIS_MODE=true or pass prop to enable Jarvis behavior",
    files: ["App.tsx or config"],
    effort: "Small"
  },
];

// Components we reuse vs replace
const componentStrategy = [
  { component: "ConversationList", strategy: "REUSE", reason: "Same VirtuosoMessageList, same chat rendering" },
  { component: "SessionChatBoxContainer", strategy: "REUSE", reason: "All chat input logic already built" },
  { component: "WorkspacesSidebar", strategy: "REUSE", reason: "Perfect for history view" },
  { component: "WorkspacesMainContainer", strategy: "REUSE", reason: "Wraps chat components correctly" },
  { component: "NavbarContainer", strategy: "REPLACE", reason: "Need JarvisNavbar instead" },
  { component: "GitPanel", strategy: "HIDE", reason: "Not needed for Jarvis" },
  { component: "ChangesPanelContainer", strategy: "HIDE", reason: "Not needed for Jarvis" },
  { component: "PreviewBrowserContainer", strategy: "HIDE", reason: "Not needed for Jarvis" },
];

export default function VkNewDesignMigrationTab() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-[#1e1e1e] rounded-xl p-6 border border-[#58a6ff]/30">
        <h2 className="text-xl font-bold text-[#58a6ff] mb-2">VK New Design → My Jarvis Migration</h2>
        <p className="text-sm text-[#8b949e]">
          VK has a hidden new design at /workspaces. It's chat-focused with a sidebar for workspace history -
          exactly what we need. This document maps how to adapt it for My Jarvis.
        </p>
      </section>

      {/* Current VK New Design Structure */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">VK New Design Panel Structure</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          The /workspaces route uses Allotment for a 4-panel layout. We want to simplify to 2 panels (exclusive).
        </p>

        {/* Visual Layout */}
        <div className="bg-[#252525] rounded-xl p-4 mb-6">
          <div className="text-xs text-[#6e7681] mb-3 text-center">VK New Design Current Layout</div>
          <div className="flex gap-1 h-48 border border-[#333] rounded-lg overflow-hidden">
            {/* Sidebar */}
            <div className="w-48 bg-[#a78bfa]/10 border-r border-[#333] p-2">
              <div className="text-xs text-[#a78bfa] font-medium mb-2">Sidebar</div>
              <div className="space-y-1">
                <div className="text-[10px] text-[#6e7681] bg-[#1e1e1e] rounded p-1">+ Create</div>
                <div className="text-[10px] text-[#6e7681] bg-[#1e1e1e] rounded p-1">Workspace 1</div>
                <div className="text-[10px] text-[#6e7681] bg-[#1e1e1e] rounded p-1">Workspace 2</div>
                <div className="text-[10px] text-[#6e7681] mt-2">Archived ▼</div>
              </div>
            </div>

            {/* Main Panel */}
            <div className="flex-1 bg-[#58a6ff]/10 p-2">
              <div className="text-xs text-[#58a6ff] font-medium mb-2">Main Panel (Chat)</div>
              <div className="space-y-1 flex-1">
                <div className="text-[10px] text-[#6e7681] bg-[#1e1e1e] rounded p-1 w-3/4">User message...</div>
                <div className="text-[10px] text-[#6e7681] bg-[#1e1e1e] rounded p-1 w-3/4 ml-auto">Agent response...</div>
              </div>
              <div className="text-[10px] text-[#6e7681] bg-[#1e1e1e] rounded p-1 mt-auto">Input box...</div>
            </div>

            {/* Changes/Logs Panel (optional) */}
            <div className="w-32 bg-[#f0883e]/10 border-l border-[#333] p-2">
              <div className="text-xs text-[#f0883e] font-medium mb-2">Changes/Logs</div>
              <div className="text-[10px] text-[#6e7681]">(appears when toggled)</div>
            </div>

            {/* Git Panel */}
            <div className="w-40 bg-[#3fb950]/10 border-l border-[#333] p-2">
              <div className="text-xs text-[#3fb950] font-medium mb-2">Git Panel</div>
              <div className="text-[10px] text-[#6e7681]">Branch info</div>
              <div className="text-[10px] text-[#6e7681]">PR status</div>
              <div className="text-[10px] text-[#6e7681]">File tree</div>
            </div>
          </div>
        </div>

        {/* Panel Details */}
        <div className="space-y-3">
          {vkNewDesignPanels.map((panel) => (
            <div
              key={panel.name}
              className="flex items-start gap-4 bg-[#252525] rounded-lg p-4"
              style={{ borderLeft: `3px solid ${panel.color}` }}
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium" style={{ color: panel.color }}>{panel.name}</span>
                  {panel.wantForJarvis ? (
                    <Eye className="w-3 h-3 text-[#3fb950]" />
                  ) : (
                    <EyeOff className="w-3 h-3 text-[#f85149]" />
                  )}
                </div>
                <p className="text-xs text-[#8b949e] mb-2">{panel.description}</p>
                <div className="text-xs text-[#6e7681]">
                  <span className="text-[#58a6ff]">For Jarvis:</span> {panel.jarvisUse}
                </div>
              </div>
              <div className="text-right">
                <code className="text-[10px] text-[#6e7681] bg-[#1e1e1e] px-2 py-1 rounded">
                  {panel.visible}
                </code>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Jarvis Target Layout */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">My Jarvis Target Layout</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Single panel at a time. JarvisNavbar on top with three buttons controlling the view.
        </p>

        <div className="grid grid-cols-2 gap-6">
          {/* Chat View */}
          <div className="bg-[#1e1e1e] rounded-xl overflow-hidden">
            <div className="text-xs text-[#58a6ff] bg-[#58a6ff]/10 px-3 py-2 border-b border-[#333] font-medium">
              Chat View (jarvisView = 'chat')
            </div>
            <div className="h-56">
              {/* Jarvis Navbar */}
              <div className="flex items-center justify-between px-3 py-2 border-b border-[#333] bg-[#252525]">
                <span className="text-xs text-[#e6edf3]">My Jarvis</span>
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded bg-[#333] flex items-center justify-center">
                    <Plus className="w-3 h-3 text-[#6e7681]" />
                  </div>
                  <div className="w-6 h-6 rounded bg-[#333] flex items-center justify-center">
                    <History className="w-3 h-3 text-[#6e7681]" />
                  </div>
                  <div className="w-6 h-6 rounded bg-[#58a6ff]/20 flex items-center justify-center">
                    <MessageSquare className="w-3 h-3 text-[#58a6ff]" />
                  </div>
                </div>
              </div>
              {/* Chat Content (full width) */}
              <div className="p-3 h-[calc(100%-40px)] flex flex-col">
                <div className="flex-1 space-y-2">
                  <div className="bg-[#252525] rounded p-2 text-[10px] text-[#8b949e] w-3/4">Help me...</div>
                  <div className="bg-[#3fb950]/10 rounded p-2 text-[10px] text-[#3fb950] w-3/4 ml-auto">I'll help...</div>
                </div>
                <div className="bg-[#252525] rounded p-2 text-[10px] text-[#6e7681]">Message Jarvis...</div>
              </div>
            </div>
          </div>

          {/* History View */}
          <div className="bg-[#1e1e1e] rounded-xl overflow-hidden">
            <div className="text-xs text-[#a78bfa] bg-[#a78bfa]/10 px-3 py-2 border-b border-[#333] font-medium">
              History View (jarvisView = 'history')
            </div>
            <div className="h-56">
              {/* Jarvis Navbar */}
              <div className="flex items-center justify-between px-3 py-2 border-b border-[#333] bg-[#252525]">
                <span className="text-xs text-[#e6edf3]">My Jarvis</span>
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded bg-[#333] flex items-center justify-center">
                    <Plus className="w-3 h-3 text-[#6e7681]" />
                  </div>
                  <div className="w-6 h-6 rounded bg-[#a78bfa]/20 flex items-center justify-center">
                    <History className="w-3 h-3 text-[#a78bfa]" />
                  </div>
                  <div className="w-6 h-6 rounded bg-[#333] flex items-center justify-center">
                    <MessageSquare className="w-3 h-3 text-[#6e7681]" />
                  </div>
                </div>
              </div>
              {/* Sidebar Content (full width) */}
              <div className="p-3 space-y-2">
                <div className="text-xs text-[#6e7681] mb-2">Recent Conversations</div>
                <div className="bg-[#252525] rounded p-2 text-[10px] text-[#e6edf3]">Help me build a feature...</div>
                <div className="bg-[#252525] rounded p-2 text-[10px] text-[#e6edf3]">Debug the login flow...</div>
                <div className="bg-[#252525] rounded p-2 text-[10px] text-[#e6edf3]">Explain this code...</div>
                <div className="text-xs text-[#6e7681] mt-3">Archived</div>
                <div className="bg-[#1e1e1e] rounded p-2 text-[10px] text-[#6e7681]">Old conversation...</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jarvis Navbar Spec */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">JarvisNavbar Component</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Replaces VK's NavbarContainer. Three buttons on the right, "My Jarvis" title on the left.
        </p>

        <div className="grid grid-cols-3 gap-4">
          {jarvisNavbarButtons.map((btn) => (
            <div
              key={btn.label}
              className="bg-[#252525] rounded-lg p-4 border-t-2"
              style={{ borderColor: btn.color }}
            >
              <div className="flex items-center gap-2 mb-2">
                {btn.icon === "MessageSquare" && <MessageSquare className="w-5 h-5" style={{ color: btn.color }} />}
                {btn.icon === "History" && <History className="w-5 h-5" style={{ color: btn.color }} />}
                {btn.icon === "Plus" && <Plus className="w-5 h-5" style={{ color: btn.color }} />}
                <span className="text-sm font-medium" style={{ color: btn.color }}>{btn.label}</span>
              </div>
              <p className="text-xs text-[#8b949e]">{btn.action}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
          <pre className="text-[#e6edf3]">{`// JarvisNavbar.tsx
export function JarvisNavbar() {
  const { jarvisView, setJarvisView } = useLayoutStore();
  const { navigateToCreate } = useWorkspaceContext();

  const handleNewChat = async () => {
    await navigateToCreate();  // Creates new workspace
    setJarvisView('chat');     // Switch to chat view
  };

  return (
    <div className="flex items-center justify-between px-4 py-2 border-b">
      <span className="font-medium">My Jarvis</span>
      <div className="flex gap-2">
        <IconButton
          icon={MessageSquare}
          active={jarvisView === 'chat'}
          onClick={() => setJarvisView('chat')}
        />
        <IconButton
          icon={History}
          active={jarvisView === 'history'}
          onClick={() => setJarvisView('history')}
        />
        <IconButton
          icon={Plus}
          onClick={handleNewChat}
        />
      </div>
    </div>
  );
}`}</pre>
        </div>
      </section>

      {/* Panel Visibility Table */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Panel Visibility Matrix</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-2 px-3 text-[#8b949e]">Panel</th>
                <th className="text-center py-2 px-3 text-[#8b949e]">VK Default</th>
                <th className="text-center py-2 px-3 text-[#58a6ff]">Jarvis Chat</th>
                <th className="text-center py-2 px-3 text-[#a78bfa]">Jarvis History</th>
              </tr>
            </thead>
            <tbody>
              {panelVisibility.map((row) => (
                <tr key={row.panel} className="border-b border-[#333]/50">
                  <td className="py-2 px-3 text-[#e6edf3]">{row.panel}</td>
                  <td className="text-center py-2 px-3">
                    {row.vkDefault ? (
                      <Eye className="w-4 h-4 text-[#3fb950] mx-auto" />
                    ) : (
                      <EyeOff className="w-4 h-4 text-[#6e7681] mx-auto" />
                    )}
                  </td>
                  <td className="text-center py-2 px-3">
                    {row.jarvisChat ? (
                      <Eye className="w-4 h-4 text-[#3fb950] mx-auto" />
                    ) : (
                      <EyeOff className="w-4 h-4 text-[#6e7681] mx-auto" />
                    )}
                  </td>
                  <td className="text-center py-2 px-3">
                    {row.jarvisHistory ? (
                      <Eye className="w-4 h-4 text-[#3fb950] mx-auto" />
                    ) : (
                      <EyeOff className="w-4 h-4 text-[#6e7681] mx-auto" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Component Strategy */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Component Strategy</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Most components stay as-is. We're just changing visibility and the navbar.
        </p>

        <div className="space-y-2">
          {componentStrategy.map((item) => (
            <div key={item.component} className="flex items-center gap-4 bg-[#252525] rounded-lg p-3">
              <code className="text-xs font-mono text-[#e6edf3] w-48">{item.component}</code>
              <span
                className={`text-xs font-medium px-2 py-1 rounded ${
                  item.strategy === 'REUSE' ? 'bg-[#3fb950]/20 text-[#3fb950]' :
                  item.strategy === 'REPLACE' ? 'bg-[#f0883e]/20 text-[#f0883e]' :
                  'bg-[#f85149]/20 text-[#f85149]'
                }`}
              >
                {item.strategy}
              </span>
              <span className="text-xs text-[#8b949e] flex-1">{item.reason}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Implementation Steps */}
      <section className="bg-[#58a6ff]/10 rounded-xl p-6 border border-[#58a6ff]/30">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Implementation Steps</h2>
        <div className="space-y-4">
          {implementationSteps.map((item) => (
            <div key={item.step} className="flex items-start gap-4 bg-[#1e1e1e] rounded-lg p-4">
              <div className="w-8 h-8 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold text-sm shrink-0">
                {item.step}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-[#e6edf3]">{item.title}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded ${
                    item.effort === 'Small' ? 'bg-[#3fb950]/20 text-[#3fb950]' : 'bg-[#f0883e]/20 text-[#f0883e]'
                  }`}>
                    {item.effort}
                  </span>
                </div>
                <p className="text-xs text-[#8b949e] mb-2">{item.description}</p>
                <div className="flex gap-2 flex-wrap">
                  {item.files.map((file) => (
                    <code key={file} className="text-[10px] bg-[#252525] text-[#6e7681] px-2 py-1 rounded">
                      {file}
                    </code>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Code Changes */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Code Changes</h2>

        {/* Layout Store */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-[#f0883e] mb-3">useLayoutStore.ts additions</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`// Add to useLayoutStore
interface LayoutState {
  // ... existing props

  // Jarvis mode
  isJarvisMode: boolean;
  jarvisView: 'chat' | 'history';
  setJarvisMode: (enabled: boolean) => void;
  setJarvisView: (view: 'chat' | 'history') => void;
}

// In the store:
isJarvisMode: false,
jarvisView: 'chat',
setJarvisMode: (enabled) => set({ isJarvisMode: enabled }),
setJarvisView: (view) => set({ jarvisView: view }),`}</pre>
          </div>
        </div>

        {/* WorkspacesLayout */}
        <div>
          <h3 className="text-sm font-medium text-[#a78bfa] mb-3">WorkspacesLayout.tsx changes</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`// In WorkspacesLayout
const { isJarvisMode, jarvisView } = useLayoutStore();

// Compute effective visibility based on mode
const effectiveSidebarVisible = isJarvisMode
  ? jarvisView === 'history'
  : isSidebarVisible;

const effectiveMainPanelVisible = isJarvisMode
  ? jarvisView === 'chat'
  : isMainPanelVisible;

const effectiveGitPanelVisible = isJarvisMode
  ? false  // Always hidden in Jarvis mode
  : isGitPanelVisible;

// In render:
return (
  <div className="flex flex-col h-screen">
    {isJarvisMode ? <JarvisNavbar /> : <NavbarContainer />}
    <Allotment>
      <Allotment.Pane visible={effectiveSidebarVisible}>
        {renderSidebar()}
      </Allotment.Pane>
      <Allotment.Pane visible={effectiveMainPanelVisible}>
        {renderMainPanel()}
      </Allotment.Pane>
      {/* Changes/Logs/Git panes - all hidden in Jarvis mode */}
      <Allotment.Pane visible={!isJarvisMode && (isChangesMode || isLogsMode)}>
        ...
      </Allotment.Pane>
      <Allotment.Pane visible={effectiveGitPanelVisible}>
        ...
      </Allotment.Pane>
    </Allotment>
  </div>
);`}</pre>
          </div>
        </div>
      </section>

      {/* Summary */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Summary</h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <div className="text-2xl font-bold text-[#3fb950] mb-1">80%</div>
            <div className="text-xs text-[#8b949e]">Components reused</div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <div className="text-2xl font-bold text-[#f0883e] mb-1">3</div>
            <div className="text-xs text-[#8b949e]">Files to modify</div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <div className="text-2xl font-bold text-[#58a6ff] mb-1">1</div>
            <div className="text-xs text-[#8b949e]">New component</div>
          </div>
        </div>
        <p className="text-sm text-[#8b949e] mt-4 text-center">
          The VK new design already has everything we need. We're just simplifying the layout and adding a custom navbar.
        </p>
      </section>
    </div>
  );
}
