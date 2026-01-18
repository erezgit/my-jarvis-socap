import {
  Target,
  Swords,
  TrendingUp,
  DollarSign,
  ArrowRight,
  CheckCircle2,
  XCircle,
  CircleDot,
} from "lucide-react";

// Competitive landscape
const competitors = [
  {
    name: "Devin (Cognition)",
    type: "AI Software Engineer",
    pricing: "$500/month",
    strengths: ["Autonomous coding", "Full dev environment", "$4B valuation"],
    weaknesses: ["Expensive", "Enterprise-focused", "Waitlist"],
    color: "#ef4444",
  },
  {
    name: "Cursor",
    type: "AI Code Editor",
    pricing: "$20/month",
    strengths: ["Fast", "Great UX", "Code completion"],
    weaknesses: ["Local only", "Single file focus", "No orchestration"],
    color: "#3b82f6",
  },
  {
    name: "GitHub Copilot",
    type: "AI Code Assistant",
    pricing: "$10-19/month",
    strengths: ["Massive adoption", "GitHub integration", "Enterprise ready"],
    weaknesses: ["Autocomplete focused", "No agent mode", "Microsoft controlled"],
    color: "#6366f1",
  },
  {
    name: "Vibe Kanban",
    type: "Agent Orchestration",
    pricing: "Open source",
    strengths: ["Our foundation", "Agent dispatch", "Multi-repo"],
    weaknesses: ["Developer-only", "Local install", "No cloud hosting"],
    color: "#f97316",
  },
];

// Positioning options to explore
const positioningOptions = [
  {
    angle: "Cloud-First Agent Platform",
    description: "Unlike local tools, access your AI agents from anywhere",
    target: "Remote teams, knowledge workers",
    risk: "Infrastructure complexity",
    opportunity: "No one owns cloud AI agents yet",
  },
  {
    angle: "AI Agents for Non-Developers",
    description: "Bring the power of coding agents to knowledge workers",
    target: "Marketing, ops, analysts",
    risk: "UX must be simpler",
    opportunity: "Massive untapped market",
  },
  {
    angle: "Personal AI Workforce",
    description: "Your own team of AI workers that know your codebase",
    target: "Solo devs, small teams",
    risk: "Differentiation from Copilot",
    opportunity: "Emotional appeal, ownership",
  },
];

// Pricing models to consider
const pricingModels = [
  {
    model: "Seat-Based",
    price: "$10-20/user/month",
    pros: ["Predictable", "Industry standard"],
    cons: ["Limits sharing", "Per-user cost concern"],
  },
  {
    model: "Usage-Based",
    price: "Pay per agent run",
    pros: ["Fair for light users", "Scales with value"],
    cons: ["Unpredictable bills", "Complexity"],
  },
  {
    model: "Hybrid",
    price: "Base + usage",
    pros: ["Best of both", "Floor + upside"],
    cons: ["Harder to explain", "More complexity"],
  },
];

// Market trends supporting our thesis
const marketTrends = [
  {
    trend: "AI Agents Rising",
    stat: "79% of orgs using AI agents (Deloitte 2025)",
    implication: "Market validation - timing is right",
  },
  {
    trend: "Cloud Everything",
    stat: "Remote work accelerating cloud adoption",
    implication: "Local-only tools losing ground",
  },
  {
    trend: "Developer Tools Saturation",
    stat: "100+ AI coding tools launched in 2024-2025",
    implication: "Need differentiation beyond 'better autocomplete'",
  },
  {
    trend: "Non-Developer AI Users",
    stat: "ChatGPT has 100M+ weekly users, mostly non-devs",
    implication: "AI accessible to everyone - agents are next",
  },
];

export default function PositioningTab() {
  return (
    <div className="space-y-6">
      {/* Competitive Landscape */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Swords className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Competitive Landscape</h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {competitors.map((comp) => (
            <div
              key={comp.name}
              className="bg-[#252525] rounded-lg p-4 border-l-4"
              style={{ borderColor: comp.color }}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium" style={{ color: comp.color }}>
                  {comp.name}
                </h3>
                <span className="text-xs text-[#6e7681] bg-[#1a1a1a] px-2 py-1 rounded">
                  {comp.pricing}
                </span>
              </div>
              <p className="text-xs text-[#8b949e] mb-3">{comp.type}</p>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-3 h-3 text-[#3fb950] mt-0.5 flex-shrink-0" />
                  <span className="text-xs text-[#8b949e]">{comp.strengths.join(", ")}</span>
                </div>
                <div className="flex items-start gap-2">
                  <XCircle className="w-3 h-3 text-[#f85149] mt-0.5 flex-shrink-0" />
                  <span className="text-xs text-[#8b949e]">{comp.weaknesses.join(", ")}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Positioning Options */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Target className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Positioning Options</h2>
          <span className="text-xs px-2 py-0.5 rounded-full bg-[#f0883e]/20 text-[#f0883e]">
            pick one
          </span>
        </div>
        <div className="space-y-4">
          {positioningOptions.map((option, index) => (
            <div key={option.angle} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs px-2 py-1 rounded bg-[#a855f7]/20 text-[#a855f7]">
                  Option {index + 1}
                </span>
                <h3 className="text-sm font-medium text-[#e6edf3]">{option.angle}</h3>
              </div>
              <p className="text-sm text-[#8b949e] mb-3">{option.description}</p>
              <div className="grid grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-[#6e7681]">Target:</span>
                  <span className="text-[#a855f7] ml-2">{option.target}</span>
                </div>
                <div>
                  <span className="text-[#6e7681]">Risk:</span>
                  <span className="text-[#f85149] ml-2">{option.risk}</span>
                </div>
                <div>
                  <span className="text-[#6e7681]">Opportunity:</span>
                  <span className="text-[#3fb950] ml-2">{option.opportunity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Market Trends */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Market Trends</h2>
        </div>
        <div className="space-y-3">
          {marketTrends.map((trend) => (
            <div key={trend.trend} className="bg-[#252525] rounded-lg p-4 flex items-start gap-4">
              <div className="flex-1">
                <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{trend.trend}</h3>
                <p className="text-xs text-[#a855f7]">{trend.stat}</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#8b949e]">
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <span>{trend.implication}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Models */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <DollarSign className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Pricing Models</h2>
          <span className="text-xs px-2 py-0.5 rounded-full bg-[#f85149]/20 text-[#f85149]">
            needs decision
          </span>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {pricingModels.map((model) => (
            <div
              key={model.model}
              className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a855f7]"
            >
              <h3 className="text-sm font-medium text-[#a855f7] mb-1">{model.model}</h3>
              <p className="text-lg font-bold text-[#e6edf3] mb-3">{model.price}</p>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-3 h-3 text-[#3fb950] mt-0.5 flex-shrink-0" />
                  <span className="text-xs text-[#8b949e]">{model.pros.join(", ")}</span>
                </div>
                <div className="flex items-start gap-2">
                  <XCircle className="w-3 h-3 text-[#f85149] mt-0.5 flex-shrink-0" />
                  <span className="text-xs text-[#8b949e]">{model.cons.join(", ")}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Potential Differentiators */}
      <section className="bg-[#a855f7]/10 border border-[#a855f7]/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#a855f7]">Potential Differentiators</h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { diff: "Cloud-native from day 1", why: "Others are retrofitting" },
            { diff: "Multi-tenant isolation", why: "Enterprise-ready architecture" },
            { diff: "Agent orchestration", why: "Not just autocomplete" },
            { diff: "Knowledge worker friendly", why: "Broader market than devs" },
          ].map((item) => (
            <div key={item.diff} className="flex items-start gap-2">
              <CircleDot className="w-4 h-4 text-[#a855f7] mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-sm text-[#e6edf3]">{item.diff}</span>
                <span className="text-xs text-[#6e7681] ml-2">- {item.why}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
