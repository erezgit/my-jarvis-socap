"use client";

import { ArrowRight, CheckCircle2, Clock, Target, Zap } from "lucide-react";
import { recommendations } from "./data";

export default function RecommendationsTab() {
  return (
    <div className="space-y-6">
      {/* Intro */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Recommendations</h2>
        <p className="text-sm text-[#8b949e]">
          Based on our research and current infrastructure, here&apos;s the recommended evolution path
          for agent orchestration. Start simple, add complexity as needed.
        </p>
      </section>

      {/* Evolution Path */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Evolution Path</h2>

        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <div
              key={rec.phase}
              className="bg-[#252525] rounded-lg p-4"
              style={{ borderLeft: `4px solid ${rec.color}` }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${rec.color}20` }}
                >
                  <span className="text-sm font-bold" style={{ color: rec.color }}>
                    {index + 1}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-[#6e7681]">{rec.phase}</span>
                    {index === 0 && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[#3fb950]/20 text-[#3fb950]">
                        Current
                      </span>
                    )}
                    {index === 1 && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[#58a6ff]/20 text-[#58a6ff]">
                        Done!
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-semibold text-[#e6edf3] mb-1">{rec.approach}</h3>
                  <p className="text-xs text-[#8b949e]">{rec.reason}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Immediate Actions */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4 flex items-center gap-2">
          <Target className="w-5 h-5" />
          What to Do Now
        </h2>

        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-[#e6edf3] font-medium">Use parallel agents for independent features</p>
              <p className="text-xs text-[#8b949e]">
                Each feature gets its own ticket, own agent, own worktree. Merge when done.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-[#e6edf3] font-medium">Update agent cards for visibility</p>
              <p className="text-xs text-[#8b949e]">
                Agents should update their card file frequently so dashboard shows live progress.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-[#e6edf3] font-medium">Use follow-up API for guidance</p>
              <p className="text-xs text-[#8b949e]">
                When agent gets stuck or needs correction, send follow-up instead of restarting.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-[#e6edf3] font-medium">Add notification curl to agent instructions</p>
              <p className="text-xs text-[#8b949e]">
                Agents notify Jarvis session when complete - enables event-driven flow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Future Considerations */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#a78bfa]" />
          Future Considerations
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Phase Specialists</h3>
            <p className="text-xs text-[#8b949e] mb-2">
              Build specialized prompts for Discovery, Architecture, Implementation, Testing agents.
            </p>
            <p className="text-xs text-[#6e7681]">
              When: After validating parallel features work well
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Lead Agent Planning</h3>
            <p className="text-xs text-[#8b949e] mb-2">
              Have a lead agent create detailed plans before dispatching workers.
            </p>
            <p className="text-xs text-[#6e7681]">
              When: Need parallel sub-tasks within a single feature
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Reflection Loop</h3>
            <p className="text-xs text-[#8b949e] mb-2">
              Add critic agent to review and iterate on outputs before accepting.
            </p>
            <p className="text-xs text-[#6e7681]">
              When: Quality issues arise in agent outputs
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Shared Context Store</h3>
            <p className="text-xs text-[#8b949e] mb-2">
              Persistent memory across agents for project-level knowledge.
            </p>
            <p className="text-xs text-[#6e7681]">
              When: Context handoff becomes a bottleneck
            </p>
          </div>
        </div>
      </section>

      {/* Trade-off Summary */}
      <section className="bg-[#f0883e]/10 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Trade-off Reality Check
        </h2>

        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="text-2xl">💰</div>
            <div>
              <p className="text-sm text-[#e6edf3] font-medium">Token Cost</p>
              <p className="text-xs text-[#8b949e]">
                Multi-agent = ~15x more tokens than single agent. Use for high-value tasks only.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="text-2xl">🔄</div>
            <div>
              <p className="text-sm text-[#e6edf3] font-medium">Coordination Overhead</p>
              <p className="text-xs text-[#8b949e]">
                More agents = more coordination. Start with isolated parallel, add coordination as needed.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="text-2xl">🎯</div>
            <div>
              <p className="text-sm text-[#e6edf3] font-medium">Context Loss</p>
              <p className="text-xs text-[#8b949e]">
                Handoffs between agents lose context. Roadmap documents help but don&apos;t fully solve.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="text-2xl">🐛</div>
            <div>
              <p className="text-sm text-[#e6edf3] font-medium">Debugging Difficulty</p>
              <p className="text-xs text-[#8b949e]">
                Multi-agent failures are harder to debug. Self-updating cards help with visibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Box */}
      <section className="bg-[#58a6ff]/10 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">TL;DR</h2>
        <div className="space-y-2 text-sm text-[#e6edf3]">
          <p>
            <strong>Now:</strong> Use parallel agents (Design B) with self-updating cards and follow-up API.
          </p>
          <p>
            <strong>Next:</strong> Add phase specialization when we need deeper expertise per phase.
          </p>
          <p>
            <strong>Later:</strong> Build hybrid orchestrator when we need parallel sub-tasks within features.
          </p>
          <p className="text-xs text-[#8b949e] mt-3">
            We already have the infrastructure. The bottleneck is defining specialized prompts and
            validating patterns work for our use cases.
          </p>
        </div>
      </section>
    </div>
  );
}
