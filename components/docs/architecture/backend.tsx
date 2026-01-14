"use client";

export default function ArchitectureBackend() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[#60a5fa] mb-2">Backend Architecture</h1>
        <p className="text-gray-400">API routes, authentication, and services</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">API Routes</h2>
        <p className="text-gray-300 mb-4">
          Next.js API routes handle all backend functionality:
        </p>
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
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Authentication</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li><strong>Provider:</strong> Supabase Auth</li>
          <li><strong>Method:</strong> Email/password + OAuth</li>
          <li><strong>Session:</strong> JWT tokens in cookies</li>
          <li><strong>Middleware:</strong> Route protection via Next.js middleware</li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">External Services</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#3fb950] font-medium mb-2">Anthropic (Claude)</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>Claude 3.5 Sonnet API</li>
              <li>Streaming responses</li>
              <li>Tool use capabilities</li>
            </ul>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#58a6ff] font-medium mb-2">Supabase</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>Authentication</li>
              <li>User metadata</li>
              <li>Chat history storage</li>
            </ul>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#f0883e] font-medium mb-2">ElevenLabs</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>Text-to-speech</li>
              <li>Voice cloning</li>
              <li>Streaming audio</li>
            </ul>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#a78bfa] font-medium mb-2">File System</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>Local workspace storage</li>
              <li>Document persistence</li>
              <li>User files</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Error Handling</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li>Structured error responses with codes</li>
          <li>Graceful degradation for service failures</li>
          <li>Client-side error boundaries</li>
          <li>Logging for debugging</li>
        </ul>
      </section>
    </div>
  );
}
