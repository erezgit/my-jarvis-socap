"use client";

import { Award, Zap, Box, ArrowRight, Check, Target, Layers, Rocket } from "lucide-react";
import { recommendation, useCases } from "./data";

const iconMap: { [key: string]: React.ElementType } = {
  Zap,
  Rocket,
  GitBranch: ArrowRight,
  Cloud: Layers,
  GraduationCap: Target,
  Users: Layers,
  Eye: Check,
  Github: ArrowRight,
};

export default function RecommendationTab() {
  return (
    <div className="space-y-6">
      {/* Primary Recommendation */}
      <section className="bg-gradient-to-r from-[#f59e0b]/20 to-[#f97316]/20 rounded-xl p-6 border border-[#f59e0b]/30">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-[#f59e0b]/30 flex items-center justify-center">
            <Award className="w-6 h-6 text-[#f59e0b]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#e6edf3]">Primary Recommendation: {recommendation.primary}</h2>
            <p className="text-sm text-[#f59e0b]">Best foundation for autonomous AI company operation</p>
          </div>
        </div>

        <div className="space-y-3">
          {recommendation.reasoning.map((reason, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-[#3fb950] mt-0.5 flex-shrink-0" />
              <p className="text-sm text-[#8b949e]">{reason}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Secondary Recommendation */}
      <section className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#f97316]">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-10 rounded-lg bg-[#f97316]/20 flex items-center justify-center">
            <Box className="w-5 h-5 text-[#f97316]" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#e6edf3]">Secondary: {recommendation.secondary}</h3>
            <p className="text-sm text-[#6e7681]">For specialized agents and production-grade features</p>
          </div>
        </div>
        <p className="text-sm text-[#8b949e]">
          Add ccswarm when you need specialized agent roles (Frontend, Backend, DevOps, QA), session persistence with 93% token reduction,
          self-reflection capabilities, or security scanning. It complements CC Mirror&apos;s lightweight orchestration with enterprise features.
        </p>
      </section>

      {/* Implementation Path */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Rocket className="w-5 h-5 text-[#f59e0b]" />
          Recommended Implementation Path
        </h3>

        <div className="space-y-4">
          {recommendation.implementationPath.map((phase, idx) => (
            <div key={idx} className="relative">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#252525] flex items-center justify-center text-[#f59e0b] font-bold flex-shrink-0">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-2">{phase.phase}: {phase.title}</h4>
                  <ul className="space-y-1">
                    {phase.tasks.map((task, taskIdx) => (
                      <li key={taskIdx} className="flex items-center gap-2 text-xs text-[#8b949e]">
                        <ArrowRight className="w-3 h-3 text-[#6e7681]" />
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {idx < recommendation.implementationPath.length - 1 && (
                <div className="absolute left-5 top-12 bottom-0 w-px bg-[#333]" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Use Case Recommendations */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-[#f59e0b]" />
          Use Case Recommendations
        </h3>

        <div className="grid grid-cols-2 gap-4">
          {useCases.map((useCase, idx) => {
            const Icon = iconMap[useCase.icon] || Zap;
            const colorMap: { [key: string]: string } = {
              "CC Mirror": "#f59e0b",
              "ccswarm": "#f97316",
              "Code Conductor": "#3b82f6",
              "Agentrooms": "#8b5cf6",
            };
            const color = colorMap[useCase.recommendation] || "#f59e0b";

            return (
              <div key={idx} className="bg-[#252525] rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-4 h-4" style={{ color }} />
                  <h4 className="text-sm font-medium text-[#e6edf3]">{useCase.scenario}</h4>
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: `${color}20`, color }}>
                    {useCase.recommendation}
                  </span>
                </div>
                <p className="text-xs text-[#6e7681]">{useCase.reason}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Combination Strategy */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#f59e0b]" />
          Combination Strategy: Best of All Worlds
        </h3>

        <div className="bg-[#252525] rounded-lg p-4 mb-4">
          <p className="text-sm text-[#8b949e] mb-4">
            These tools are not mutually exclusive. Here&apos;s how to combine them for maximum capability:
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#f59e0b]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#f59e0b] text-xs font-bold">1</span>
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#e6edf3]">Vibe Kanban + CC Mirror</h4>
                <p className="text-xs text-[#6e7681]">Use Vibe Kanban for visual task management and code review. Use CC Mirror&apos;s Conductor pattern for actual multi-agent orchestration behind the scenes.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#f97316]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#f97316] text-xs font-bold">2</span>
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#e6edf3]">ccswarm for Specialized Work</h4>
                <p className="text-xs text-[#6e7681]">When tasks need specific expertise (Frontend, Backend, DevOps), delegate to ccswarm&apos;s specialized agents with their session persistence and quality review.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#3b82f6]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#3b82f6] text-xs font-bold">3</span>
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#e6edf3]">Code Conductor for GitHub Automation</h4>
                <p className="text-xs text-[#6e7681]">Feed completed work into GitHub via Code Conductor for automatic PR creation and merge. Agents claim issues autonomously.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#8b5cf6]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#8b5cf6] text-xs font-bold">4</span>
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#e6edf3]">Agentrooms for Distributed Execution</h4>
                <p className="text-xs text-[#6e7681]">Scale to multiple machines by coordinating CC Mirror instances across local and remote agents via Agentrooms.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Verdict */}
      <section className="bg-gradient-to-r from-[#3fb950]/10 to-[#10b981]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <h3 className="text-lg font-semibold text-[#3fb950] mb-4">Final Verdict</h3>
        <div className="space-y-4 text-sm text-[#8b949e]">
          <p>
            <strong className="text-[#e6edf3]">For the autonomous AI company vision:</strong> Start with CC Mirror as your foundation.
            It provides the purest form of Claude Code multi-agent orchestration with zero overhead, using native features that Anthropic
            built but disabled. The &quot;Conductor&quot; pattern with task dependency graphs perfectly matches the autonomous operation model.
          </p>
          <p>
            <strong className="text-[#e6edf3]">As you scale:</strong> Add ccswarm for specialized agent roles and enterprise features like
            security scanning and session persistence. Consider Code Conductor for GitHub automation and Agentrooms if you need distributed
            execution across multiple machines.
          </p>
          <p>
            <strong className="text-[#e6edf3]">The key insight:</strong> CC Mirror exposes what&apos;s already inside Claude Code - a complete,
            battle-tested orchestration system. Rather than adding layers of abstraction, it unlocks native capability. This makes it the
            most stable and lowest-maintenance choice for long-term autonomous operation.
          </p>
        </div>
      </section>
    </div>
  );
}
