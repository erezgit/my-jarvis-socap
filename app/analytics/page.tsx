"use client";

// User Analytics Dashboard
// Converted from analytics.html to React component

const useCaseData = [
  {
    id: "business-ops",
    title: "Business Operations",
    color: "rose",
    stats: "1 user · 12+ tickets",
    users: [
      { name: "daniel-stern", initial: "D", details: "79 docs · 15MB workspace" }
    ],
    description: "Running entire optical business: Brand bible, pricing strategy, customer service templates, lens documentation, sales pipeline (prospects), supplier management",
    keyLearning: "Jarvis can be a complete business operations platform. High doc count (79) = extensive daily usage. Custom folder structure (/active, /completed, /templates)"
  },
  {
    id: "content-creation",
    title: "Content Creation",
    color: "pink",
    stats: "1 user · 9 tickets · 3 BOOKS CHUNKED",
    users: [
      { name: "liron", initial: "L", details: "9 tickets · 30MB workspace · Works for Dan Ariely", champion: true }
    ],
    description: "Celebrity content strategy: Works for Dan Ariely (Duke professor, \"Predictably Irrational\" author). Voice analysis, book-to-social pipelines, Instagram carousels, podcast promotion. Also creates for Dazl design company.",
    keyLearning: "Most sophisticated content workflow. Chunked 3 full books (Misbelief, Predictably Irrational) into knowledge base. Creates AI image prompts, carousel scripts, voice guides. Multi-client workspace pattern."
  },
  {
    id: "investment",
    title: "Investment & Research",
    color: "violet",
    stats: "1 user · 22 tickets",
    users: [
      { name: "iddo", initial: "I", details: "22 docs · 1.9MB workspace" }
    ],
    description: "Deep research workflow: Crypto market analysis, geopolitical analysis (Venezuela, Israel-US), relocation research (Portugal, Greece), wellness center business plan with financial models",
    keyLearning: "Multi-source synthesis is key value. Creates 7+ docs per complex research ticket. Uses Jarvis for decisions requiring multiple perspectives."
  },
  {
    id: "industrial",
    title: "Industrial / Technical",
    color: "emerald",
    stats: "1 user · 7 tickets",
    users: [
      { name: "elad", initial: "E", details: "20 docs · 20MB workspace" }
    ],
    description: "Industrial automation: PLC programming (Hermes-103), dairy separator system with actual .plc code files, analog calibration mapping, frequency converter documentation",
    keyLearning: "Deep domain specialist. Uses Jarvis for learning + documentation. One ticket (dairy-separator) has 21 files including simulation test plans."
  },
  {
    id: "sales",
    title: "Sales Training",
    color: "amber",
    stats: "1 user · 4 tickets",
    users: [
      { name: "omer", initial: "O", details: "2 docs · 344KB workspace" }
    ],
    description: "Building sales methodology: Analyzing Jeremy Miner transcripts, sales tonality from YouTube, creating learning sessions and recommendations. Applied to glassworks sales role.",
    keyLearning: "Knowledge extraction from video content → personal methodology. Each transcript gets deep learning session + recommendations doc."
  },
  {
    id: "hr",
    title: "Organizational / HR",
    color: "cyan",
    stats: "1 user · 5 tickets",
    users: [
      { name: "tamar", initial: "T", details: "4 docs · 352KB workspace" }
    ],
    description: "Structured planning: Instructors analysis, annual work plan, job descriptions, hospital department managers program (with one-pager summaries), weekly meetings system",
    keyLearning: "High-value, low-volume pattern. Clean workspace with clear deliverables per ticket. Each ticket produces actionable organizational docs."
  },
  {
    id: "product",
    title: "Product Building",
    color: "purple",
    stats: "3 users · 63 tickets",
    users: [
      { name: "yaron", initial: "Y", details: "60 tickets · 91 docs · 3.7GB", champion: true },
      { name: "dev", initial: "D", details: "2 tickets · claude-sdk-research" },
      { name: "matan", initial: "M", details: "1 ticket · socap-prototype" }
    ],
    keyLearning: "yaron = daily power user building Jarvis itself + personal projects + HKF CRM. Product development, onboarding optimization, competitor research."
  }
];

const allUsers = [
  { name: "yaron", health: "Champion", healthColor: "excellent", tickets: 60, docs: 91, lastActivity: "Jan 7", recentWork: "02-workspace-creative.html", size: "3.7G" },
  { name: "iddo", health: "Power", healthColor: "excellent", tickets: 22, docs: 22, lastActivity: "Jan 7", recentWork: "larry-johnson-maduro-analysis", size: "1.9M" },
  { name: "daniel-stern", health: "Active", healthColor: "good", tickets: 3, docs: 79, lastActivity: "Jan 8", recentWork: "SHAMIR-SCENARIO-3-ANALYSIS.md", size: "15M" },
  { name: "elad", health: "Power", healthColor: "excellent", tickets: 7, docs: 20, lastActivity: "Dec 31", recentWork: "README.md", size: "20M" },
  { name: "tamar", health: "Active", healthColor: "good", tickets: 5, docs: 4, lastActivity: "Jan 6", recentWork: "session-context.md", size: "352K" },
  { name: "omer", health: "Active", healthColor: "good", tickets: 4, docs: 2, lastActivity: "Jan 6", recentWork: "glassworks-missions.md", size: "344K" },
  { name: "dev", health: "Active", healthColor: "good", tickets: 2, docs: 2, lastActivity: "Jan 3", recentWork: "priority-leads-dashboard.html", size: "928K" },
  { name: "omri", health: "Active", healthColor: "good", tickets: 2, docs: 0, lastActivity: "Jan 7", recentWork: "motorhome-landing-page.html", size: "772K" },
  { name: "alon", health: "Active", healthColor: "good", tickets: 1, docs: 0, lastActivity: "Jan 7", recentWork: "01-roadmap.html", size: "32K" },
  { name: "ben", health: "Active", healthColor: "good", tickets: 1, docs: 0, lastActivity: "Jan 7", recentWork: "03-optimization-vision.html", size: "76K" },
  { name: "matan", health: "Active", healthColor: "good", tickets: 1, docs: 0, lastActivity: "Jan 6", recentWork: "02-requirements-prd.html", size: "1.9M" },
  { name: "daniel", health: "Exploring", healthColor: "good", tickets: 0, docs: 6, lastActivity: "Jan 4", recentWork: "ישבץ-ראשון.md", size: "475M" },
  { name: "guy", health: "Exploring", healthColor: "good", tickets: 0, docs: 1, lastActivity: "Jan 8", recentWork: "002-03-model-tab-notes.md", size: "13M" },
  { name: "lilah", health: "Exploring", healthColor: "good", tickets: 0, docs: 8, lastActivity: "Jan 8", recentWork: "מעקב-והתפתחות-מתמשך.md", size: "145M" },
  { name: "nir", health: "Exploring", healthColor: "good", tickets: 0, docs: 2, lastActivity: "Jan 8", recentWork: "marketing-ecosystem-diagram.html", size: "87M" },
  { name: "liron", health: "Champion", healthColor: "excellent", tickets: 9, docs: 156, lastActivity: "Jan 8", recentWork: "Dan Ariely content + Dazl", size: "30M" },
  { name: "eden", health: "At Risk", healthColor: "warning", tickets: 1, docs: 1, lastActivity: "Dec 23", recentWork: "user-profile.md", size: "60K" },
  { name: "shelly", health: "At Risk", healthColor: "warning", tickets: 1, docs: 1, lastActivity: "Dec 16", recentWork: "04-how-jarvis-helps-today.html", size: "324K" },
  { name: "yaron-dev", health: "At Risk", healthColor: "warning", tickets: 1, docs: 4, lastActivity: "Dec 11", recentWork: "01-roadmap.html", size: "1008K" },
  { name: "erez", health: "At Risk", healthColor: "warning", tickets: 1, docs: 1, lastActivity: "Dec 8", recentWork: "01-roadmap.html", size: "52K" },
  { name: "jennifer", health: "At Risk", healthColor: "critical", tickets: 0, docs: 0, lastActivity: "Dec 4", recentWork: "README.md", size: "196K" },
  { name: "michalm", health: "Dormant", healthColor: "dormant", tickets: 0, docs: 0, lastActivity: "Never", recentWork: "-", size: "16K" },
  { name: "michalmord", health: "Dormant", healthColor: "dormant", tickets: 0, docs: 0, lastActivity: "Never", recentWork: "-", size: "16K" },
  { name: "noak", health: "Dormant", healthColor: "dormant", tickets: 0, docs: 0, lastActivity: "Never", recentWork: "-", size: "16K" },
  { name: "yonatan", health: "Dormant", healthColor: "dormant", tickets: 0, docs: 0, lastActivity: "Never", recentWork: "-", size: "16K" },
];

const healthColors: Record<string, string> = {
  excellent: "bg-gradient-to-r from-emerald-600 to-emerald-500",
  good: "bg-gradient-to-r from-cyan-600 to-cyan-500",
  warning: "bg-gradient-to-r from-amber-600 to-amber-500",
  critical: "bg-gradient-to-r from-red-600 to-red-500",
  dormant: "bg-gradient-to-r from-zinc-600 to-zinc-500",
};

const colorVariants: Record<string, { bg: string; border: string; text: string; badge: string }> = {
  rose: { bg: "from-rose-500/10 to-pink-500/10", border: "border-rose-500/20", text: "text-rose-400", badge: "bg-rose-500/20 text-rose-300" },
  pink: { bg: "from-pink-500/10 to-fuchsia-500/10", border: "border-pink-500/20", text: "text-pink-400", badge: "bg-pink-500/20 text-pink-300" },
  violet: { bg: "from-violet-500/10 to-purple-500/10", border: "border-violet-500/20", text: "text-violet-400", badge: "bg-violet-500/20 text-violet-300" },
  emerald: { bg: "from-emerald-500/10 to-teal-500/10", border: "border-emerald-500/20", text: "text-emerald-400", badge: "bg-emerald-500/20 text-emerald-300" },
  amber: { bg: "from-amber-500/10 to-orange-500/10", border: "border-amber-500/20", text: "text-amber-400", badge: "bg-amber-500/20 text-amber-300" },
  cyan: { bg: "from-cyan-500/10 to-blue-500/10", border: "border-cyan-500/20", text: "text-cyan-400", badge: "bg-cyan-500/20 text-cyan-300" },
  purple: { bg: "from-purple-500/10 to-pink-500/10", border: "border-purple-500/20", text: "text-purple-400", badge: "bg-purple-500/20 text-purple-300" },
};

export default function AnalyticsPage() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
              User Analytics
            </h1>
            <p className="text-zinc-500 mt-1">Real-time engagement & health metrics</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-zinc-500">Last updated: January 9, 2026</span>
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
          </div>
        </div>

        {/* HERO: User Breakdown by Use Case */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-[#e6edf3]">Who Are Our Users & What Are They Building?</h2>
            <div className="flex items-center gap-6 text-base">
              <span className="text-zinc-500">25 total</span>
              <span className="text-emerald-400 font-medium">17 activated (68%)</span>
              <span className="text-violet-400 font-medium">120+ tickets</span>
            </div>
          </div>

          {/* Use Case Feed */}
          <div className="space-y-6">
            {useCaseData.map((useCase) => {
              const colors = colorVariants[useCase.color];
              return (
                <div
                  key={useCase.id}
                  className={`bg-[#1e1e1e] p-8 rounded-2xl bg-gradient-to-br ${colors.bg} border ${colors.border}`}
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl ${colors.badge} flex items-center justify-center`}>
                        <span className={`text-xl ${colors.text}`}>●</span>
                      </div>
                      <h3 className={`text-xl font-bold ${colors.text}`}>{useCase.title}</h3>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm ${colors.badge} font-medium`}>
                      {useCase.stats}
                    </span>
                  </div>

                  {useCase.users.map((user, idx) => (
                    <div key={idx} className="flex items-center gap-4 mb-5">
                      <div className={`w-10 h-10 rounded-full bg-${useCase.color}-500 flex items-center justify-center text-white text-lg font-bold`}
                           style={{ backgroundColor: `var(--${useCase.color}-500, #8b5cf6)` }}>
                        {user.initial}
                      </div>
                      <span className="text-lg font-semibold text-[#e6edf3]">{user.name}</span>
                      <span className="text-base text-zinc-400">{user.details}</span>
                      {user.champion && (
                        <span className="px-3 py-1 rounded-full text-sm bg-gradient-to-r from-pink-500/30 to-purple-500/30 text-pink-200 font-medium">
                          CHAMPION
                        </span>
                      )}
                    </div>
                  ))}

                  {useCase.description && (
                    <p className="text-base text-zinc-300 mb-5 leading-relaxed">
                      <span className={`${colors.text} font-semibold`}>{useCase.title}:</span> {useCase.description}
                    </p>
                  )}

                  <div className="p-4 rounded-xl bg-zinc-900/50">
                    <p className="text-base">
                      <span className="text-emerald-400 font-semibold">Key Learning:</span>{" "}
                      <span className="text-zinc-300">{useCase.keyLearning}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Stats Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Activation Funnel */}
          <div className="bg-[#1e1e1e] rounded-2xl p-6 border border-[#333]">
            <h3 className="text-lg font-bold text-zinc-300 mb-5">Activation Funnel</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-base mb-2">
                  <span className="text-zinc-400">Signed Up</span>
                  <span className="font-medium text-[#e6edf3]">25</span>
                </div>
                <div className="h-3 rounded-full bg-zinc-800">
                  <div className="h-full rounded-full bg-zinc-600" style={{ width: "100%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-base mb-2">
                  <span className="text-zinc-400">Created Ticket</span>
                  <span className="text-emerald-400 font-medium">17 (68%)</span>
                </div>
                <div className="h-3 rounded-full bg-zinc-800">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: "68%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-base mb-2">
                  <span className="text-zinc-400">Active 7d</span>
                  <span className="text-violet-400 font-medium">15 (60%)</span>
                </div>
                <div className="h-3 rounded-full bg-zinc-800">
                  <div className="h-full rounded-full bg-violet-500" style={{ width: "60%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-base mb-2">
                  <span className="text-zinc-400">Power User</span>
                  <span className="text-purple-400 font-medium">7 (28%)</span>
                </div>
                <div className="h-3 rounded-full bg-zinc-800">
                  <div className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500" style={{ width: "28%" }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Not Yet Activated */}
          <div className="bg-[#1e1e1e] rounded-2xl p-6 border border-[#333]">
            <h3 className="text-lg font-bold text-zinc-300 mb-5">Not Yet Activated</h3>
            <div className="space-y-5">
              <div>
                <div className="text-base text-cyan-400 mb-3 font-medium">Exploring (active, no tickets)</div>
                <div className="flex flex-wrap gap-2">
                  {["daniel", "guy", "lilah", "nir"].map((name) => (
                    <span key={name} className="px-3 py-2 rounded-lg bg-cyan-500/20 text-cyan-300 text-base">
                      {name}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-base text-zinc-500 mb-3 font-medium">Dormant (never used)</div>
                <div className="flex flex-wrap gap-2">
                  {["michalm", "michalmord", "noak", "yonatan"].map((name) => (
                    <span key={name} className="px-3 py-2 rounded-lg bg-zinc-700/50 text-zinc-400 text-base">
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* At Risk */}
          <div className="bg-[#1e1e1e] rounded-2xl p-6 border border-[#333]">
            <h3 className="text-lg font-bold text-amber-400 mb-5">At Risk (14+ days inactive)</h3>
            <div className="space-y-3">
              {[
                { name: "eden", date: "Dec 23", color: "text-amber-400" },
                { name: "shelly", date: "Dec 16", color: "text-amber-400" },
                { name: "yaron-dev", date: "Dec 11 (dev account)", color: "text-amber-400" },
                { name: "erez", date: "Dec 8 (internal)", color: "text-amber-400" },
                { name: "jennifer", date: "Dec 4", color: "text-red-400" },
              ].map((user) => (
                <div key={user.name} className="flex items-center justify-between text-base p-2 rounded-lg hover:bg-zinc-800/50">
                  <span className="text-zinc-200">{user.name}</span>
                  <span className={user.color}>{user.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full User Table */}
        <div className="bg-[#1e1e1e] rounded-xl overflow-hidden mb-8 border border-[#333]">
          <div className="p-4 border-b border-zinc-800">
            <h2 className="text-lg font-semibold text-[#e6edf3]">All Users Detail</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-zinc-800/50 text-xs uppercase tracking-wider text-zinc-500">
                <tr>
                  <th className="px-4 py-3 text-left">User</th>
                  <th className="px-4 py-3 text-left">Health</th>
                  <th className="px-4 py-3 text-center">Tickets</th>
                  <th className="px-4 py-3 text-center">Docs</th>
                  <th className="px-4 py-3 text-left">Last Activity</th>
                  <th className="px-4 py-3 text-left">Recent Work</th>
                  <th className="px-4 py-3 text-right">Size</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {allUsers.map((user) => (
                  <tr key={user.name} className="hover:bg-zinc-800/50">
                    <td className={`px-4 py-3 font-medium ${user.healthColor === "dormant" ? "text-zinc-500" : "text-[#e6edf3]"}`}>
                      {user.name}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs ${healthColors[user.healthColor]} text-white`}>
                        {user.health}
                      </span>
                    </td>
                    <td className={`px-4 py-3 text-center font-mono ${user.healthColor === "dormant" ? "text-zinc-600" : ""}`}>
                      {user.tickets}
                    </td>
                    <td className={`px-4 py-3 text-center font-mono ${user.healthColor === "dormant" ? "text-zinc-600" : ""}`}>
                      {user.docs}
                    </td>
                    <td className={`px-4 py-3 ${
                      user.healthColor === "dormant" ? "text-zinc-600" :
                      user.healthColor === "warning" || user.healthColor === "critical" ? "text-amber-400" : "text-emerald-400"
                    }`}>
                      {user.lastActivity}
                    </td>
                    <td className={`px-4 py-3 text-xs truncate max-w-xs ${user.healthColor === "dormant" ? "text-zinc-600" : "text-zinc-400"}`}>
                      {user.recentWork}
                    </td>
                    <td className={`px-4 py-3 text-right font-mono ${user.healthColor === "dormant" ? "text-zinc-600" : "text-zinc-500"}`}>
                      {user.size}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Key Insights */}
        <div className="bg-[#1e1e1e] rounded-xl p-6 border border-[#333]">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-[#e6edf3]">
            <span className="text-violet-400">💡</span>
            Key Insights & Action Items
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg border border-emerald-500/30 bg-emerald-500/5">
              <div className="text-emerald-400 font-medium mb-2">Strengths</div>
              <ul className="text-sm text-zinc-400 space-y-1">
                <li>• <strong className="text-zinc-300">60% active in last 7 days</strong> - Strong engagement</li>
                <li>• <strong className="text-zinc-300">7 power users (28%)</strong> - Product-market fit signal</li>
                <li>• <strong className="text-zinc-300">120+ total tickets</strong> - Real projects being built</li>
                <li>• <strong className="text-zinc-300">Diverse use cases</strong> - Research, content, business, tech</li>
              </ul>
            </div>
            <div className="p-4 rounded-lg border border-amber-500/30 bg-amber-500/5">
              <div className="text-amber-400 font-medium mb-2">Areas to Address</div>
              <ul className="text-sm text-zinc-400 space-y-1">
                <li>• <strong className="text-zinc-300">Only 32% onboarded</strong> - Profile creation needs work</li>
                <li>• <strong className="text-zinc-300">4 dormant users (16%)</strong> - Never activated</li>
                <li>• <strong className="text-zinc-300">5 at-risk users</strong> - 2+ weeks inactive (2 internal)</li>
                <li>• <strong className="text-zinc-300">4 &quot;exploring&quot; no tickets</strong> - Help them start</li>
              </ul>
            </div>
            <div className="p-4 rounded-lg border border-violet-500/30 bg-violet-500/5">
              <div className="text-violet-400 font-medium mb-2">Immediate Actions</div>
              <ul className="text-sm text-zinc-400 space-y-1">
                <li>1. <strong className="text-zinc-300">Reach out to dormant</strong>: michalm, michalmord, noak, yonatan</li>
                <li>2. <strong className="text-zinc-300">Re-engage at-risk</strong>: eden, shelly, jennifer</li>
                <li>3. <strong className="text-zinc-300">Help explorers start</strong>: daniel, guy, lilah, nir</li>
                <li>4. <strong className="text-zinc-300">Case study opportunity</strong>: liron works for Dan Ariely!</li>
              </ul>
            </div>
            <div className="p-4 rounded-lg border border-cyan-500/30 bg-cyan-500/5">
              <div className="text-cyan-400 font-medium mb-2">Power User Insights (7 Champions)</div>
              <ul className="text-sm text-zinc-400 space-y-1">
                <li>• <strong className="text-zinc-300">yaron</strong>: 60 tickets - Daily power user, product building</li>
                <li>• <strong className="text-zinc-300">liron</strong>: 9 tickets - Dan Ariely content, 3 books chunked</li>
                <li>• <strong className="text-zinc-300">iddo</strong>: 22 tickets - Investment research, crypto/geopolitics</li>
                <li>• <strong className="text-zinc-300">daniel-stern</strong>: 12+ tickets - Optical business operations</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-zinc-600">
          My Jarvis Analytics Dashboard · Data collected January 9, 2026
        </div>
      </div>
    </div>
  );
}
