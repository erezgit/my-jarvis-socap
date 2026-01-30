"use client";

import {
  Terminal,
  Cpu,
  Building2,
  Shield,
  Layers,
  Lightbulb,
  Users,
  Rocket,
} from "lucide-react";

export default function SummaryTab() {
  return (
    <div className="space-y-6">
      {/* Key Takeaways */}
      <div className="bg-[#1e1e1e] rounded-xl p-6 border border-[#333]">
        <h2 className="text-lg font-bold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-[#f59e0b]" />
          Key Takeaways
        </h2>
        <ul className="space-y-3 text-sm text-[#8b949e]">
          <li className="flex items-start gap-3">
            <span className="text-[#3fb950] mt-0.5">1.</span>
            <span><span className="text-[#e6edf3] font-medium">Open Code is open source Claude Code</span> - Same concept, but not locked to Anthropic models. Works with any provider.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-[#3fb950] mt-0.5">2.</span>
            <span><span className="text-[#e6edf3] font-medium">Superior terminal UI</span> - Built on Open TUI (Zig library) with SolidJS bindings. Claude Code uses Ink (React) which is limited.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-[#3fb950] mt-0.5">3.</span>
            <span><span className="text-[#e6edf3] font-medium">Business model is enterprise</span> - Free for individuals, paid control plane for companies (API key management, SSO, budgets, analytics).</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-[#3fb950] mt-0.5">4.</span>
            <span><span className="text-[#e6edf3] font-medium">Anthropic block was expected</span> - Max subscription is a funnel to enterprise. Open Code countered by partnering with GitHub, OpenAI, GitLab.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-[#3fb950] mt-0.5">5.</span>
            <span><span className="text-[#e6edf3] font-medium">Code quality matters MORE with AI</span> - AI mimics patterns. Bad codebase = bad AI output. Clean code = better agent performance.</span>
          </li>
        </ul>
      </div>

      {/* Topic Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Open Code vs Claude Code */}
        <div className="bg-[#1e1e1e] rounded-xl p-5 border border-[#333]">
          <h3 className="font-semibold text-[#e6edf3] mb-3 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#58a6ff]" />
            Open Code vs Claude Code
          </h3>
          <div className="space-y-2 text-sm text-[#8b949e]">
            <p><span className="text-[#3fb950]">+</span> Multi-provider support (Anthropic, OpenAI, GitHub Copilot, ChatGPT Pro)</p>
            <p><span className="text-[#3fb950]">+</span> Open source - community can fix/extend</p>
            <p><span className="text-[#3fb950]">+</span> Better terminal UI with opacity, dialogs, syntax highlighting</p>
            <p><span className="text-[#f59e0b]">-</span> Fullscreen mode requires reimplementing scroll/copy-paste</p>
            <p><span className="text-[#f59e0b]">-</span> Claude Code uses native terminal features (simpler)</p>
          </div>
        </div>

        {/* Terminal UI Framework */}
        <div className="bg-[#1e1e1e] rounded-xl p-5 border border-[#333]">
          <h3 className="font-semibold text-[#e6edf3] mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#a78bfa]" />
            Open TUI - Terminal Framework
          </h3>
          <div className="space-y-2 text-sm text-[#8b949e]">
            <p><span className="text-[#e6edf3]">Language:</span> Zig (low-level performance)</p>
            <p><span className="text-[#e6edf3]">Bindings:</span> SolidJS (Open Code uses this)</p>
            <p><span className="text-[#e6edf3]">Features:</span> Layout engine, mouse clicks, compositing, opacity</p>
            <p><span className="text-[#e6edf3]">Why:</span> Claude Code's Ink framework is limited, hit ceiling</p>
            <p><span className="text-[#e6edf3]">Creator:</span> Sebastian (funded by Anomaly team)</p>
          </div>
        </div>

        {/* Business Model */}
        <div className="bg-[#1e1e1e] rounded-xl p-5 border border-[#333]">
          <h3 className="font-semibold text-[#e6edf3] mb-3 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-[#3fb950]" />
            Business Model
          </h3>
          <div className="space-y-2 text-sm text-[#8b949e]">
            <p><span className="text-[#e6edf3]">Philosophy:</span> "Double miracle business" - need viral product AND enterprise upsell</p>
            <p><span className="text-[#e6edf3]">Free tier:</span> All individual developers (30-50M target)</p>
            <p><span className="text-[#e6edf3]">Paid tier:</span> Enterprise control plane</p>
            <p className="pl-4">- Centralized API key management</p>
            <p className="pl-4">- SSO integration</p>
            <p className="pl-4">- Budget limits per developer</p>
            <p className="pl-4">- Usage analytics</p>
          </div>
        </div>

        {/* Anthropic Block */}
        <div className="bg-[#1e1e1e] rounded-xl p-5 border border-[#333]">
          <h3 className="font-semibold text-[#e6edf3] mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#f87171]" />
            Anthropic Block Incident
          </h3>
          <div className="space-y-2 text-sm text-[#8b949e]">
            <p><span className="text-[#e6edf3]">What happened:</span> Anthropic tried to block Max subscription usage with Open Code</p>
            <p><span className="text-[#e6edf3]">Why:</span> Max is funnel to enterprise - they want users in Claude Code ecosystem</p>
            <p><span className="text-[#e6edf3]">Reality:</span> Open source community found workarounds in 15-20 minutes</p>
            <p><span className="text-[#e6edf3]">Legality:</span> Both sides legal - company can block, user can work around</p>
            <p><span className="text-[#e6edf3]">Response:</span> Partnered with GitHub, OpenAI, GitLab for official support</p>
          </div>
        </div>

        {/* Model Preferences */}
        <div className="bg-[#1e1e1e] rounded-xl p-5 border border-[#333]">
          <h3 className="font-semibold text-[#e6edf3] mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#f59e0b]" />
            Dax's Model Workflow
          </h3>
          <div className="space-y-2 text-sm text-[#8b949e]">
            <p><span className="text-[#e6edf3]">Primary:</span> Claude Opus 4.5 - polished, low errors</p>
            <p><span className="text-[#e6edf3]">Experimenting:</span> GPT 5.2 Codex - needs speed improvements</p>
            <p><span className="text-[#e6edf3]">Style:</span> One agent at a time usually, parallel with Codex (slow)</p>
            <p><span className="text-[#e6edf3]">Prediction:</span> 2026 will be the year of open source models</p>
            <p><span className="text-[#e6edf3]">Cost note:</span> Host spent $500 in 2 weeks on Opus 4.5 API</p>
          </div>
        </div>

        {/* Future Roadmap */}
        <div className="bg-[#1e1e1e] rounded-xl p-5 border border-[#333]">
          <h3 className="font-semibold text-[#e6edf3] mb-3 flex items-center gap-2">
            <Rocket className="w-4 h-4 text-[#58a6ff]" />
            Open Code Roadmap
          </h3>
          <div className="space-y-2 text-sm text-[#8b949e]">
            <p><span className="text-[#3fb950]">Coming:</span> Review screen - see all changes in session, give feedback</p>
            <p><span className="text-[#3fb950]">Building:</span> Desktop app (not an editor, focused on prompt/review loop)</p>
            <p><span className="text-[#3fb950]">Future:</span> Mobile app, better editor integrations</p>
            <p><span className="text-[#3fb950]">SDK:</span> Already has ton of usage, needs polish</p>
            <p><span className="text-[#3fb950]">Agents:</span> Orchestration across git worktrees, remote sandboxes</p>
          </div>
        </div>
      </div>

      {/* Advice for Junior Devs */}
      <div className="bg-[#252525] rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-bold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-[#3fb950]" />
          Advice for Junior Developers
        </h2>
        <div className="space-y-3 text-sm text-[#8b949e]">
          <p className="text-[#e6edf3]">"Being a good programmer is still extremely valuable"</p>
          <ul className="space-y-2 pl-4">
            <li>- AI tutors make learning easier than ever before</li>
            <li>- Code quality matters MORE now - AI mimics your patterns</li>
            <li>- Clean file structure helps the agent find things (it does glob on filesystem)</li>
            <li>- Inconsistent old code gets replicated - motivated Dax to clean up</li>
            <li>- Type coverage, strict typing, conventions guide AI output</li>
          </ul>
        </div>
      </div>

      {/* Quotable */}
      <div className="bg-[#1a1a1a] rounded-xl p-6 border border-[#333]">
        <h2 className="text-sm font-semibold text-[#6e7681] uppercase tracking-wider mb-4">Notable Quotes</h2>
        <div className="space-y-4">
          <blockquote className="border-l-2 border-[#58a6ff] pl-4 italic text-[#8b949e]">
            "I feel like I invented a skateboard and I'm like okay at using it and then someone else dude who does like all this crazy stuff that I didn't even know was possible."
            <span className="block text-xs text-[#6e7681] mt-1 not-italic">- Dax on user creativity with Open Code</span>
          </blockquote>
          <blockquote className="border-l-2 border-[#a78bfa] pl-4 italic text-[#8b949e]">
            "How is it possible like a company like Anthropic for example with a massive evaluation managed to ship a worst experience on a terminal than you guys?"
            <span className="block text-xs text-[#6e7681] mt-1 not-italic">- Nuno on Claude Code's terminal UI</span>
          </blockquote>
          <blockquote className="border-l-2 border-[#3fb950] pl-4 italic text-[#8b949e]">
            "The better [your codebase is] organized, the better [AI] can find stuff... when I started using coding agents, it actually had the opposite effect for me. It motivated me to clean up my codebase."
            <span className="block text-xs text-[#6e7681] mt-1 not-italic">- Dax on code quality</span>
          </blockquote>
        </div>
      </div>

      {/* About Anomaly */}
      <div className="bg-[#1e1e1e] rounded-xl p-5 border border-[#333]">
        <h3 className="font-semibold text-[#e6edf3] mb-3">About Anomaly / Open Code</h3>
        <div className="grid grid-cols-2 gap-4 text-sm text-[#8b949e]">
          <div>
            <p><span className="text-[#6e7681]">Company:</span> Anomaly (been around a long time)</p>
            <p><span className="text-[#6e7681]">Team size:</span> ~10 people</p>
            <p><span className="text-[#6e7681]">Users:</span> 1 million+ active</p>
          </div>
          <div>
            <p><span className="text-[#6e7681]">Open Code Zen:</span> Optional hosted service with all models</p>
            <p><span className="text-[#6e7681]">Open Code Black:</span> Subscription plan experiment (rolling out slowly)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
