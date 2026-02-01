import {
  Target,
  Sparkles,
  DollarSign,
  Globe,
  Video,
  Send,
  CheckCircle2,
  Circle,
  Zap,
  Users,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";

// Current revenue - PROOF IT WORKS
const revenue = {
  consulting: {
    rate: 200, // per hour
    sessions: [
      { client: "Dan Ariely", hours: 2, status: "completed", amount: 400 },
      { client: "Dan Ariely", hours: 2, status: "scheduled", amount: 400 },
    ],
  },
  total: 400,
  projected: 800,
};

// Three Pillars of Go-to-Market
const pillars = [
  {
    id: "website",
    title: "Website & Lead Capture",
    icon: Globe,
    color: "#58a6ff",
    status: "needs_work",
    description: "Landing page with clear consulting offer, CTAs, and lead generation flow",
    items: [
      { task: "Landing page with consulting offer", done: false },
      { task: "15/30 min discovery call booking", done: false },
      { task: "Pricing page ($200/hr, packages)", done: false },
      { task: "Testimonial from Dan Ariely", done: false },
      { task: "Clear value proposition", done: false },
    ],
  },
  {
    id: "content",
    title: "Content Generation",
    icon: Video,
    color: "#a78bfa",
    status: "ready",
    description: "AI-powered content creation using voice, Remotion, and workflows",
    items: [
      { task: "Voice narration (jarvis_voice.sh)", done: true },
      { task: "Remotion video generation skill", done: true },
      { task: "Screen recording workflows", done: false },
      { task: "Tutorial video templates", done: false },
      { task: "Social media post templates", done: false },
    ],
  },
  {
    id: "distribution",
    title: "Content Distribution",
    icon: Send,
    color: "#3fb950",
    status: "research_complete",
    description: "Automated posting to all social platforms via Jarvis",
    items: [
      { task: "Research distribution tools", done: true },
      { task: "Set up social accounts", done: false },
      { task: "Connect API/MCP for posting", done: false },
      { task: "Create posting schedule", done: false },
      { task: "Automate cross-posting", done: false },
    ],
  },
];

// Distribution Tools Research Results
const distributionTools = {
  apiFirst: [
    {
      name: "Late",
      url: "getlate.dev",
      price: "$19-49/mo",
      platforms: "13 platforms (X, Instagram, TikTok, LinkedIn, YouTube, etc.)",
      notes: "Simple API, best value for multi-platform",
      recommended: true,
    },
    {
      name: "Ayrshare",
      url: "ayrshare.com",
      price: "$49-149/mo",
      platforms: "12+ platforms with analytics",
      notes: "Developer-friendly, comprehensive docs",
      recommended: false,
    },
  ],
  selfHosted: [
    {
      name: "Postiz",
      url: "postiz.com",
      price: "Free (self-hosted)",
      platforms: "X, Instagram, LinkedIn, Facebook + more",
      notes: "Open source, AI features, Canva-like editor",
      recommended: true,
    },
    {
      name: "Mixpost",
      url: "mixpost.app",
      price: "Free (self-hosted)",
      platforms: "11 platforms including Reels/Shorts",
      notes: "No limits, team collaboration",
      recommended: false,
    },
  ],
  mcpServers: [
    {
      name: "social-cli-mcp",
      url: "github.com/Alemusica/social-cli-mcp",
      platforms: "X, Reddit, LinkedIn, Instagram",
      notes: "CLI + MCP server for AI agents",
    },
    {
      name: "Composio Twitter",
      url: "composio.dev",
      platforms: "Twitter/X",
      notes: "Direct Claude Code integration",
    },
  ],
};

// Social platforms to set up
const socialPlatforms = [
  { name: "YouTube", handle: "@myjarvis", status: "todo", priority: 1 },
  { name: "LinkedIn", handle: "my-jarvis", status: "todo", priority: 1 },
  { name: "X (Twitter)", handle: "@myjarvisai", status: "todo", priority: 1 },
  { name: "Instagram", handle: "@myjarvisai", status: "todo", priority: 2 },
  { name: "TikTok", handle: "@myjarvisai", status: "todo", priority: 2 },
  { name: "Facebook", handle: "myjarvisai", status: "todo", priority: 3 },
];

export default function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Revenue Proof Banner */}
      <section className="bg-gradient-to-r from-[#3fb950]/20 to-[#58a6ff]/20 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-[#3fb950]" />
              <h2 className="text-lg font-bold text-[#3fb950]">We Already Have Revenue</h2>
            </div>
            <p className="text-sm text-[#8b949e]">
              Dan Ariely paid <span className="text-[#e6edf3] font-semibold">${revenue.total}</span> for
              consulting + My Jarvis onboarding. Another session scheduled.
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-[#3fb950]">${revenue.total}</div>
            <div className="text-xs text-[#6e7681]">earned</div>
          </div>
        </div>
      </section>

      {/* The Offer */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">The Consulting Offer</h2>
          <span className="text-xs px-2 py-0.5 rounded-full bg-[#3fb950]/20 text-[#3fb950]">proven</span>
        </div>
        <div className="bg-[#252525] rounded-lg p-5">
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#e6edf3]">$200</div>
              <div className="text-xs text-[#6e7681]">per hour</div>
            </div>
            <div className="text-center border-x border-[#333]">
              <div className="text-2xl font-bold text-[#e6edf3]">2-4 hrs</div>
              <div className="text-xs text-[#6e7681]">typical package</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#e6edf3]">$400-800</div>
              <div className="text-xs text-[#6e7681]">per client</div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[#333]">
            <p className="text-sm text-[#8b949e]">
              <span className="text-[#e6edf3] font-medium">What they get:</span> Personalized onboarding,
              My Jarvis configured for their use case, training on how to work with AI agents, ongoing support.
            </p>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Go-to-Market: Three Pillars</h2>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            const completedCount = pillar.items.filter(i => i.done).length;
            const totalCount = pillar.items.length;
            const progress = Math.round((completedCount / totalCount) * 100);

            return (
              <div
                key={pillar.id}
                className="bg-[#252525] rounded-lg p-4"
                style={{ borderTop: `3px solid ${pillar.color}` }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Icon className="w-4 h-4" style={{ color: pillar.color }} />
                  <h3 className="text-sm font-medium text-[#e6edf3]">{pillar.title}</h3>
                </div>
                <p className="text-xs text-[#6e7681] mb-3">{pillar.description}</p>

                {/* Progress */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#6e7681]">{completedCount}/{totalCount} tasks</span>
                    <span style={{ color: pillar.color }}>{progress}%</span>
                  </div>
                  <div className="h-1 bg-[#333] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${progress}%`, backgroundColor: pillar.color }}
                    />
                  </div>
                </div>

                {/* Tasks */}
                <div className="space-y-1.5">
                  {pillar.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      {item.done ? (
                        <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                      ) : (
                        <Circle className="w-3 h-3 text-[#6e7681]" />
                      )}
                      <span className={item.done ? "text-[#6e7681] line-through" : "text-[#8b949e]"}>
                        {item.task}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Distribution Tools Research */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Send className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Distribution Tools (Research)</h2>
          <span className="text-xs px-2 py-0.5 rounded-full bg-[#3fb950]/20 text-[#3fb950]">complete</span>
        </div>

        <div className="space-y-4">
          {/* API-First (Paid) */}
          <div>
            <h3 className="text-sm font-medium text-[#58a6ff] mb-2 flex items-center gap-2">
              <Zap className="w-3 h-3" /> API-First Solutions (Recommended for Speed)
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {distributionTools.apiFirst.map((tool) => (
                <div
                  key={tool.name}
                  className={`bg-[#252525] rounded-lg p-3 ${tool.recommended ? 'border border-[#3fb950]/50' : ''}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-[#e6edf3]">{tool.name}</span>
                    {tool.recommended && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#3fb950]/20 text-[#3fb950]">
                        recommended
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[#3fb950] mb-1">{tool.price}</div>
                  <div className="text-xs text-[#6e7681] mb-1">{tool.platforms}</div>
                  <div className="text-xs text-[#8b949e]">{tool.notes}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Self-Hosted (Free) */}
          <div>
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2 flex items-center gap-2">
              <Zap className="w-3 h-3" /> Self-Hosted (Free, Full Control)
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {distributionTools.selfHosted.map((tool) => (
                <div
                  key={tool.name}
                  className={`bg-[#252525] rounded-lg p-3 ${tool.recommended ? 'border border-[#a78bfa]/50' : ''}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-[#e6edf3]">{tool.name}</span>
                    {tool.recommended && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#a78bfa]/20 text-[#a78bfa]">
                        recommended
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[#3fb950] mb-1">{tool.price}</div>
                  <div className="text-xs text-[#6e7681] mb-1">{tool.platforms}</div>
                  <div className="text-xs text-[#8b949e]">{tool.notes}</div>
                </div>
              ))}
            </div>
          </div>

          {/* MCP Servers */}
          <div>
            <h3 className="text-sm font-medium text-[#f0883e] mb-2 flex items-center gap-2">
              <Zap className="w-3 h-3" /> MCP Servers (Jarvis-Native)
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {distributionTools.mcpServers.map((tool) => (
                <div key={tool.name} className="bg-[#252525] rounded-lg p-3">
                  <span className="text-sm font-medium text-[#e6edf3]">{tool.name}</span>
                  <div className="text-xs text-[#6e7681] mt-1">{tool.platforms}</div>
                  <div className="text-xs text-[#8b949e] mt-1">{tool.notes}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social Accounts to Set Up */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Users className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Social Accounts to Create</h2>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {socialPlatforms.map((platform) => (
            <div
              key={platform.name}
              className="bg-[#252525] rounded-lg p-3 flex items-center justify-between"
            >
              <div>
                <div className="text-sm text-[#e6edf3]">{platform.name}</div>
                <div className="text-xs text-[#6e7681]">{platform.handle}</div>
              </div>
              <div className={`text-xs px-2 py-0.5 rounded-full ${
                platform.priority === 1
                  ? "bg-[#f85149]/20 text-[#f85149]"
                  : platform.priority === 2
                  ? "bg-[#f0883e]/20 text-[#f0883e]"
                  : "bg-[#6e7681]/20 text-[#6e7681]"
              }`}>
                P{platform.priority}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Next Steps */}
      <section className="bg-[#a855f7]/10 border border-[#a855f7]/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <ArrowRight className="w-5 h-5 text-[#a855f7]" />
          <h2 className="text-lg font-semibold text-[#a855f7]">Immediate Next Steps</h2>
        </div>
        <div className="space-y-2">
          {[
            "Create YouTube, LinkedIn, X accounts (P1 platforms)",
            "Set up Late.dev or Postiz for automated posting",
            "Update my-jarvis-web landing page with consulting offer",
            "Add discovery call booking (Calendly or similar)",
            "Get testimonial quote from Dan Ariely",
            "Create first batch of content (tutorials, demos)",
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-xs font-medium text-[#a855f7] bg-[#a855f7]/20 px-2 py-0.5 rounded">
                {i + 1}
              </span>
              <span className="text-sm text-[#e6edf3]">{step}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
