"use client";

export default function ArchitectureSystemOverview() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[#60a5fa] mb-2">System Overview</h1>
        <p className="text-gray-400">Architecture philosophy and design principles</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Architecture Philosophy</h2>
        <p className="text-gray-300 mb-4">
          My Jarvis Desktop is built on a separation of concerns principle: the UI is a dumb renderer,
          the agent is the brain, and the file system is the source of truth.
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li><strong>UI Layer:</strong> React/Next.js renders state, doesn&apos;t make decisions</li>
          <li><strong>Agent Layer:</strong> Claude SDK handles all intelligence</li>
          <li><strong>Storage Layer:</strong> File system + Supabase for persistence</li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">System Components</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#3fb950] font-medium mb-2">Frontend (Next.js)</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>React 19 with Server Components</li>
              <li>App Router for navigation</li>
              <li>Tailwind CSS for styling</li>
            </ul>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#58a6ff] font-medium mb-2">Backend (API Routes)</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>Next.js API routes</li>
              <li>Claude SDK integration</li>
              <li>File system operations</li>
            </ul>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#f0883e] font-medium mb-2">Agent (Claude)</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>Claude 3.5 Sonnet</li>
              <li>Tool use for actions</li>
              <li>Streaming responses</li>
            </ul>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#a78bfa] font-medium mb-2">Storage</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>Local file system (workspace)</li>
              <li>Supabase (auth, metadata)</li>
              <li>Chat history persistence</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Data Flow</h2>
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
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Key Design Decisions</h2>
        <ol className="list-decimal list-inside text-gray-300 space-y-2">
          <li><strong>File-based content:</strong> All documents stored as files, not database records</li>
          <li><strong>Streaming-first:</strong> All AI responses streamed for responsiveness</li>
          <li><strong>Voice-optional:</strong> Voice enhances but doesn&apos;t require different code paths</li>
          <li><strong>MDX for documents:</strong> Markdown + React components for rich content</li>
        </ol>
      </section>
    </div>
  );
}
