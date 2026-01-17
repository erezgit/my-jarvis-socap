"use client";

export default function Ticket207() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#60a5fa]">Ticket #207: VK Chat UI Architecture Research</h1>
          <span className="px-3 py-1 rounded-xl bg-[#3fb950]/20 text-[#3fb950] text-sm">Complete</span>
        </div>
        <p className="text-gray-400 mt-2">Research on Vibe Kanban chat UI architecture</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Summary</h2>
        <p className="text-gray-300">
          Investigated the chat UI architecture in Vibe Kanban to understand how to integrate with our system.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Key Findings</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>Chat UI uses React with real-time updates</li>
          <li>WebSocket connection for live logs</li>
          <li>Message queue for async communication</li>
          <li>Follow-up API for agent interaction</li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Integration Points</h2>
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
                <td className="py-2">/api/sessions/&#123;id&#125;/follow-up</td>
                <td className="py-2">Send messages to running agent</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2">/api/sessions/&#123;id&#125;/queue</td>
                <td className="py-2">Message queue management</td>
              </tr>
              <tr>
                <td className="py-2">/api/execution-processes/&#123;id&#125;/raw-logs/ws</td>
                <td className="py-2">WebSocket for live logs</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Recommendations</h2>
        <p className="text-gray-300">
          Use the follow-up API for agent communication and WebSocket for real-time updates.
          The message queue can handle async operations when agents are busy.
        </p>
      </section>
    </div>
  );
}
