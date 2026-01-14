"use client";

export default function Ticket173() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#60a5fa]">Ticket #173: Streaming & Delay Capabilities</h1>
          <span className="px-3 py-1 rounded-xl bg-yellow-500/20 text-yellow-500 text-sm">Paused</span>
        </div>
        <p className="text-gray-400 mt-2">Voice delay and streaming improvements</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Summary</h2>
        <p className="text-gray-300">
          Investigation into streaming behavior and delay capabilities for voice interactions.
          Currently paused pending other priorities.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Key Findings</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>Streaming responses work but have chunking issues</li>
          <li>Voice synthesis timing needs optimization</li>
          <li>Delay prompts can simulate streaming behavior</li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Status</h2>
        <p className="text-gray-400">
          This ticket has been paused to focus on higher priority items. Will be revisited after MVP completion.
        </p>
      </section>
    </div>
  );
}
