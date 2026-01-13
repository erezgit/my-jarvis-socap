"use client";

// ============================================================================
// USE CASE DIAGRAMS - Visual representation of problems we solve
// Based on real user data from analytics
// ============================================================================

const useCases = [
  {
    id: "research",
    title: "Deep Research & Synthesis",
    color: "#a78bfa", // violet
    problem: "Information is scattered across dozens of sources. Manual synthesis takes hours.",
    solution: "Jarvis researches, synthesizes, and produces structured output documents.",
    users: ["iddo", "liron"],
    metrics: "22+ tickets, 7 docs per research topic",
    flow: [
      { step: "Input", label: "Topic / Question", icon: "?" },
      { step: "Process", label: "Web Search + Analysis", icon: "⚡" },
      { step: "Process", label: "Multi-Source Synthesis", icon: "◈" },
      { step: "Output", label: "Structured Document", icon: "📄" },
    ],
    examples: [
      "Crypto market analysis",
      "Geopolitical research (Venezuela, Israel-US)",
      "Relocation research (Portugal, Greece)",
      "Book content → social media pipeline",
    ],
  },
  {
    id: "business-ops",
    title: "Business Operations Hub",
    color: "#f43f5e", // rose
    problem: "Running a business requires juggling dozens of documents, templates, and processes.",
    solution: "Jarvis becomes the central brain for all business operations and documentation.",
    users: ["daniel-stern"],
    metrics: "79 docs, 15MB workspace, 12+ tickets",
    flow: [
      { step: "Input", label: "Business Need", icon: "💼" },
      { step: "Process", label: "Template Selection", icon: "📋" },
      { step: "Process", label: "Content Generation", icon: "✍️" },
      { step: "Output", label: "Ready-to-Use Doc", icon: "✓" },
    ],
    examples: [
      "Brand bible",
      "Pricing strategy",
      "Customer service templates",
      "Lens documentation",
      "Sales pipeline tracking",
      "Supplier management",
    ],
  },
  {
    id: "content",
    title: "Content Creation Pipeline",
    color: "#ec4899", // pink
    problem: "Creating consistent, on-brand content across platforms is time-consuming.",
    solution: "Jarvis analyzes source material, maintains voice consistency, generates multi-format content.",
    users: ["liron"],
    metrics: "3 books chunked, 156 docs, works for Dan Ariely",
    flow: [
      { step: "Input", label: "Source Material", icon: "📚" },
      { step: "Process", label: "Voice Analysis", icon: "🎯" },
      { step: "Process", label: "Format Adaptation", icon: "🔄" },
      { step: "Output", label: "Platform Content", icon: "📱" },
    ],
    examples: [
      "Book → Instagram carousels",
      "Podcast → Social clips",
      "Voice analysis guides",
      "AI image prompts",
      "Multi-client workspaces",
    ],
  },
  {
    id: "technical",
    title: "Technical Documentation",
    color: "#10b981", // emerald
    problem: "Industrial/technical knowledge is complex and poorly documented.",
    solution: "Jarvis learns domain specifics and creates comprehensive technical docs.",
    users: ["elad"],
    metrics: "20 docs, 20MB workspace, actual .plc code files",
    flow: [
      { step: "Input", label: "Technical System", icon: "⚙️" },
      { step: "Process", label: "Domain Learning", icon: "🧠" },
      { step: "Process", label: "Documentation", icon: "📝" },
      { step: "Output", label: "Technical Docs + Code", icon: "💻" },
    ],
    examples: [
      "PLC programming (Hermes-103)",
      "Dairy separator systems",
      "Analog calibration mapping",
      "Frequency converter docs",
      "Simulation test plans",
    ],
  },
  {
    id: "learning",
    title: "Knowledge Extraction & Learning",
    color: "#f59e0b", // amber
    problem: "Learning from experts requires watching hours of content and taking notes.",
    solution: "Jarvis extracts key insights from transcripts and creates personalized methodology.",
    users: ["omer"],
    metrics: "4 tickets, video → methodology pipeline",
    flow: [
      { step: "Input", label: "Video / Transcript", icon: "🎥" },
      { step: "Process", label: "Key Insight Extraction", icon: "💡" },
      { step: "Process", label: "Personal Application", icon: "🎯" },
      { step: "Output", label: "Custom Methodology", icon: "📖" },
    ],
    examples: [
      "Jeremy Miner sales transcripts",
      "Sales tonality from YouTube",
      "Learning sessions",
      "Applied to glassworks sales",
    ],
  },
  {
    id: "organizational",
    title: "Organizational Planning",
    color: "#06b6d4", // cyan
    problem: "HR and org planning requires structured thinking and consistent documentation.",
    solution: "Jarvis creates structured plans and actionable organizational documents.",
    users: ["tamar"],
    metrics: "5 tickets, clean workspace, high-value outputs",
    flow: [
      { step: "Input", label: "Org Challenge", icon: "🏢" },
      { step: "Process", label: "Analysis & Structure", icon: "📊" },
      { step: "Process", label: "Document Creation", icon: "📄" },
      { step: "Output", label: "Actionable Plan", icon: "✅" },
    ],
    examples: [
      "Instructors analysis",
      "Annual work plans",
      "Job descriptions",
      "Department manager programs",
      "Weekly meeting systems",
    ],
  },
];

// ============================================================================
// COMPONENTS
// ============================================================================

function FlowDiagram({ flow, color }: { flow: typeof useCases[0]["flow"]; color: string }) {
  return (
    <div className="flex items-center justify-between gap-2 py-4">
      {flow.map((item, i) => (
        <div key={i} className="flex items-center gap-2 flex-1">
          <div
            className="flex flex-col items-center flex-1"
            style={{ minWidth: 80 }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-2"
              style={{ backgroundColor: `${color}20` }}
            >
              {item.icon}
            </div>
            <span className="text-[10px] uppercase tracking-wider text-[#6e7681]">{item.step}</span>
            <span className="text-xs text-[#e6edf3] text-center mt-1">{item.label}</span>
          </div>
          {i < flow.length - 1 && (
            <div className="text-[#333] text-lg">→</div>
          )}
        </div>
      ))}
    </div>
  );
}

function UseCaseCard({ useCase }: { useCase: typeof useCases[0] }) {
  return (
    <div className="bg-[#1a1a1a] rounded-xl overflow-hidden">
      {/* Header */}
      <div
        className="p-4 border-l-4"
        style={{ borderColor: useCase.color, backgroundColor: `${useCase.color}10` }}
      >
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold" style={{ color: useCase.color }}>
              {useCase.title}
            </h3>
            <p className="text-xs text-[#6e7681] mt-1">{useCase.metrics}</p>
          </div>
          <div className="flex gap-1">
            {useCase.users.map((user) => (
              <span
                key={user}
                className="px-2 py-1 rounded text-xs bg-[#252525] text-[#8b949e]"
              >
                {user}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Problem → Solution */}
      <div className="p-4 border-b border-[#252525]">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[#f85149] mb-2">Problem</div>
            <p className="text-sm text-[#8b949e]">{useCase.problem}</p>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[#3fb950] mb-2">Solution</div>
            <p className="text-sm text-[#8b949e]">{useCase.solution}</p>
          </div>
        </div>
      </div>

      {/* Flow Diagram */}
      <div className="px-4 border-b border-[#252525]">
        <FlowDiagram flow={useCase.flow} color={useCase.color} />
      </div>

      {/* Examples */}
      <div className="p-4">
        <div className="text-[10px] uppercase tracking-wider text-[#6e7681] mb-2">Real Examples</div>
        <div className="flex flex-wrap gap-2">
          {useCase.examples.map((example) => (
            <span
              key={example}
              className="px-2 py-1 rounded text-xs bg-[#252525] text-[#8b949e]"
            >
              {example}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN PAGE
// ============================================================================

export default function UseCaseDiagramsPage() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-6xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#e6edf3] mb-2">Use Case Diagrams</h1>
          <p className="text-[#6e7681]">
            Visual breakdown of real problems we&apos;re solving, based on actual user data
          </p>
        </div>

        {/* The Core Problem */}
        <div className="bg-[#0d0d0d] border border-[#333] rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-[#f85149] mb-4">The Core Problem We Solve</h2>
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">🧠</div>
              <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Knowledge Work is Hard</h3>
              <p className="text-xs text-[#6e7681]">
                Research, synthesis, documentation, content creation - all require sustained mental effort
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">⏰</div>
              <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Time is Scarce</h3>
              <p className="text-xs text-[#6e7681]">
                Professionals have expertise but lack time to create, document, and organize
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🔄</div>
              <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Repetition is Wasteful</h3>
              <p className="text-xs text-[#6e7681]">
                Same patterns repeated: research → synthesize → document → apply
              </p>
            </div>
          </div>
        </div>

        {/* The Solution Model */}
        <div className="bg-[#0d0d0d] border border-[#3fb950] rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-[#3fb950] mb-4">Our Solution Model</h2>
          <div className="flex items-center justify-center gap-4 py-6">
            <div className="text-center px-6">
              <div className="w-16 h-16 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-2xl mb-2 mx-auto">
                👤
              </div>
              <span className="text-sm text-[#e6edf3]">User Intent</span>
            </div>
            <div className="text-2xl text-[#333]">→</div>
            <div className="text-center px-6">
              <div className="w-16 h-16 rounded-full bg-[#a78bfa]/20 flex items-center justify-center text-2xl mb-2 mx-auto">
                🤖
              </div>
              <span className="text-sm text-[#e6edf3]">Jarvis Brain</span>
              <p className="text-[10px] text-[#6e7681] mt-1">CLAUDE.md + Skills</p>
            </div>
            <div className="text-2xl text-[#333]">→</div>
            <div className="text-center px-6">
              <div className="w-16 h-16 rounded-full bg-[#3fb950]/20 flex items-center justify-center text-2xl mb-2 mx-auto">
                ⚡
              </div>
              <span className="text-sm text-[#e6edf3]">Execution</span>
              <p className="text-[10px] text-[#6e7681] mt-1">Files + Web + APIs</p>
            </div>
            <div className="text-2xl text-[#333]">→</div>
            <div className="text-center px-6">
              <div className="w-16 h-16 rounded-full bg-[#f59e0b]/20 flex items-center justify-center text-2xl mb-2 mx-auto">
                📄
              </div>
              <span className="text-sm text-[#e6edf3]">Output</span>
              <p className="text-[10px] text-[#6e7681] mt-1">Docs, Plans, Content</p>
            </div>
          </div>
        </div>

        {/* Use Cases Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-[#e6edf3] mb-4">Real Use Cases from Real Users</h2>
          <div className="grid grid-cols-2 gap-6">
            {useCases.map((useCase) => (
              <UseCaseCard key={useCase.id} useCase={useCase} />
            ))}
          </div>
        </div>

        {/* Pattern Summary */}
        <div className="bg-[#0d0d0d] border border-[#58a6ff] rounded-xl p-6">
          <h2 className="text-xl font-semibold text-[#58a6ff] mb-4">The Pattern</h2>
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">📥</div>
              <h3 className="text-sm font-medium text-[#e6edf3]">Input</h3>
              <p className="text-xs text-[#6e7681] mt-1">
                User provides context: topic, question, source material, business need
              </p>
            </div>
            <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">🔍</div>
              <h3 className="text-sm font-medium text-[#e6edf3]">Research</h3>
              <p className="text-xs text-[#6e7681] mt-1">
                Jarvis gathers information: web, docs, knowledge base, user files
              </p>
            </div>
            <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">🧩</div>
              <h3 className="text-sm font-medium text-[#e6edf3]">Synthesize</h3>
              <p className="text-xs text-[#6e7681] mt-1">
                Combine, analyze, structure into coherent output
              </p>
            </div>
            <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">📤</div>
              <h3 className="text-sm font-medium text-[#e6edf3]">Output</h3>
              <p className="text-xs text-[#6e7681] mt-1">
                Deliver: documents, plans, content, code, templates
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-[#6e7681]">
          Based on real user data · 120+ tickets · 7 distinct use cases identified
        </div>
      </div>
    </div>
  );
}
