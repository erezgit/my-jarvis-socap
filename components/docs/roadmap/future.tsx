"use client";

export default function RoadmapFuture() {
  return (
    <div className="space-y-8">
      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Future Vision</h2>
        <p className="text-gray-300 mb-4">
          A self-improving AI assistant that can modify its own interface, create new tools, and collaborate across teams.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Features</h2>
        <ul className="space-y-2">
          <li className="flex items-center gap-2 text-gray-300">
            <span className="w-4 h-4 border border-gray-500 rounded"></span>
            My Jarvis App inside My Jarvis
          </li>
          <li className="flex items-center gap-2 text-gray-300">
            <span className="w-4 h-4 border border-gray-500 rounded"></span>
            Multi-agent orchestration
          </li>
          <li className="flex items-center gap-2 text-gray-300">
            <span className="w-4 h-4 border border-gray-500 rounded"></span>
            Custom tool creation
          </li>
          <li className="flex items-center gap-2 text-gray-300">
            <span className="w-4 h-4 border border-gray-500 rounded"></span>
            Team collaboration features
          </li>
          <li className="flex items-center gap-2 text-gray-300">
            <span className="w-4 h-4 border border-gray-500 rounded"></span>
            Plugin ecosystem
          </li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Ideas to Explore</h2>

        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium text-[#a78bfa] mb-2">Recursive Self-Improvement</h3>
            <p className="text-gray-300">
              My Jarvis App running inside My Jarvis - the agent can modify its own dashboard and create new pages.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-[#a78bfa] mb-2">Multi-Agent System</h3>
            <p className="text-gray-300">
              Multiple specialized agents working together. Orchestrator dispatches to specialists.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-[#a78bfa] mb-2">Tool Marketplace</h3>
            <p className="text-gray-300">
              Users can create, share, and install custom tools and workflows.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
