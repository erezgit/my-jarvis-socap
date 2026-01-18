import {
  Target,
  Sparkles,
  Users,
  Lightbulb,
  Heart,
  Zap,
  CheckCircle2,
  CircleDot,
} from "lucide-react";

// Brand elements - TO BE DEFINED
const brandElements = [
  {
    name: "Name",
    current: "My Jarvis",
    status: "draft",
    notes: "Working title - needs validation",
  },
  {
    name: "Tagline",
    current: "TBD",
    status: "undefined",
    notes: "What's our one-liner?",
  },
  {
    name: "Logo",
    current: "Blue J in rounded square",
    status: "draft",
    notes: "Current app icon - need proper design",
  },
  {
    name: "Colors",
    current: "Blue (#58a6ff), Dark grays",
    status: "draft",
    notes: "Current palette from VK fork",
  },
];

// Mission & Vision - TO BE DEFINED
const missionVision = {
  mission: {
    text: "To be defined...",
    status: "undefined",
    prompt: "What problem are we solving? For whom?",
  },
  vision: {
    text: "To be defined...",
    status: "undefined",
    prompt: "Where do we want to be in 3-5 years?",
  },
};

// Value propositions - brainstorm
const valueProps = [
  {
    title: "AI Agents for Everyone",
    description: "Not just developers - knowledge workers can orchestrate AI agents",
    icon: Users,
    status: "idea",
  },
  {
    title: "Cloud-Native Architecture",
    description: "No local setup required - access your agents from anywhere",
    icon: Sparkles,
    status: "idea",
  },
  {
    title: "Personal AI Workforce",
    description: "Your own team of AI agents working on your projects",
    icon: Zap,
    status: "idea",
  },
];

// Target audience segments - TO BE DEFINED
const audienceSegments = [
  {
    segment: "Solo Developers",
    description: "Individual devs who want AI assistance",
    size: "Large",
    priority: "?",
  },
  {
    segment: "Small Teams",
    description: "2-10 person startups needing productivity boost",
    size: "Medium",
    priority: "?",
  },
  {
    segment: "Knowledge Workers",
    description: "Non-developers who want to leverage AI agents",
    size: "Huge",
    priority: "?",
  },
  {
    segment: "Enterprise Teams",
    description: "Larger orgs with compliance needs",
    size: "Large",
    priority: "?",
  },
];

export default function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Brand Identity Section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Brand Identity</h2>
        </div>
        <div className="space-y-3">
          {brandElements.map((item) => (
            <div
              key={item.name}
              className="bg-[#252525] rounded-lg p-4 flex items-start gap-4"
            >
              <div className="flex-shrink-0 w-24">
                <span className="text-sm font-medium text-[#a855f7]">{item.name}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm text-[#e6edf3]">{item.current}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      item.status === "undefined"
                        ? "bg-[#f85149]/20 text-[#f85149]"
                        : item.status === "draft"
                        ? "bg-[#f0883e]/20 text-[#f0883e]"
                        : "bg-[#3fb950]/20 text-[#3fb950]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="text-xs text-[#6e7681]">{item.notes}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Target className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Mission & Vision</h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-l-2 border-[#a855f7]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-[#a855f7]">Mission</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#f85149]/20 text-[#f85149]">
                {missionVision.mission.status}
              </span>
            </div>
            <p className="text-sm text-[#8b949e] italic mb-2">{missionVision.mission.text}</p>
            <p className="text-xs text-[#6e7681]">{missionVision.mission.prompt}</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-l-2 border-[#c084fc]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-[#c084fc]">Vision</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#f85149]/20 text-[#f85149]">
                {missionVision.vision.status}
              </span>
            </div>
            <p className="text-sm text-[#8b949e] italic mb-2">{missionVision.vision.text}</p>
            <p className="text-xs text-[#6e7681]">{missionVision.vision.prompt}</p>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Lightbulb className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Value Propositions</h2>
          <span className="text-xs px-2 py-0.5 rounded-full bg-[#f0883e]/20 text-[#f0883e]">
            brainstorming
          </span>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {valueProps.map((prop) => {
            const Icon = prop.icon;
            return (
              <div
                key={prop.title}
                className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a855f7]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-4 h-4 text-[#a855f7]" />
                  <h3 className="text-sm font-medium text-[#e6edf3]">{prop.title}</h3>
                </div>
                <p className="text-xs text-[#8b949e]">{prop.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Target Audience */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Users className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Target Audience</h2>
          <span className="text-xs px-2 py-0.5 rounded-full bg-[#f85149]/20 text-[#f85149]">
            needs prioritization
          </span>
        </div>
        <div className="bg-[#252525] rounded-lg overflow-hidden">
          <div className="grid grid-cols-4 gap-4 px-4 py-3 border-b border-[#333] text-xs font-medium text-[#6e7681]">
            <span>Segment</span>
            <span>Description</span>
            <span>Market Size</span>
            <span>Priority</span>
          </div>
          {audienceSegments.map((audience, index) => (
            <div
              key={audience.segment}
              className={`grid grid-cols-4 gap-4 px-4 py-3 ${
                index !== audienceSegments.length - 1 ? "border-b border-[#333]" : ""
              }`}
            >
              <span className="text-sm text-[#e6edf3] font-medium">{audience.segment}</span>
              <span className="text-xs text-[#8b949e]">{audience.description}</span>
              <span className="text-xs text-[#a855f7]">{audience.size}</span>
              <span className="text-xs text-[#f0883e]">{audience.priority}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Questions to Answer */}
      <section className="bg-[#a855f7]/10 border border-[#a855f7]/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Heart className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#a855f7]">Key Questions to Answer</h2>
        </div>
        <div className="space-y-2">
          {[
            "What makes us different from Devin, Cursor, GitHub Copilot?",
            "Who is our ideal first 100 users? Where do they hang out?",
            "What's the ONE thing we do better than anyone else?",
            "Why would someone pay $10-20/month for this?",
            "What's our unfair advantage?",
          ].map((question, i) => (
            <div key={i} className="flex items-start gap-2">
              <CircleDot className="w-4 h-4 text-[#a855f7] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[#e6edf3]">{question}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
