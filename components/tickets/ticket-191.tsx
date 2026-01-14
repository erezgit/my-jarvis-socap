"use client";

export default function Ticket191() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#60a5fa]">Ticket #191: Vite Live Preview</h1>
          <span className="px-3 py-1 rounded-xl bg-gray-500/20 text-gray-400 text-sm">Todo</span>
        </div>
        <p className="text-gray-400 mt-2">Live preview system using Vite</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Summary</h2>
        <p className="text-gray-300">
          Implement a live preview system for documents using Vite&apos;s hot module replacement.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Requirements</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>Real-time document preview updates</li>
          <li>MDX component hot reload</li>
          <li>Minimal latency between edit and preview</li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Implementation Notes</h2>
        <p className="text-gray-400">
          Research needed on integrating Vite with the current Next.js setup.
        </p>
      </section>
    </div>
  );
}
