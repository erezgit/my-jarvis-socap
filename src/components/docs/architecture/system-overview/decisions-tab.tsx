"use client";

const architecturalDecisions = [
  {
    title: "Persistent Volumes as Primary Storage",
    rationale: "Eliminates synchronization complexity while ensuring data persistence",
    tradeoffs: "Slight startup latency vs. simplified architecture and cost reduction",
    color: "#58a6ff",
  },
  {
    title: "Auto-Scaling Container Model",
    rationale: "Optimizes infrastructure costs while maintaining responsive UX",
    tradeoffs: "2-second resume delay vs. 90% cost reduction in compute resources",
    color: "#3fb950",
  },
  {
    title: "Proxy-Based Communication",
    rationale: "Leverages Vercel's global edge network while maintaining user isolation",
    tradeoffs: "Additional network hop vs. simplified auth and global performance",
    color: "#a78bfa",
  },
  {
    title: "Volume-First Data Architecture",
    rationale: "Eliminates sync complexity, reduces costs, improves reliability",
    tradeoffs: "Cannot query file metadata vs. simplified consistency model",
    color: "#f0883e",
  },
];

export default function DecisionsTab() {
  return (
    <div className="space-y-6">
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Architectural Decisions</h2>
        <p className="text-sm text-[#6e7681] mb-6">
          Key decisions that shape the My Jarvis architecture and their trade-offs.
        </p>

        <div className="space-y-4">
          {architecturalDecisions.map((decision) => (
            <div
              key={decision.title}
              className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
              style={{ borderColor: decision.color }}
            >
              <h3 className="text-sm font-medium text-[#e6edf3] mb-3">{decision.title}</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-[#6e7681] mb-1">Rationale:</div>
                  <div className="text-xs text-[#8b949e]">{decision.rationale}</div>
                </div>
                <div>
                  <div className="text-xs text-[#6e7681] mb-1">Trade-offs:</div>
                  <div className="text-xs text-[#8b949e]">{decision.tradeoffs}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
