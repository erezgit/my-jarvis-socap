"use client";

import {
  CheckCircle2,
  Rocket,
  MessageSquare,
  Bot,
  FileText,
  FolderTree,
  Mic,
  Upload,
  MousePointer2,
  Plug,
  Volume2,
  AlertTriangle,
  Search,
  HelpCircle,
  Lightbulb,
  Target,
  Users,
  Eye
} from "lucide-react";

// Completed features data
const completedFeatures = [
  {
    id: "nextjs-deploy",
    title: "My Jarvis App deployed (Next.js)",
    icon: Rocket,
    color: "#3fb950"
  },
  {
    id: "chat-interface",
    title: "Claude Code chat interface",
    icon: MessageSquare,
    color: "#3fb950"
  },
  {
    id: "agent-sdk",
    title: "Claude Agent SDK integration",
    icon: Bot,
    color: "#3fb950"
  },
  {
    id: "file-preview",
    title: "File preview panel",
    icon: FileText,
    color: "#3fb950"
  },
  {
    id: "file-tree",
    title: "File tree navigation",
    icon: FolderTree,
    color: "#3fb950"
  },
  {
    id: "text-chat",
    title: "Talk to the agent (text chat)",
    icon: Mic,
    color: "#3fb950"
  },
  {
    id: "file-upload",
    title: "File upload functionality",
    icon: Upload,
    color: "#3fb950"
  },
  {
    id: "tts",
    title: "Voice responses (TTS)",
    icon: Volume2,
    color: "#3fb950"
  },
  {
    id: "double-click",
    title: "Double-click to add file to chat",
    icon: MousePointer2,
    color: "#3fb950"
  },
  {
    id: "composio-mcp",
    title: "Composio MCP for external apps",
    icon: Plug,
    color: "#3fb950"
  }
];

// Problems to solve
const problemsToSolve = [
  {
    id: "discovery",
    number: 1,
    title: "Discovery Problem",
    description: "New users don't understand what My Jarvis can do",
    icon: Search,
    color: "#f0883e",
    symptoms: [
      "Users ask 'What can you do?'",
      "Unclear capability boundaries",
      "No guided onboarding experience",
      "Feature discovery is accidental"
    ],
    impact: "High friction for new users, poor first impressions, reduced adoption"
  },
  {
    id: "interaction",
    number: 2,
    title: "Interaction Problem",
    description: "Users don't understand how to speak to Jarvis",
    icon: HelpCircle,
    color: "#a78bfa",
    symptoms: [
      "Users unsure how to phrase requests",
      "Underutilization of capabilities",
      "Frustration from failed interactions",
      "No prompt guidance or suggestions"
    ],
    impact: "Poor user experience, low engagement, high support burden"
  }
];

export default function Current() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#3fb950]/20 text-[#3fb950]">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Current State</h1>
              <p className="text-sm text-[#6e7681]">What we have built so far</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-[#3fb950] bg-[#3fb950]/10 px-3 py-1.5 rounded-full border border-[#3fb950]/30">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>10 Features Complete</span>
            </div>
          </div>
        </div>

        {/* Status Banner */}
        <div className="bg-gradient-to-r from-[#3fb950]/10 to-[#58a6ff]/10 border border-[#3fb950]/30 rounded-xl p-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Eye className="w-8 h-8 text-[#3fb950]" />
          </div>
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Foundation Complete</h2>
          <p className="text-sm text-[#8b949e] max-w-2xl mx-auto">
            My Jarvis App has a solid foundation with core chat functionality, file management,
            and AI integration. Now we need to focus on discoverability and user guidance.
          </p>
        </div>

        {/* Completed Features Section */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]/30">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-[#3fb950]/20">
              <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#3fb950]">Completed Features</h2>
              <p className="text-xs text-[#6e7681]">All features shipped and working</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {completedFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.id}
                  className="bg-[#1e1e1e] rounded-lg p-4 flex items-center gap-4 border border-[#3fb950]/20 hover:border-[#3fb950]/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#3fb950]/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#3fb950]" />
                  </div>
                  <div className="flex-1 flex items-center justify-between">
                    <span className="text-sm text-[#e6edf3]">{feature.title}</span>
                    <CheckCircle2 className="w-5 h-5 text-[#3fb950] flex-shrink-0" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Feature Categories Summary */}
          <div className="mt-6 pt-6 border-t border-[#333]">
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-[#252525] rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#3fb950] mb-1">1</div>
                <p className="text-xs text-[#6e7681]">Deployment</p>
              </div>
              <div className="bg-[#252525] rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#3fb950] mb-1">3</div>
                <p className="text-xs text-[#6e7681]">AI Features</p>
              </div>
              <div className="bg-[#252525] rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#3fb950] mb-1">4</div>
                <p className="text-xs text-[#6e7681]">File Management</p>
              </div>
              <div className="bg-[#252525] rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#3fb950] mb-1">2</div>
                <p className="text-xs text-[#6e7681]">Integrations</p>
              </div>
            </div>
          </div>
        </section>

        {/* Problems to Solve Section */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#f0883e]/30">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-[#f0883e]/20">
              <AlertTriangle className="w-5 h-5 text-[#f0883e]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#f0883e]">Problems to Solve</h2>
              <p className="text-xs text-[#6e7681]">Key challenges blocking user success</p>
            </div>
          </div>

          <div className="space-y-4">
            {problemsToSolve.map((problem) => {
              const Icon = problem.icon;
              return (
                <div
                  key={problem.id}
                  className="bg-[#1e1e1e] rounded-xl overflow-hidden"
                  style={{ borderLeft: `4px solid ${problem.color}` }}
                >
                  <div className="p-5">
                    {/* Problem Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${problem.color}20` }}
                      >
                        <span className="text-xl font-bold" style={{ color: problem.color }}>
                          {problem.number}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className="w-5 h-5" style={{ color: problem.color }} />
                          <h3 className="text-base font-semibold text-[#e6edf3]">{problem.title}</h3>
                        </div>
                        <p className="text-sm text-[#8b949e]">{problem.description}</p>
                      </div>
                    </div>

                    {/* Problem Details */}
                    <div className="grid grid-cols-2 gap-4">
                      {/* Symptoms */}
                      <div className="bg-[#252525] rounded-lg p-4">
                        <h4 className="text-xs font-medium text-[#6e7681] mb-3 flex items-center gap-2">
                          <Eye className="w-3.5 h-3.5" />
                          Symptoms
                        </h4>
                        <div className="space-y-2">
                          {problem.symptoms.map((symptom, i) => (
                            <div key={i} className="flex items-start gap-2 text-sm text-[#8b949e]">
                              <span style={{ color: problem.color }}>-</span>
                              {symptom}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Impact */}
                      <div className="bg-[#252525] rounded-lg p-4">
                        <h4 className="text-xs font-medium text-[#6e7681] mb-3 flex items-center gap-2">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Impact
                        </h4>
                        <p className="text-sm text-[#8b949e]">{problem.impact}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Key Insight */}
        <section className="bg-gradient-to-r from-[#a78bfa]/10 to-[#58a6ff]/10 border border-[#a78bfa]/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="w-6 h-6 text-[#a78bfa]" />
            <h2 className="text-lg font-semibold text-[#a78bfa]">Key Insight</h2>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-5">
            <p className="text-sm text-[#8b949e] mb-4">
              We have built a <span className="text-[#3fb950] font-medium">powerful AI assistant</span> with
              robust capabilities, but users struggle to discover and leverage these features effectively.
              The next phase of development should focus on:
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 bg-[#252525] rounded-lg p-4">
                <div className="w-8 h-8 rounded-full bg-[#f0883e]/20 flex items-center justify-center">
                  <Search className="w-4 h-4 text-[#f0883e]" />
                </div>
                <div>
                  <div className="text-sm font-medium text-[#f0883e]">Discoverability</div>
                  <div className="text-xs text-[#6e7681]">Show users what Jarvis can do</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-[#252525] rounded-lg p-4">
                <div className="w-8 h-8 rounded-full bg-[#a78bfa]/20 flex items-center justify-center">
                  <Users className="w-4 h-4 text-[#a78bfa]" />
                </div>
                <div>
                  <div className="text-sm font-medium text-[#a78bfa]">Guidance</div>
                  <div className="text-xs text-[#6e7681]">Help users interact effectively</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Progress Summary */}
        <section className="bg-[#1e1e1e] rounded-xl p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">Progress Summary</h2>
          <div className="flex items-center justify-center gap-8">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-[#3fb950]/20 flex items-center justify-center mb-2 mx-auto border-4 border-[#3fb950]">
                <span className="text-2xl font-bold text-[#3fb950]">10</span>
              </div>
              <p className="text-sm text-[#3fb950] font-medium">Features Built</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-[#f0883e]/20 flex items-center justify-center mb-2 mx-auto border-4 border-[#f0883e]">
                <span className="text-2xl font-bold text-[#f0883e]">2</span>
              </div>
              <p className="text-sm text-[#f0883e] font-medium">Problems to Solve</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-[#58a6ff]/20 flex items-center justify-center mb-2 mx-auto border-4 border-[#58a6ff]">
                <span className="text-2xl font-bold text-[#58a6ff]">v1</span>
              </div>
              <p className="text-sm text-[#58a6ff] font-medium">Foundation Ready</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
