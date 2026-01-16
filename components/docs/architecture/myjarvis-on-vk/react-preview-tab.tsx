"use client";

import {
  Server,
  Zap,
  FileCode,
  Eye,
  ArrowRight,
  ArrowDown,
  CheckCircle2,
} from "lucide-react";
import { previewOptions } from "./data/react-preview-data";

export default function ReactPreviewTab() {
  return (
    <div className="space-y-6">
      {/* Key Insight */}
      <section className="bg-[#1e1e1e] rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Key Insight: Jarvis Controls Code, Not Browser</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          The My Jarvis App is not a fixed product - it&apos;s a <span className="text-[#f59e0b] font-medium">living canvas</span> that Jarvis modifies in real-time based on user needs.
        </p>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-sm font-medium text-[#f85149] mb-2">NOT This (Browser Automation)</div>
            <div className="space-y-2 text-xs text-[#6e7681]">
              <div>• Click element X</div>
              <div>• Fill form field Y</div>
              <div>• Navigate to page Z</div>
              <div className="text-[#f85149]">Complex, fragile, unnecessary</div>
            </div>
          </div>
          <div className="bg-[#3fb950]/10 rounded-lg p-4">
            <div className="text-sm font-medium text-[#3fb950] mb-2">THIS (Code Control)</div>
            <div className="space-y-2 text-xs text-[#8b949e]">
              <div>• Edit React component → Vite hot reloads</div>
              <div>• Create new page → Router adds it</div>
              <div>• Browser reflects code instantly</div>
              <div className="text-[#3fb950]">Direct, simple, powerful</div>
            </div>
          </div>
        </div>
        <div className="bg-[#252525] rounded-lg p-4">
          <div className="text-sm font-medium text-[#e6edf3] mb-2">The Innovation</div>
          <p className="text-xs text-[#8b949e]">
            User says &quot;add an invoices page&quot; → Jarvis creates the component → it appears instantly.
            User says &quot;make it sortable&quot; → Jarvis edits the code → it updates live.
            Each user&apos;s My Jarvis App becomes unique over time based on their conversations.
            <span className="block mt-2 text-[#f59e0b]">The app IS the conversation output.</span>
          </p>
        </div>
      </section>

      {/* Vision */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">The Vision: Live React Preview</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Instead of file trees and code diffs, show a LIVE React app that updates as agents work.
        </p>
        <div className="bg-[#252525] rounded-xl p-4 border border-[#333]">
          <div className="flex gap-4 h-48">
            <div className="flex-1 bg-[#1e1e1e] rounded-lg p-3">
              <div className="text-xs text-[#58a6ff] mb-2">JARVIS CHAT</div>
              <div className="space-y-2">
                <div className="bg-[#252525] rounded p-2 text-xs text-[#8b949e]">Add a dark mode toggle</div>
                <div className="bg-[#3fb950]/10 rounded p-2 text-xs text-[#3fb950]">Implementing now...</div>
                <div className="h-1 bg-[#252525] rounded">
                  <div className="h-1 bg-[#3fb950] rounded w-3/4"></div>
                </div>
              </div>
            </div>
            <div className="flex-1 bg-[#1e1e1e] rounded-lg p-3">
              <div className="text-xs text-[#a78bfa] mb-2">LIVE PREVIEW</div>
              <div className="bg-[#252525] rounded p-3 h-32 flex flex-col">
                <div className="text-xs text-[#e6edf3] mb-2">MY APP</div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs">🌙</span>
                  <span className="text-xs text-[#3fb950]">Dark Mode: ON</span>
                </div>
                <div className="flex-1 bg-[#1e1e1e] rounded p-2 text-xs text-[#6e7681]">
                  Content renders here...
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Options Comparison */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Options</h2>
        <div className="grid grid-cols-3 gap-4">
          {previewOptions.map((opt) => (
            <div
              key={opt.name}
              className={`bg-[#252525] rounded-lg p-4 border-t-2 ${opt.recommended ? 'ring-1 ring-[#3fb950]/30' : ''}`}
              style={{ borderColor: opt.color }}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium" style={{ color: opt.color }}>{opt.name}</h3>
                {opt.recommended && (
                  <span className="text-xs bg-[#3fb950]/20 text-[#3fb950] px-2 py-0.5 rounded">Recommended</span>
                )}
              </div>
              <div className="mb-3">
                <div className="text-xs text-[#3fb950] mb-1">Pros:</div>
                <div className="space-y-1">
                  {opt.pros.map((pro, i) => (
                    <div key={i} className="text-xs text-[#8b949e] flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                      {pro}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#f85149] mb-1">Cons:</div>
                <div className="space-y-1">
                  {opt.cons.map((con, i) => (
                    <div key={i} className="text-xs text-[#8b949e] flex items-center gap-1">
                      <span className="text-[#f85149]">−</span>
                      {con}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Vite Architecture */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Vite Dev Server Architecture</h2>
        <div className="flex items-center justify-center gap-4">
          <div className="bg-[#252525] rounded-lg p-4 text-center">
            <Server className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
            <div className="text-xs text-[#f0883e]">Rust Backend</div>
            <div className="text-xs text-[#6e7681]">Port 3100</div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <ArrowRight className="w-4 h-4 text-[#6e7681]" />
            <ArrowDown className="w-4 h-4 text-[#6e7681]" />
          </div>
          <div className="bg-[#3fb950]/10 rounded-lg p-4 text-center">
            <Zap className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
            <div className="text-xs text-[#3fb950]">Vite Dev Server</div>
            <div className="text-xs text-[#6e7681]">Port 5173</div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#a78bfa]/10 rounded-lg p-4 text-center">
            <FileCode className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
            <div className="text-xs text-[#a78bfa]">User Workspace</div>
            <div className="text-xs text-[#6e7681]">/workspaces/{'{user_id}'}</div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#58a6ff]/10 rounded-lg p-4 text-center">
            <Eye className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-xs text-[#58a6ff]">HMR</div>
            <div className="text-xs text-[#6e7681]">&lt;100ms reload</div>
          </div>
        </div>
      </section>
    </div>
  );
}
