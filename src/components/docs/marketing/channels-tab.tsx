import {
  MessageSquare,
  Video,
  FileText,
  Mail,
  Share2,
  Calendar,
  Users,
  Megaphone,
  CheckCircle2,
  CircleDot,
  Clock,
} from "lucide-react";

// Marketing channels to explore
const channels = [
  {
    name: "Twitter/X",
    type: "Social",
    effort: "Medium",
    reach: "High",
    status: "not started",
    notes: "Dev community very active here",
    icon: Share2,
    color: "#1da1f2",
  },
  {
    name: "LinkedIn",
    type: "Social",
    effort: "Medium",
    reach: "High",
    status: "not started",
    notes: "B2B, professional audience",
    icon: Share2,
    color: "#0077b5",
  },
  {
    name: "YouTube",
    type: "Video",
    effort: "High",
    reach: "High",
    status: "not started",
    notes: "Tutorials, demos - high production",
    icon: Video,
    color: "#ff0000",
  },
  {
    name: "Blog/SEO",
    type: "Content",
    effort: "High",
    reach: "Long-term",
    status: "not started",
    notes: "AI agents, productivity, dev tools",
    icon: FileText,
    color: "#10b981",
  },
  {
    name: "Newsletter",
    type: "Email",
    effort: "Medium",
    reach: "Owned",
    status: "not started",
    notes: "Build audience over time",
    icon: Mail,
    color: "#f59e0b",
  },
  {
    name: "Product Hunt",
    type: "Launch",
    effort: "Low (once)",
    reach: "Burst",
    status: "planned",
    notes: "Good for initial launch buzz",
    icon: Megaphone,
    color: "#da552f",
  },
  {
    name: "Hacker News",
    type: "Community",
    effort: "Low",
    reach: "High (dev)",
    status: "not started",
    notes: "Show HN when ready",
    icon: MessageSquare,
    color: "#ff6600",
  },
  {
    name: "Discord/Slack",
    type: "Community",
    effort: "High",
    reach: "Engaged",
    status: "not started",
    notes: "Build community around product",
    icon: Users,
    color: "#5865f2",
  },
];

// Content ideas
const contentIdeas = [
  {
    type: "Demo Video",
    title: "Watch: AI agents building a feature while you sleep",
    goal: "Show the magic moment",
    priority: "high",
  },
  {
    type: "Tutorial",
    title: "Getting started with your first AI agent",
    goal: "Reduce friction to value",
    priority: "high",
  },
  {
    type: "Comparison",
    title: "My Jarvis vs Devin vs Cursor - which is right for you?",
    goal: "Capture search traffic",
    priority: "medium",
  },
  {
    type: "Case Study",
    title: "How I shipped 3x faster with AI agents",
    goal: "Social proof",
    priority: "medium",
  },
  {
    type: "Thought Leadership",
    title: "The future of work: AI agents for everyone",
    goal: "Build authority",
    priority: "low",
  },
];

// Launch checklist
const launchChecklist = [
  { item: "Landing page with waitlist", done: false },
  { item: "Demo video (2-3 min)", done: false },
  { item: "Product Hunt page drafted", done: false },
  { item: "Twitter thread announcing", done: false },
  { item: "LinkedIn post for professional audience", done: false },
  { item: "Hacker News Show HN post", done: false },
  { item: "Email to friends/network", done: false },
  { item: "Reddit posts (relevant subs)", done: false },
];

// Timeline placeholder
const timeline = [
  { phase: "Pre-Launch", weeks: "Weeks 1-2", tasks: "Landing page, waitlist, demo video" },
  { phase: "Soft Launch", weeks: "Week 3", tasks: "Friends & family, collect feedback" },
  { phase: "Public Launch", weeks: "Week 4", tasks: "Product Hunt, HN, social blast" },
  { phase: "Sustain", weeks: "Weeks 5+", tasks: "Content, community, iterate" },
];

export default function ChannelsTab() {
  return (
    <div className="space-y-6">
      {/* Channels Grid */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Megaphone className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Marketing Channels</h2>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <div
                key={channel.name}
                className="bg-[#252525] rounded-lg p-4 border-t-2"
                style={{ borderColor: channel.color }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-4 h-4" style={{ color: channel.color }} />
                  <h3 className="text-sm font-medium text-[#e6edf3]">{channel.name}</h3>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-0.5 rounded bg-[#1a1a1a] text-[#8b949e]">
                    {channel.type}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded ${
                      channel.status === "not started"
                        ? "bg-[#6e7681]/20 text-[#6e7681]"
                        : "bg-[#f0883e]/20 text-[#f0883e]"
                    }`}
                  >
                    {channel.status}
                  </span>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#6e7681]">Effort:</span>
                    <span className="text-[#8b949e]">{channel.effort}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6e7681]">Reach:</span>
                    <span className="text-[#a855f7]">{channel.reach}</span>
                  </div>
                </div>
                <p className="text-xs text-[#6e7681] mt-2 italic">{channel.notes}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Content Ideas */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <FileText className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Content Ideas</h2>
        </div>
        <div className="space-y-3">
          {contentIdeas.map((idea) => (
            <div key={idea.title} className="bg-[#252525] rounded-lg p-4 flex items-start gap-4">
              <div
                className={`px-2 py-1 rounded text-xs font-medium flex-shrink-0 ${
                  idea.priority === "high"
                    ? "bg-[#a855f7]/20 text-[#a855f7]"
                    : idea.priority === "medium"
                    ? "bg-[#f0883e]/20 text-[#f0883e]"
                    : "bg-[#6e7681]/20 text-[#6e7681]"
                }`}
              >
                {idea.type}
              </div>
              <div className="flex-1">
                <h3 className="text-sm text-[#e6edf3] mb-1">{idea.title}</h3>
                <p className="text-xs text-[#6e7681]">Goal: {idea.goal}</p>
              </div>
              <span
                className={`text-xs px-2 py-1 rounded ${
                  idea.priority === "high"
                    ? "bg-[#f85149]/20 text-[#f85149]"
                    : idea.priority === "medium"
                    ? "bg-[#f0883e]/20 text-[#f0883e]"
                    : "bg-[#6e7681]/20 text-[#6e7681]"
                }`}
              >
                {idea.priority} priority
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Launch Timeline */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Calendar className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Launch Timeline</h2>
          <span className="text-xs px-2 py-0.5 rounded-full bg-[#f0883e]/20 text-[#f0883e]">
            draft
          </span>
        </div>
        <div className="flex gap-4">
          {timeline.map((phase, index) => (
            <div key={phase.phase} className="flex-1 relative">
              {index < timeline.length - 1 && (
                <div className="absolute top-4 left-1/2 w-full h-0.5 bg-[#333]" />
              )}
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-[#a855f7]/20 flex items-center justify-center mb-2">
                  <Clock className="w-4 h-4 text-[#a855f7]" />
                </div>
                <h3 className="text-sm font-medium text-[#a855f7] mb-1">{phase.phase}</h3>
                <p className="text-xs text-[#6e7681] mb-2">{phase.weeks}</p>
                <div className="bg-[#252525] rounded-lg p-3 w-full">
                  <p className="text-xs text-[#8b949e] text-center">{phase.tasks}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Launch Checklist */}
      <section className="bg-[#a855f7]/10 border border-[#a855f7]/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <CheckCircle2 className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#a855f7]">Launch Checklist</h2>
          <span className="text-xs text-[#6e7681]">0/{launchChecklist.length} complete</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {launchChecklist.map((item) => (
            <div key={item.item} className="flex items-center gap-2">
              {item.done ? (
                <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
              ) : (
                <CircleDot className="w-4 h-4 text-[#6e7681] flex-shrink-0" />
              )}
              <span
                className={`text-sm ${item.done ? "text-[#3fb950] line-through" : "text-[#e6edf3]"}`}
              >
                {item.item}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
