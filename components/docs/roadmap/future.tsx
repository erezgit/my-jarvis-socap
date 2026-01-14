"use client";

import { useState } from "react";
import {
  Sparkles,
  Eye,
  Bot,
  Users,
  Puzzle,
  Store,
  ChevronDown,
  ChevronUp,
  Square,
  Layers,
  Network,
  Wrench,
  Rocket,
  Zap,
  RefreshCw,
  Share2,
} from "lucide-react";

interface IdeaCard {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
  subtitle: string;
  description: string;
  details: string[];
}

const features = [
  { id: "jarvis-in-jarvis", label: "My Jarvis App inside My Jarvis", completed: false },
  { id: "multi-agent", label: "Multi-agent orchestration", completed: false },
  { id: "custom-tools", label: "Custom tool creation", completed: false },
  { id: "team-collab", label: "Team collaboration features", completed: false },
  { id: "plugin-ecosystem", label: "Plugin ecosystem", completed: false },
];

const ideasToExplore: IdeaCard[] = [
  {
    id: "recursive",
    title: "Recursive Self-Improvement",
    icon: RefreshCw,
    color: "#a78bfa",
    subtitle: "My Jarvis App running inside My Jarvis",
    description: "The agent can modify its own dashboard, creating a recursive loop of self-improvement and customization.",
    details: [
      "Agent analyzes its own interface and workflows",
      "Identifies inefficiencies and proposes improvements",
      "Implements UI changes through code modifications",
      "Learns from user interactions to optimize experience",
      "Creates personalized agent configurations",
    ],
  },
  {
    id: "multi-agent",
    title: "Multi-Agent System",
    icon: Network,
    color: "#58a6ff",
    subtitle: "Multiple specialized agents working together",
    description: "An orchestrator dispatches tasks to specialized agents, each with domain expertise, for complex multi-step workflows.",
    details: [
      "Orchestrator agent coordinates task distribution",
      "Specialized agents for coding, research, writing, analysis",
      "Agents communicate and share context seamlessly",
      "Parallel processing of independent subtasks",
      "Result aggregation and conflict resolution",
    ],
  },
  {
    id: "marketplace",
    title: "Tool Marketplace",
    icon: Store,
    color: "#3fb950",
    subtitle: "Users can create, share, and install custom tools",
    description: "A community-driven ecosystem where users build, share, and monetize custom tools and workflows.",
    details: [
      "Visual tool builder for non-developers",
      "One-click tool installation from marketplace",
      "Tool versioning and dependency management",
      "Community ratings and verified publishers",
      "Revenue sharing for tool creators",
    ],
  },
];

export default function Future() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const toggleCard = (id: string) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#a78bfa]/20 text-[#a78bfa]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Future Vision</h1>
              <p className="text-sm text-[#6e7681]">A self-improving AI assistant</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full flex items-center gap-2">
            <Rocket className="w-3 h-3" />
            Roadmap
          </div>
        </div>

        {/* Vision Statement */}
        <section className="bg-gradient-to-r from-[#a78bfa]/10 to-[#58a6ff]/10 border border-[#a78bfa]/30 rounded-xl p-8">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 rounded-full bg-[#a78bfa]/20">
              <Eye className="w-8 h-8 text-[#a78bfa]" />
            </div>
          </div>
          <h2 className="text-xl font-bold text-[#e6edf3] text-center mb-4">The Vision</h2>
          <p className="text-lg text-[#8b949e] text-center max-w-3xl mx-auto leading-relaxed">
            An AI assistant that can <span className="text-[#a78bfa] font-semibold">modify its own interface</span>,{" "}
            <span className="text-[#58a6ff] font-semibold">create new tools</span>, and{" "}
            <span className="text-[#3fb950] font-semibold">collaborate across teams</span> - evolving alongside your needs.
          </p>
        </section>

        {/* Features Checklist */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-[#58a6ff]/20">
              <Layers className="w-5 h-5 text-[#58a6ff]" />
            </div>
            <h2 className="text-lg font-semibold text-[#e6edf3]">Planned Features</h2>
            <span className="text-xs text-[#6e7681] bg-[#252525] px-2 py-1 rounded-full">
              {features.filter(f => f.completed).length} / {features.length} completed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {features.map((feature) => {
              const colors = {
                "jarvis-in-jarvis": "#a78bfa",
                "multi-agent": "#58a6ff",
                "custom-tools": "#3fb950",
                "team-collab": "#f0883e",
                "plugin-ecosystem": "#f85149",
              };
              const icons = {
                "jarvis-in-jarvis": Bot,
                "multi-agent": Users,
                "custom-tools": Wrench,
                "team-collab": Share2,
                "plugin-ecosystem": Puzzle,
              };
              const color = colors[feature.id as keyof typeof colors] || "#58a6ff";
              const Icon = icons[feature.id as keyof typeof icons] || Zap;

              return (
                <div
                  key={feature.id}
                  className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4 border-l-4 transition-all hover:bg-[#252525]"
                  style={{ borderLeftColor: color }}
                >
                  <div
                    className="w-6 h-6 rounded border-2 flex items-center justify-center flex-shrink-0"
                    style={{ borderColor: feature.completed ? color : "#6e7681" }}
                  >
                    {feature.completed ? (
                      <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
                    ) : (
                      <Square className="w-3 h-3 text-[#6e7681] opacity-0" />
                    )}
                  </div>
                  <div className="flex items-center gap-3 flex-1">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${color}20` }}
                    >
                      <Icon className="w-4 h-4" style={{ color }} />
                    </div>
                    <span className="text-sm text-[#8b949e]">{feature.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Ideas to Explore */}
        <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-[#a78bfa]/20">
              <Sparkles className="w-5 h-5 text-[#a78bfa]" />
            </div>
            <h2 className="text-lg font-semibold text-[#e6edf3]">Ideas to Explore</h2>
            <span className="text-xs text-[#6e7681] bg-[#252525] px-2 py-1 rounded-full">
              Click to expand
            </span>
          </div>

          <div className="space-y-4">
            {ideasToExplore.map((idea) => {
              const Icon = idea.icon;
              const isExpanded = expandedCard === idea.id;

              return (
                <div
                  key={idea.id}
                  className="bg-[#1e1e1e] rounded-xl overflow-hidden border transition-all cursor-pointer hover:border-opacity-60"
                  style={{ borderColor: `${idea.color}40` }}
                  onClick={() => toggleCard(idea.id)}
                >
                  {/* Card Header */}
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: `${idea.color}20` }}
                        >
                          <Icon className="w-6 h-6" style={{ color: idea.color }} />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold" style={{ color: idea.color }}>
                            {idea.title}
                          </h3>
                          <p className="text-sm text-[#6e7681]">{idea.subtitle}</p>
                        </div>
                      </div>
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                        style={{ backgroundColor: isExpanded ? `${idea.color}20` : "#252525" }}
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5" style={{ color: idea.color }} />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-[#6e7681]" />
                        )}
                      </div>
                    </div>

                    {/* Always visible description */}
                    <p className="text-sm text-[#8b949e] mt-4 leading-relaxed">
                      {idea.description}
                    </p>
                  </div>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="px-5 pb-5">
                      <div
                        className="rounded-lg p-4"
                        style={{ backgroundColor: `${idea.color}10` }}
                      >
                        <h4 className="text-sm font-medium text-[#e6edf3] mb-3 flex items-center gap-2">
                          <Zap className="w-4 h-4" style={{ color: idea.color }} />
                          Key Capabilities
                        </h4>
                        <div className="space-y-2">
                          {idea.details.map((detail, index) => (
                            <div
                              key={index}
                              className="flex items-start gap-3 text-sm text-[#8b949e]"
                            >
                              <div
                                className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                                style={{ backgroundColor: idea.color }}
                              />
                              {detail}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Footer CTA */}
        <section className="bg-gradient-to-r from-[#a78bfa]/5 to-[#3fb950]/5 border border-[#333] rounded-xl p-6 text-center">
          <div className="flex items-center justify-center gap-2 text-[#6e7681] mb-2">
            <Sparkles className="w-4 h-4 text-[#a78bfa]" />
            <span className="text-sm">The future is being built</span>
            <Sparkles className="w-4 h-4 text-[#3fb950]" />
          </div>
          <p className="text-xs text-[#6e7681]">
            These features represent our long-term vision for My Jarvis App
          </p>
        </section>
      </div>
    </div>
  );
}
