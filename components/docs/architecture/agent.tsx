"use client";

export default function ArchitectureAgent() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[#60a5fa] mb-2">Agent Architecture</h1>
        <p className="text-gray-400">Claude SDK integration and voice generation</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Claude Integration</h2>
        <p className="text-gray-300 mb-4">
          The agent uses Claude 3.5 Sonnet via the Anthropic SDK with tool use for actions:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li><strong>Model:</strong> claude-3-5-sonnet-20241022</li>
          <li><strong>Max Tokens:</strong> 4096 for responses</li>
          <li><strong>Streaming:</strong> Enabled for responsiveness</li>
          <li><strong>System Prompt:</strong> Defines Jarvis persona and capabilities</li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Available Tools</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#3fb950] font-medium mb-2">File Operations</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>create_file - Create new files</li>
              <li>read_file - Read file contents</li>
              <li>update_file - Modify files</li>
              <li>list_files - Browse workspace</li>
            </ul>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#58a6ff] font-medium mb-2">Workspace</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>create_folder - Create directories</li>
              <li>move_file - Relocate files</li>
              <li>delete_file - Remove files</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Voice Generation</h2>
        <p className="text-gray-300 mb-4">
          Voice synthesis via ElevenLabs API:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li><strong>Model:</strong> eleven_multilingual_v2</li>
          <li><strong>Voice ID:</strong> Custom cloned voice</li>
          <li><strong>Streaming:</strong> Audio chunks for low latency</li>
          <li><strong>Format:</strong> MP3 audio output</li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Conversation Flow</h2>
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
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Context Management</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li>Chat history stored in Supabase</li>
          <li>Context window: ~200k tokens</li>
          <li>Automatic conversation summarization for long sessions</li>
          <li>System prompt injected at start of each conversation</li>
        </ul>
      </section>
    </div>
  );
}
