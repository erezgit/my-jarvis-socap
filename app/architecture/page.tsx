"use client";

import { Box, Layout, Server, Cpu, ListTodo } from "lucide-react";

export default function ArchitecturePage() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-lg bg-[#252525] text-[#58a6ff]">
            <Box className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#60a5fa]">System Architecture</h1>
            <p className="text-sm text-[#6e7681]">Technical reference and design principles</p>
          </div>
        </div>

        {/* ==================== SYSTEM OVERVIEW ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <Box className="w-5 h-5 text-[#58a6ff]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">System Overview</h2>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Architecture Philosophy</h3>
            <p className="text-gray-300 mb-4">
              My Jarvis Desktop is built on a separation of concerns principle: the UI is a dumb renderer,
              the agent is the brain, and the file system is the source of truth.
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li><strong>UI Layer:</strong> React/Next.js renders state, doesn&apos;t make decisions</li>
              <li><strong>Agent Layer:</strong> Claude SDK handles all intelligence</li>
              <li><strong>Storage Layer:</strong> File system + Supabase for persistence</li>
            </ul>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">System Components</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#3fb950] font-medium mb-2">Frontend (Next.js)</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>React 19 with Server Components</li>
                  <li>App Router for navigation</li>
                  <li>Tailwind CSS for styling</li>
                </ul>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#58a6ff] font-medium mb-2">Backend (API Routes)</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>Next.js API routes</li>
                  <li>Claude SDK integration</li>
                  <li>File system operations</li>
                </ul>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#f0883e] font-medium mb-2">Agent (Claude)</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>Claude 3.5 Sonnet</li>
                  <li>Tool use for actions</li>
                  <li>Streaming responses</li>
                </ul>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#a78bfa] font-medium mb-2">Storage</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>Local file system (workspace)</li>
                  <li>Supabase (auth, metadata)</li>
                  <li>Chat history persistence</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Data Flow</h3>
            <div className="flex items-center gap-4 text-gray-300 flex-wrap">
              <span className="bg-[#1a1a1a] px-3 py-2 rounded">User Input</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#1a1a1a] px-3 py-2 rounded">API Route</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#1a1a1a] px-3 py-2 rounded">Claude Agent</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#1a1a1a] px-3 py-2 rounded">Tool Execution</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#1a1a1a] px-3 py-2 rounded">UI Update</span>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Key Design Decisions</h3>
            <ol className="list-decimal list-inside text-gray-300 space-y-2">
              <li><strong>File-based content:</strong> All documents stored as files, not database records</li>
              <li><strong>Streaming-first:</strong> All AI responses streamed for responsiveness</li>
              <li><strong>Voice-optional:</strong> Voice enhances but doesn&apos;t require different code paths</li>
              <li><strong>MDX for documents:</strong> Markdown + React components for rich content</li>
            </ol>
          </div>
        </section>

        {/* ==================== FRONTEND ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <Layout className="w-5 h-5 text-[#3fb950]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">Frontend Architecture</h2>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Technology Stack</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li><strong>Framework:</strong> Next.js 15 with App Router</li>
              <li><strong>UI Library:</strong> React 19</li>
              <li><strong>Styling:</strong> Tailwind CSS</li>
              <li><strong>Icons:</strong> Lucide React</li>
              <li><strong>State:</strong> React hooks + context</li>
            </ul>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Layout Structure</h3>
            <div className="bg-[#1a1a1a] rounded p-4 font-mono text-sm">
              <pre className="text-gray-300">{`app/
├── layout.tsx          # Root layout with sidebar
├── page.tsx            # Dashboard
├── architecture/       # Architecture docs
├── product/           # Product docs
├── roadmap/           # Roadmap
├── tickets/           # Ticket views
└── users/             # User management`}</pre>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Component Organization</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#3fb950] font-medium mb-2">components/</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>sidebar.tsx - Navigation sidebar</li>
                  <li>ui/ - Reusable UI components</li>
                  <li>docs/ - Documentation components</li>
                  <li>tickets/ - Ticket components</li>
                </ul>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#58a6ff] font-medium mb-2">app/</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>Page components</li>
                  <li>API routes</li>
                  <li>Layouts</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Styling Patterns</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#333]">
                    <th className="text-left py-2 text-gray-300">Color</th>
                    <th className="text-left py-2 text-gray-300">Usage</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400">
                  <tr className="border-b border-[#333]">
                    <td className="py-2"><span className="text-[#60a5fa]">#60a5fa</span></td>
                    <td className="py-2">Primary accent, headings</td>
                  </tr>
                  <tr className="border-b border-[#333]">
                    <td className="py-2"><span className="text-[#3fb950]">#3fb950</span></td>
                    <td className="py-2">Success, completed states</td>
                  </tr>
                  <tr className="border-b border-[#333]">
                    <td className="py-2"><span className="text-[#f87171]">#f87171</span></td>
                    <td className="py-2">Error, warning states</td>
                  </tr>
                  <tr>
                    <td className="py-2">#1a1a1a / #252525</td>
                    <td className="py-2">Background levels</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ==================== BACKEND ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <Server className="w-5 h-5 text-[#f0883e]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">Backend Architecture</h2>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">API Routes</h3>
            <p className="text-gray-300 mb-4">Next.js API routes handle all backend functionality:</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#333]">
                    <th className="text-left py-2 text-gray-300">Endpoint</th>
                    <th className="text-left py-2 text-gray-300">Purpose</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400">
                  <tr className="border-b border-[#333]">
                    <td className="py-2">/api/chat</td>
                    <td className="py-2">Claude agent interactions</td>
                  </tr>
                  <tr className="border-b border-[#333]">
                    <td className="py-2">/api/files</td>
                    <td className="py-2">File system operations</td>
                  </tr>
                  <tr className="border-b border-[#333]">
                    <td className="py-2">/api/voice</td>
                    <td className="py-2">Voice synthesis</td>
                  </tr>
                  <tr>
                    <td className="py-2">/api/auth</td>
                    <td className="py-2">Authentication</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Authentication</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li><strong>Provider:</strong> Supabase Auth</li>
              <li><strong>Method:</strong> Email/password + OAuth</li>
              <li><strong>Session:</strong> JWT tokens in cookies</li>
              <li><strong>Middleware:</strong> Route protection via Next.js middleware</li>
            </ul>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">External Services</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#3fb950] font-medium mb-2">Anthropic (Claude)</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>Claude 3.5 Sonnet API</li>
                  <li>Streaming responses</li>
                  <li>Tool use capabilities</li>
                </ul>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#58a6ff] font-medium mb-2">Supabase</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>Authentication</li>
                  <li>User metadata</li>
                  <li>Chat history storage</li>
                </ul>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#f0883e] font-medium mb-2">ElevenLabs</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>Text-to-speech</li>
                  <li>Voice cloning</li>
                  <li>Streaming audio</li>
                </ul>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#a78bfa] font-medium mb-2">File System</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>Local workspace storage</li>
                  <li>Document persistence</li>
                  <li>User files</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== AGENT ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <Cpu className="w-5 h-5 text-[#a78bfa]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">Agent Architecture</h2>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Claude Integration</h3>
            <p className="text-gray-300 mb-4">
              The agent uses Claude 3.5 Sonnet via the Anthropic SDK with tool use for actions:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li><strong>Model:</strong> claude-3-5-sonnet-20241022</li>
              <li><strong>Max Tokens:</strong> 4096 for responses</li>
              <li><strong>Streaming:</strong> Enabled for responsiveness</li>
              <li><strong>System Prompt:</strong> Defines Jarvis persona and capabilities</li>
            </ul>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Available Tools</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#3fb950] font-medium mb-2">File Operations</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>create_file - Create new files</li>
                  <li>read_file - Read file contents</li>
                  <li>update_file - Modify files</li>
                  <li>list_files - Browse workspace</li>
                </ul>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#58a6ff] font-medium mb-2">Workspace</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>create_folder - Create directories</li>
                  <li>move_file - Relocate files</li>
                  <li>delete_file - Remove files</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Voice Generation</h3>
            <p className="text-gray-300 mb-4">Voice synthesis via ElevenLabs API:</p>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li><strong>Model:</strong> eleven_multilingual_v2</li>
              <li><strong>Voice ID:</strong> Custom cloned voice</li>
              <li><strong>Streaming:</strong> Audio chunks for low latency</li>
              <li><strong>Format:</strong> MP3 audio output</li>
            </ul>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Conversation Flow</h3>
            <div className="flex items-center gap-4 text-gray-300 flex-wrap">
              <span className="bg-[#1a1a1a] px-3 py-2 rounded">User Message</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#1a1a1a] px-3 py-2 rounded">Claude API</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#1a1a1a] px-3 py-2 rounded">Tool Calls</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#1a1a1a] px-3 py-2 rounded">Response</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#1a1a1a] px-3 py-2 rounded">Voice (optional)</span>
            </div>
          </div>
        </section>

        {/* ==================== VIBE KANBAN ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <ListTodo className="w-5 h-5 text-[#f778ba]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">Vibe Kanban Architecture</h2>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">System Overview</h3>
            <ol className="list-decimal list-inside text-gray-300 space-y-2">
              <li>Full-stack Rust backend (Axum) + TypeScript/React frontend (Vite)</li>
              <li>SQLite database with SQLx for persistence</li>
              <li>REST API at localhost:3100</li>
              <li>MCP Server exposes tools for external LLM integration</li>
              <li>Git worktrees for isolated agent execution</li>
            </ol>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Key Technologies</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#333]">
                    <th className="text-left py-2 text-gray-300">Layer</th>
                    <th className="text-left py-2 text-gray-300">Technology</th>
                    <th className="text-left py-2 text-gray-300">Purpose</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400">
                  <tr className="border-b border-[#333]">
                    <td className="py-2">Backend</td>
                    <td className="py-2">Rust + Axum</td>
                    <td className="py-2">HTTP server, API routes</td>
                  </tr>
                  <tr className="border-b border-[#333]">
                    <td className="py-2">Database</td>
                    <td className="py-2">SQLite + SQLx</td>
                    <td className="py-2">Persistence, migrations</td>
                  </tr>
                  <tr className="border-b border-[#333]">
                    <td className="py-2">Frontend</td>
                    <td className="py-2">React + TypeScript + Vite</td>
                    <td className="py-2">Web UI</td>
                  </tr>
                  <tr>
                    <td className="py-2">Package</td>
                    <td className="py-2">npm (npx)</td>
                    <td className="py-2">Distribution via npx vibe-kanban</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">REST API Endpoints</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#333]">
                    <th className="text-left py-2 text-gray-300">Endpoint</th>
                    <th className="text-left py-2 text-gray-300">Method</th>
                    <th className="text-left py-2 text-gray-300">Description</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400">
                  <tr className="border-b border-[#333]">
                    <td className="py-2">/api/projects</td>
                    <td className="py-2">GET</td>
                    <td className="py-2">List all projects</td>
                  </tr>
                  <tr className="border-b border-[#333]">
                    <td className="py-2">/api/tasks</td>
                    <td className="py-2">GET/POST</td>
                    <td className="py-2">List/create tasks</td>
                  </tr>
                  <tr className="border-b border-[#333]">
                    <td className="py-2">/api/tasks/&#123;id&#125;</td>
                    <td className="py-2">GET/PUT/DELETE</td>
                    <td className="py-2">Task CRUD</td>
                  </tr>
                  <tr>
                    <td className="py-2">/api/workspaces</td>
                    <td className="py-2">POST</td>
                    <td className="py-2">Create workspace for task</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Agent Executors</h3>
            <p className="text-gray-300 mb-4">Each agent type has its own executor:</p>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="bg-[#1a1a1a] rounded p-3 text-center">
                <span className="text-[#3fb950]">Claude Code</span>
              </div>
              <div className="bg-[#1a1a1a] rounded p-3 text-center">
                <span className="text-gray-300">Gemini CLI</span>
              </div>
              <div className="bg-[#1a1a1a] rounded p-3 text-center">
                <span className="text-gray-300">OpenAI Codex</span>
              </div>
              <div className="bg-[#1a1a1a] rounded p-3 text-center">
                <span className="text-gray-300">Cursor Agent</span>
              </div>
              <div className="bg-[#1a1a1a] rounded p-3 text-center">
                <span className="text-gray-300">Amp</span>
              </div>
              <div className="bg-[#1a1a1a] rounded p-3 text-center">
                <span className="text-gray-300">Copilot</span>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Database Schema</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#333]">
                    <th className="text-left py-2 text-gray-300">Table</th>
                    <th className="text-left py-2 text-gray-300">Purpose</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400">
                  <tr className="border-b border-[#333]">
                    <td className="py-2">projects</td>
                    <td className="py-2">Project metadata</td>
                  </tr>
                  <tr className="border-b border-[#333]">
                    <td className="py-2">tasks</td>
                    <td className="py-2">Task definitions</td>
                  </tr>
                  <tr className="border-b border-[#333]">
                    <td className="py-2">workspaces</td>
                    <td className="py-2">Git worktree associations</td>
                  </tr>
                  <tr className="border-b border-[#333]">
                    <td className="py-2">sessions</td>
                    <td className="py-2">Agent sessions</td>
                  </tr>
                  <tr>
                    <td className="py-2">execution_processes</td>
                    <td className="py-2">Individual execution runs</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
