"use client";

import { Check, X, Scale } from "lucide-react";
import { featureComparison, questionsAnswered } from "./data";

export default function ComparisonTab() {
  return (
    <div className="space-y-6">
      {/* Feature Comparison Table */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Scale className="w-5 h-5 text-[#f59e0b]" />
          Feature Comparison Matrix
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-3 px-2 text-[#6e7681] font-medium">Feature</th>
                <th className="text-center py-3 px-2 text-[#f59e0b] font-medium">CC Mirror</th>
                <th className="text-center py-3 px-2 text-[#f97316] font-medium">ccswarm</th>
                <th className="text-center py-3 px-2 text-[#3b82f6] font-medium">Code Conductor</th>
                <th className="text-center py-3 px-2 text-[#8b5cf6] font-medium">Agentrooms</th>
              </tr>
            </thead>
            <tbody>
              {featureComparison.map((row, idx) => (
                <tr key={idx} className="border-b border-[#252525] hover:bg-[#252525]/50 transition-colors">
                  <td className="py-3 px-2 text-[#e6edf3]">{row.feature}</td>
                  <td className="text-center py-3 px-2">
                    {row.ccMirror ? (
                      <Check className="w-5 h-5 text-[#3fb950] mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-[#6e7681] mx-auto" />
                    )}
                  </td>
                  <td className="text-center py-3 px-2">
                    {row.ccswarm ? (
                      <Check className="w-5 h-5 text-[#3fb950] mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-[#6e7681] mx-auto" />
                    )}
                  </td>
                  <td className="text-center py-3 px-2">
                    {row.codeConductor ? (
                      <Check className="w-5 h-5 text-[#3fb950] mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-[#6e7681] mx-auto" />
                    )}
                  </td>
                  <td className="text-center py-3 px-2">
                    {row.agentrooms ? (
                      <Check className="w-5 h-5 text-[#3fb950] mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-[#6e7681] mx-auto" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Summary Scores */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Feature Count Summary</h3>
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 text-center border-t-4 border-[#f59e0b]">
            <div className="text-3xl font-bold text-[#f59e0b]">
              {featureComparison.filter(f => f.ccMirror).length}
            </div>
            <div className="text-sm text-[#6e7681]">CC Mirror</div>
            <div className="text-xs text-[#8b949e] mt-1">of {featureComparison.length} features</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 text-center border-t-4 border-[#f97316]">
            <div className="text-3xl font-bold text-[#f97316]">
              {featureComparison.filter(f => f.ccswarm).length}
            </div>
            <div className="text-sm text-[#6e7681]">ccswarm</div>
            <div className="text-xs text-[#8b949e] mt-1">of {featureComparison.length} features</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 text-center border-t-4 border-[#3b82f6]">
            <div className="text-3xl font-bold text-[#3b82f6]">
              {featureComparison.filter(f => f.codeConductor).length}
            </div>
            <div className="text-sm text-[#6e7681]">Code Conductor</div>
            <div className="text-xs text-[#8b949e] mt-1">of {featureComparison.length} features</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 text-center border-t-4 border-[#8b5cf6]">
            <div className="text-3xl font-bold text-[#8b5cf6]">
              {featureComparison.filter(f => f.agentrooms).length}
            </div>
            <div className="text-sm text-[#6e7681]">Agentrooms</div>
            <div className="text-xs text-[#8b949e] mt-1">of {featureComparison.length} features</div>
          </div>
        </div>
      </section>

      {/* Unique Strengths */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Unique Strengths</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f59e0b]">
            <h4 className="text-sm font-medium text-[#f59e0b] mb-2">CC Mirror</h4>
            <p className="text-xs text-[#8b949e]">
              <strong className="text-[#e6edf3]">Zero Dependencies:</strong> Uses native Claude Code features without external tools.
              The only tool that exposes Anthropic&apos;s hidden built-in orchestration.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f97316]">
            <h4 className="text-sm font-medium text-[#f97316] mb-2">ccswarm</h4>
            <p className="text-xs text-[#8b949e]">
              <strong className="text-[#e6edf3]">Self-Reflection:</strong> Only tool with agents that autonomously analyze
              their own performance and propose improvements via democratic consensus.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3b82f6]">
            <h4 className="text-sm font-medium text-[#3b82f6] mb-2">Code Conductor</h4>
            <p className="text-xs text-[#8b949e]">
              <strong className="text-[#e6edf3]">GitHub-Native:</strong> Only tool where agents autonomously claim issues,
              create PRs, and merge without human intervention.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#8b5cf6]">
            <h4 className="text-sm font-medium text-[#8b5cf6] mb-2">Agentrooms</h4>
            <p className="text-xs text-[#8b949e]">
              <strong className="text-[#e6edf3]">Remote Agents:</strong> Only tool supporting coordination of Claude Code
              instances across multiple physical machines.
            </p>
          </div>
        </div>
      </section>

      {/* All Questions Answered */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Questions Answered</h3>
        <div className="space-y-4">
          {questionsAnswered.map((qa, idx) => (
            <div key={idx} className="bg-[#252525] rounded-lg p-4">
              <h4 className="text-sm font-medium text-[#f59e0b] mb-2">{qa.question}</h4>
              <p className="text-xs text-[#8b949e]">{qa.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Decision Matrix */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Decision Matrix: When to Choose Each</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-3 px-2 text-[#6e7681] font-medium">Criteria</th>
                <th className="text-center py-3 px-2 text-[#6e7681] font-medium">Winner</th>
                <th className="text-left py-3 px-2 text-[#6e7681] font-medium">Why</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#252525]">
                <td className="py-3 px-2 text-[#e6edf3]">Simplest Setup</td>
                <td className="text-center py-3 px-2 text-[#f59e0b]">CC Mirror</td>
                <td className="py-3 px-2 text-[#8b949e]">Single npx command, uses existing Claude Code</td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-3 px-2 text-[#e6edf3]">Most Features</td>
                <td className="text-center py-3 px-2 text-[#f97316]">ccswarm</td>
                <td className="py-3 px-2 text-[#8b949e]">Self-reflection, security, session persistence, specialized agents</td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-3 px-2 text-[#e6edf3]">GitHub Teams</td>
                <td className="text-center py-3 px-2 text-[#3b82f6]">Code Conductor</td>
                <td className="py-3 px-2 text-[#8b949e]">Native issues/PRs as task management</td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-3 px-2 text-[#e6edf3]">Visual UI</td>
                <td className="text-center py-3 px-2 text-[#8b5cf6]">Agentrooms</td>
                <td className="py-3 px-2 text-[#8b949e]">Desktop app with visual workspace</td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-3 px-2 text-[#e6edf3]">Distributed Setup</td>
                <td className="text-center py-3 px-2 text-[#8b5cf6]">Agentrooms</td>
                <td className="py-3 px-2 text-[#8b949e]">Only remote agent support</td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-3 px-2 text-[#e6edf3]">Production Ready</td>
                <td className="text-center py-3 px-2 text-[#f97316]">ccswarm</td>
                <td className="py-3 px-2 text-[#8b949e]">87.5% test coverage, error resilience, audit trails</td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-3 px-2 text-[#e6edf3]">Minimal Overhead</td>
                <td className="text-center py-3 px-2 text-[#f59e0b]">CC Mirror</td>
                <td className="py-3 px-2 text-[#8b949e]">Zero external dependencies, native Claude Code</td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-3 px-2 text-[#e6edf3]">Autonomous Operation</td>
                <td className="text-center py-3 px-2 text-[#3b82f6]">Code Conductor</td>
                <td className="py-3 px-2 text-[#8b949e]">Agents work without human intervention</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
