"use client";

import {
  Server,
  Zap,
  FileCode,
  Eye,
  ArrowRight,
  ArrowDown,
  CheckCircle2,
  Code,
  DollarSign,
  AlertTriangle,
} from "lucide-react";
import { implementationSteps, keyInsights, machineLifecycle, costComparison } from "./data/react-preview-data";

export default function ReactPreviewTab() {
  return (
    <div className="space-y-6">
      {/* KEY INSIGHT: Not Lovable/Bolt */}
      <section className="bg-[#f59e0b]/10 rounded-xl p-6 border border-[#f59e0b]/30">
        <h2 className="text-lg font-semibold text-[#f59e0b] mb-4">My Jarvis ≠ Lovable/Bolt</h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-[#f85149]/10 rounded-lg p-4 border border-[#f85149]/20">
            <div className="text-sm font-medium text-[#f85149] mb-3">❌ Lovable/Bolt Model</div>
            <div className="space-y-2">
              {keyInsights.notLovableBolt.filter((_, i) => i % 2 === 0).map((item, i) => (
                <div key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                  <span className="text-[#f85149]">•</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#3fb950]/10 rounded-lg p-4 border border-[#3fb950]/20">
            <div className="text-sm font-medium text-[#3fb950] mb-3">✓ My Jarvis Model</div>
            <div className="space-y-2">
              {keyInsights.notLovableBolt.filter((_, i) => i % 2 === 1).map((item, i) => (
                <div key={i} className="text-xs text-[#e6edf3] flex items-start gap-2">
                  <span className="text-[#3fb950]">•</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-[#252525] rounded-lg p-4 text-center">
          <p className="text-sm text-[#f59e0b]">
            &quot;Jarvis controls a personal dashboard for each user. The user does knowledge work. Jarvis updates the UI to display results.&quot;
          </p>
        </div>
      </section>

      {/* Cost Comparison: E2B vs Fly */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-[#3fb950]" />
          Why Fly.io, Not E2B
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#f85149]/10 rounded-lg p-4 border border-[#f85149]/20">
            <div className="text-sm font-medium text-[#f85149] mb-2">{costComparison.e2b.name}</div>
            <div className="text-2xl font-bold text-[#f85149] mb-1">{costComparison.e2b.alwaysOn}</div>
            <div className="text-xs text-[#6e7681] mb-2">{costComparison.e2b.hourlyRate}</div>
            <div className="text-xs text-[#8b949e]">{costComparison.e2b.note}</div>
          </div>
          <div className="bg-[#3fb950]/10 rounded-lg p-4 border border-[#3fb950]/20">
            <div className="text-sm font-medium text-[#3fb950] mb-2">{costComparison.fly.name}</div>
            <div className="text-2xl font-bold text-[#3fb950] mb-1">{costComparison.fly.alwaysOn}</div>
            <div className="text-xs text-[#6e7681] mb-2">{costComparison.fly.hourlyRate}</div>
            <div className="text-xs text-[#8b949e]">{costComparison.fly.note}</div>
          </div>
        </div>
      </section>

      {/* Key Insight: Code Control */}
      <section className="bg-[#1e1e1e] rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Key Insight: Jarvis Controls Code, Not Browser</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          The My Jarvis App is not a fixed product - it&apos;s a <span className="text-[#f59e0b] font-medium">living canvas</span> that Jarvis modifies in real-time based on user needs.
        </p>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-sm font-medium text-[#f85149] mb-2">NOT This (Browser Automation)</div>
            <div className="space-y-2 text-xs text-[#6e7681]">
              <div>- Click element X</div>
              <div>- Fill form field Y</div>
              <div>- Navigate to page Z</div>
              <div className="text-[#f85149]">Complex, fragile, unnecessary</div>
            </div>
          </div>
          <div className="bg-[#3fb950]/10 rounded-lg p-4">
            <div className="text-sm font-medium text-[#3fb950] mb-2">THIS (Code Control)</div>
            <div className="space-y-2 text-xs text-[#8b949e]">
              <div>- Edit React component - Vite hot reloads</div>
              <div>- Create new page - Router adds it</div>
              <div>- Browser reflects code instantly</div>
              <div className="text-[#3fb950]">Direct, simple, powerful</div>
            </div>
          </div>
        </div>
        <div className="bg-[#252525] rounded-lg p-4">
          <div className="text-sm font-medium text-[#e6edf3] mb-2">The Innovation</div>
          <p className="text-xs text-[#8b949e]">
            User says &quot;research E2B pricing&quot; - Jarvis does research, writes a results page - user sees it instantly.
            Each user&apos;s My Jarvis App becomes unique over time based on their work.
            <span className="block mt-2 text-[#f59e0b]">The app IS the interface between Jarvis and user.</span>
          </p>
        </div>
      </section>

      {/* Machine Lifecycle */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Machine Lifecycle</h2>
        <div className="space-y-2">
          {machineLifecycle.map((item, i) => (
            <div key={i} className="flex items-center gap-4 bg-[#252525] rounded-lg p-3">
              <div className="w-6 h-6 rounded-full bg-[#58a6ff]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#58a6ff] font-bold text-xs">{i + 1}</span>
              </div>
              <div className="flex-1 flex items-center gap-4">
                <span className="text-sm text-[#e6edf3] w-32">{item.state}</span>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <span className="text-sm text-[#8b949e]">{item.action}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Implementation Steps */}
      <section className="bg-[#1e1e1e] rounded-xl p-6 border border-[#a78bfa]/30">
        <h2 className="text-lg font-semibold text-[#a78bfa] mb-2">Implementation Steps (with code examples)</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          The exact pattern Lovable uses with Fly.io. Single machine, two ports, Vite HMR in iframe.
        </p>

        <div className="space-y-4">
          {implementationSteps.map((step) => (
            <div key={step.step} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#3fb950]/20 flex items-center justify-center">
                  <span className="text-[#3fb950] font-bold text-sm">{step.step}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{step.title}</h3>
                  <p className="text-xs text-[#8b949e] mb-3">{step.description}</p>
                  <div className="bg-[#1e1e1e] rounded-lg p-3 font-mono text-xs text-[#58a6ff] overflow-x-auto">
                    <pre className="whitespace-pre-wrap">{step.codeExample}</pre>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Visual Flow Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">How It All Connects</h2>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <div className="bg-[#252525] rounded-lg p-4 text-center">
            <FileCode className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
            <div className="text-xs text-[#a78bfa]">Agent writes file</div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#3fb950]/10 rounded-lg p-4 text-center">
            <Zap className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
            <div className="text-xs text-[#3fb950]">Vite detects change</div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#58a6ff]/10 rounded-lg p-4 text-center">
            <Code className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-xs text-[#58a6ff]">HMR sends update</div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#f59e0b]/10 rounded-lg p-4 text-center">
            <Eye className="w-6 h-6 text-[#f59e0b] mx-auto mb-2" />
            <div className="text-xs text-[#f59e0b]">iframe shows change</div>
            <div className="text-xs text-[#6e7681]">&lt;100ms</div>
          </div>
        </div>
      </section>

      {/* Why This Works + Next Steps */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-semibold text-[#3fb950] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Why This Pattern Works
            </h3>
            <div className="space-y-2">
              {keyInsights.whyThisWorks.map((point, i) => (
                <div key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                  <span className="text-[#3fb950]">-</span>
                  {point}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#58a6ff] mb-3 flex items-center gap-2">
              <Server className="w-4 h-4" />
              Fly.io Advantage
            </h3>
            <div className="space-y-2">
              {keyInsights.flyIoAdvantage.map((point, i) => (
                <div key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                  <span className="text-[#58a6ff]">-</span>
                  {point}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="bg-[#1e1e1e] rounded-xl p-6 border border-[#f59e0b]/30">
        <h2 className="text-lg font-semibold text-[#f59e0b] mb-4">Implementation Next Steps</h2>
        <div className="grid grid-cols-2 gap-4">
          {keyInsights.nextSteps.map((step, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-3 flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#f59e0b]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#f59e0b] font-bold text-xs">{i + 1}</span>
              </div>
              <span className="text-xs text-[#8b949e]">{step}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
