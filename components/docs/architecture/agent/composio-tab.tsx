"use client";

import { RefreshCw, Users, Key, AlertCircle, MessageSquare, GitBranch, Radio, Clock, FileCode, Network } from "lucide-react";

const composioCapabilities = [
  { name: "Gmail", desc: "Email operations", icon: MessageSquare, color: "#f85149" },
  { name: "GitHub", desc: "Repository operations", icon: GitBranch, color: "#3fb950" },
  { name: "Slack", desc: "Team messaging", icon: Radio, color: "#a78bfa" },
  { name: "Calendar", desc: "Event management", icon: Clock, color: "#58a6ff" },
  { name: "Notion", desc: "Document operations", icon: FileCode, color: "#f0883e" },
  { name: "500+ Apps", desc: "Dynamic toolkits", icon: Network, color: "#d2a8ff" },
];

const composioCode = `// Create Composio session per chat
const composioSession = await composio.create(userId, {
  toolkits: ['gmail', 'github', 'slack']
});

// Configure Claude SDK with dynamic MCP URL
const mcpServers = {
  composio: {
    type: 'http',
    url: composioSession.mcp.url,
    headers: composioSession.mcp.headers
  }
};

// Claude SDK automatically discovers and uses Composio tools
const response = await claude.query(message, { mcpServers });`;

export default function ComposioTab() {
  return (
    <div className="space-y-6">
      {/* Dynamic MCP Session Architecture */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#d2a8ff] mb-4">Composio Tool Router Integration</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Dynamic MCP sessions for 500+ app integrations. Each user gets isolated Composio entity via Supabase UUID.
          <br />
          Integration Point: <code className="text-[#d2a8ff] bg-[#252525] px-1 rounded">/lib/claude-webui-server/executeClaudeCommand()</code>
        </p>

        {/* Status Warning */}
        <div className="bg-[#f8514920] border border-[#f85149]/30 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-5 h-5 text-[#f85149]" />
            <h3 className="text-sm font-medium text-[#f85149]">Current Status: BLOCKED</h3>
          </div>
          <p className="text-xs text-[#8b949e]">
            esbuild externalization completely ineffective - Composio still bundled causing crashes.
            <br />
            Evidence: Stack trace shows bundled location: <code className="text-[#f85149]">node_modules/composio-core/index.js (file:///app/.../node.js:66021:17)</code>
          </p>
        </div>

        {/* Code Example */}
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {composioCode}
          </pre>
        </div>
      </section>

      {/* Tool Router Benefits */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Tool Router Benefits</h2>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { title: "Dynamic Sessions", desc: "Ephemeral MCP URLs with automatic lifecycle management", icon: RefreshCw },
            { title: "User Isolation", desc: "Each user gets isolated Composio entity via Supabase UUID", icon: Users },
            { title: "OAuth Management", desc: "Composio handles ALL credential storage and refresh", icon: Key },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-[#1e1e1e] rounded-lg p-4">
                <Icon className="w-6 h-6 text-[#3fb950] mb-3" />
                <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{item.title}</h3>
                <p className="text-xs text-[#6e7681]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 500+ Apps Integration */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">500+ App Integrations</h2>
        <div className="grid grid-cols-6 gap-4">
          {composioCapabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.name}
                className="bg-[#252525] rounded-lg p-4 text-center border-t-2"
                style={{ borderColor: cap.color }}
              >
                <Icon className="w-6 h-6 mx-auto mb-2" style={{ color: cap.color }} />
                <div className="text-sm font-medium text-[#e6edf3]">{cap.name}</div>
                <div className="text-xs text-[#6e7681]">{cap.desc}</div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
