"use client";

export default function ProductRoadmap() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[#60a5fa] mb-2">Product Roadmap</h1>
        <p className="text-gray-400">Requirements and development phases</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Vision</h2>
        <p className="text-gray-300">
          Transform My Jarvis into the primary interface for human-AI collaboration in knowledge work.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Product Phases</h2>

        <div className="space-y-4">
          <div className="border-l-4 border-[#3fb950] pl-4">
            <h3 className="text-lg font-medium text-[#3fb950]">Phase 1: Foundation (Current)</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>Core chat interface</li>
              <li>File management</li>
              <li>Voice integration</li>
              <li>Document preview</li>
            </ul>
          </div>

          <div className="border-l-4 border-[#58a6ff] pl-4">
            <h3 className="text-lg font-medium text-[#58a6ff]">Phase 2: Methodology (Next)</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>Structured workflows</li>
              <li>Ticket-driven tasks</li>
              <li>Progress tracking</li>
              <li>Domain templates</li>
            </ul>
          </div>

          <div className="border-l-4 border-[#f0883e] pl-4">
            <h3 className="text-lg font-medium text-[#f0883e]">Phase 3: CRM (Future)</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>Client management</li>
              <li>Project tracking</li>
              <li>Relationship mapping</li>
              <li>Pipeline visualization</li>
            </ul>
          </div>

          <div className="border-l-4 border-[#a78bfa] pl-4">
            <h3 className="text-lg font-medium text-[#a78bfa]">Phase 4: Scale (Long-term)</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>Multi-agent orchestration</li>
              <li>Team collaboration</li>
              <li>Plugin ecosystem</li>
              <li>Enterprise features</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Success Metrics</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#3fb950] font-medium mb-2">User Activation</h3>
            <p className="text-gray-400 text-sm">68% users create first ticket</p>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#58a6ff] font-medium mb-2">Engagement</h3>
            <p className="text-gray-400 text-sm">60% active in last 7 days</p>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#f0883e] font-medium mb-2">Power Users</h3>
            <p className="text-gray-400 text-sm">28% become daily users</p>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#a78bfa] font-medium mb-2">Output</h3>
            <p className="text-gray-400 text-sm">120+ tickets created</p>
          </div>
        </div>
      </section>
    </div>
  );
}
