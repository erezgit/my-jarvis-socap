"use client";

import {
  GitBranch,
  Key,
  Eye,
  Shield,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import {
  researchSummary,
  safetyAssessment,
  worktreeCreationFlow,
  jarvisOnMainCodeLocations,
  jarvisOnMainRisks,
  jarvisOnMainSteps,
  allOnMainDecision,
} from "../data/jarvis-on-main-data";

export default function JarvisOnMainTab() {
  return (
    <div className="space-y-6">
      {/* DECISION BANNER - Everything on Main */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-[#3fb950]/20 rounded-lg">
            <CheckCircle2 className="w-6 h-6 text-[#3fb950]" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold text-[#3fb950]">{allOnMainDecision.title}</h2>
              <span className="text-xs px-3 py-1 rounded-full bg-[#3fb950]/20 text-[#3fb950] font-medium">
                DECIDED • Jan 15, 2026
              </span>
            </div>
            <p className="text-sm text-[#8b949e] mb-4">{allOnMainDecision.subtitle}</p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-[#1e1e1e] rounded-lg p-3">
                <h3 className="text-xs font-medium text-[#58a6ff] mb-2">Implementation</h3>
                <div className="space-y-1 text-xs text-[#8b949e]">
                  <div><span className="text-[#3fb950]">Jarvis:</span> {allOnMainDecision.implementation.jarvis}</div>
                  <div><span className="text-[#3fb950]">Agents:</span> {allOnMainDecision.implementation.agents}</div>
                  <div><span className="text-[#3fb950]">skip_worktree:</span> {allOnMainDecision.implementation.skipWorktree}</div>
                </div>
              </div>
              <div className="bg-[#1e1e1e] rounded-lg p-3">
                <h3 className="text-xs font-medium text-[#f0883e] mb-2">Rationale</h3>
                <div className="space-y-1">
                  {allOnMainDecision.rationale.map((reason, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-[#8b949e]">
                      <span className="text-[#f0883e]">•</span>
                      {reason}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-[#f0883e]/10 rounded-lg p-3">
              <div className="flex items-center gap-2 text-xs">
                <Key className="w-4 h-4 text-[#f0883e]" />
                <span className="text-[#f0883e] font-medium">Key Decision:</span>
                <span className="text-[#e6edf3]">{allOnMainDecision.keyDecision}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Banner */}
      <section className="bg-[#58a6ff]/10 rounded-xl p-6 border border-[#58a6ff]/30">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-[#58a6ff]/20 rounded-lg">
            <GitBranch className="w-6 h-6 text-[#58a6ff]" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold text-[#58a6ff]">{researchSummary.title}</h2>
              <span className="text-xs px-3 py-1 rounded-full bg-[#3fb950]/20 text-[#3fb950] font-medium">
                {researchSummary.verdict} • Confidence: {researchSummary.confidenceScore}
              </span>
            </div>
            <p className="text-sm text-[#8b949e] mb-3">{researchSummary.subtitle}</p>
            <div className="bg-[#1e1e1e] rounded-lg p-3">
              <div className="flex items-center gap-2 text-xs">
                <Key className="w-4 h-4 text-[#f0883e]" />
                <span className="text-[#f0883e] font-medium">Key Insight:</span>
                <span className="text-[#e6edf3]">{researchSummary.keyInsight}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Assessment */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Safety Assessment</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className={`text-2xl font-bold ${
                safetyAssessment.score.startsWith('7') ? 'text-[#f0883e]' :
                safetyAssessment.score.startsWith('8') || safetyAssessment.score.startsWith('9') ? 'text-[#3fb950]' :
                'text-[#f85149]'
              }`}>
                {safetyAssessment.score}
              </div>
              <div>
                <div className="text-sm font-medium text-[#e6edf3]">{safetyAssessment.verdict}</div>
                <div className="text-xs text-[#6e7681]">Implementation feasibility score</div>
              </div>
            </div>
            <div>
              <h3 className="text-sm text-[#f0883e] mb-2">Required Conditions:</h3>
              <div className="space-y-1">
                {safetyAssessment.conditions.map((condition, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                    <AlertTriangle className="w-3 h-3 text-[#f0883e]" />
                    {condition}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm text-[#3fb950] mb-2">Benefits:</h3>
              <div className="space-y-1">
                {safetyAssessment.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                    <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                    {benefit}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[#58a6ff]/10 rounded-lg p-3">
              <div className="flex items-start gap-2 text-xs">
                <Eye className="w-4 h-4 text-[#58a6ff] mt-0.5" />
                <div>
                  <span className="text-[#58a6ff] font-medium">Key Finding: </span>
                  <span className="text-[#e6edf3]">{safetyAssessment.keyFinding}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Worktrees Are Created */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Worktree Creation Flow</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Understanding the exact code path helps identify where to make changes.
        </p>
        <div className="space-y-3">
          {worktreeCreationFlow.map((item) => (
            <div key={item.step} className="flex items-center gap-4 bg-[#252525] rounded-lg p-4">
              <div className="w-8 h-8 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold text-sm">
                {item.step}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <code className="text-sm font-mono text-[#58a6ff]">{item.action}</code>
                  <span className="text-xs text-[#6e7681] bg-[#1e1e1e] px-2 py-1 rounded">{item.file}</span>
                </div>
                <div className="text-xs text-[#8b949e] mt-1">{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Code Locations */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Code Locations Requiring Changes</h2>
        <div className="space-y-4">
          {jarvisOnMainCodeLocations.map((loc) => (
            <div
              key={loc.file}
              className="bg-[#252525] rounded-lg p-4 border-l-4"
              style={{ borderColor: loc.color }}
            >
              <div className="flex items-center justify-between mb-2">
                <code className="text-sm font-mono" style={{ color: loc.color }}>{loc.file}</code>
                <span
                  className="text-xs px-2 py-1 rounded"
                  style={{ backgroundColor: `${loc.color}20`, color: loc.color }}
                >
                  {loc.priority}
                </span>
              </div>
              <div className="text-sm text-[#e6edf3] mb-2">{loc.component}</div>
              <div className="text-xs text-[#6e7681] mb-3">{loc.purpose}</div>
              <div className="flex flex-wrap gap-2 mb-3">
                {loc.keyFunctions.map((fn) => (
                  <code key={fn} className="text-xs bg-[#1e1e1e] px-2 py-1 rounded text-[#8b949e]">{fn}</code>
                ))}
              </div>
              <div className="text-xs text-[#3fb950] bg-[#3fb950]/10 p-2 rounded">
                <strong>Change needed:</strong> {loc.changes}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Risks and Mitigations */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Risks & Mitigations</h2>
        <div className="space-y-4">
          {jarvisOnMainRisks.map((risk) => (
            <div
              key={risk.risk}
              className="bg-[#252525] rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" style={{ color: risk.color }} />
                  <span className="text-sm font-medium text-[#e6edf3]">{risk.risk}</span>
                </div>
                <span
                  className="text-xs px-2 py-1 rounded"
                  style={{ backgroundColor: `${risk.color}20`, color: risk.color }}
                >
                  {risk.severity}
                </span>
              </div>
              <p className="text-xs text-[#8b949e] mb-2">{risk.description}</p>
              <div className="text-xs text-[#3fb950] bg-[#3fb950]/10 p-2 rounded flex items-start gap-2">
                <Shield className="w-3 h-3 mt-0.5 flex-shrink-0" />
                <span><strong>Mitigation:</strong> {risk.mitigation}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Implementation Steps */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Step-by-Step Implementation</h2>
        <div className="space-y-6">
          {jarvisOnMainSteps.map((step) => (
            <div key={step.step} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
                  style={{ backgroundColor: `${step.color}20`, color: step.color }}
                >
                  {step.step}
                </div>
                <div>
                  <div className="text-sm font-medium text-[#e6edf3]">{step.title}</div>
                  <code className="text-xs text-[#6e7681]">{step.file}</code>
                </div>
              </div>
              <pre className="text-xs text-[#8b949e] font-mono bg-[#1e1e1e] p-3 rounded overflow-x-auto">
                {step.code}
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* Key Insight Box */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-[#3fb950]/20 rounded-lg">
            <Key className="w-5 h-5 text-[#3fb950]" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#3fb950] mb-2">Key Technical Insight</h3>
            <p className="text-sm text-[#8b949e]">
              The <code className="text-[#58a6ff]">container_ref</code> field in the workspace database model is the critical piece.
              It stores the path where the agent runs. Currently it stores the worktree path, but it could just as easily store
              the main repository path. The agent executor doesn&apos;t care where the path points - it just uses it as <code className="text-[#58a6ff]">current_dir</code>.
            </p>
            <div className="mt-3 p-3 bg-[#1e1e1e] rounded font-mono text-xs text-[#8b949e]">
              <div className="text-[#6e7681]">// From container.rs - this is all the executor sees:</div>
              <div className="text-[#58a6ff]">fn workspace_to_current_dir(&self, workspace: &Workspace) -&gt; PathBuf {'{'}</div>
              <div className="text-[#e6edf3] ml-4">PathBuf::from(workspace.container_ref.clone().unwrap_or_default())</div>
              <div className="text-[#58a6ff]">{'}'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Conclusion</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
            <h3 className="text-sm font-medium text-[#3fb950] mb-2">This IS Feasible</h3>
            <ul className="space-y-2 text-xs text-[#8b949e]">
              <li>• VK architecture supports it - just need to skip worktree creation</li>
              <li>• Changes are localized to 3-4 files</li>
              <li>• Agent executors don&apos;t need modification</li>
              <li>• Can be implemented as opt-in flag</li>
            </ul>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
            <h3 className="text-sm font-medium text-[#f0883e] mb-2">Cautions</h3>
            <ul className="space-y-2 text-xs text-[#8b949e]">
              <li>• Must prevent parallel sessions on main</li>
              <li>• Need rollback strategy for bad changes</li>
              <li>• Consider git stash workflow for safety</li>
              <li>• Test thoroughly before production use</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
