"use client";

import {
  Database,
  Bot,
  ArrowRight,
  CheckCircle2,
  FileJson,
  Split,
} from "lucide-react";
import { chatStorageArchitecture } from "./data";

export default function ChatStorageTab() {
  return (
    <div className="space-y-6">
      {/* Key Insight Banner */}
      <div className="bg-[#f0883e]/10 rounded-xl p-4">
        <div className="flex items-center gap-3 mb-2">
          <Split className="w-5 h-5 text-[#f0883e]" />
          <h3 className="text-lg font-semibold text-[#f0883e]">Dual Storage Architecture</h3>
        </div>
        <p className="text-sm text-[#e6edf3]">
          {chatStorageArchitecture.keyInsight}
        </p>
      </div>

      {/* Two Storage Systems Side by Side */}
      <div className="grid grid-cols-2 gap-6">
        {/* VK Database Storage */}
        <section className="bg-[#1e1e1e] rounded-xl p-6 border-t-4 border-[#58a6ff]">
          <div className="flex items-center gap-3 mb-4">
            <Database className="w-6 h-6 text-[#58a6ff]" />
            <h2 className="text-lg font-semibold text-[#58a6ff]">{chatStorageArchitecture.vkDatabase.title}</h2>
          </div>
          <p className="text-sm text-[#8b949e] mb-4">
            {chatStorageArchitecture.vkDatabase.description}
          </p>

          <div className="space-y-3">
            <div className="bg-[#252525] rounded-lg p-3">
              <span className="text-xs text-[#6e7681]">Table:</span>
              <code className="text-sm text-[#58a6ff] font-mono ml-2">{chatStorageArchitecture.vkDatabase.table}</code>
            </div>
            <div className="bg-[#252525] rounded-lg p-3">
              <span className="text-xs text-[#6e7681]">Format:</span>
              <code className="text-sm text-[#3fb950] font-mono ml-2">{chatStorageArchitecture.vkDatabase.format}</code>
            </div>
            <div className="bg-[#252525] rounded-lg p-3">
              <span className="text-xs text-[#6e7681] block mb-2">Mechanism:</span>
              <p className="text-xs text-[#e6edf3]">{chatStorageArchitecture.vkDatabase.mechanism}</p>
            </div>
            <div className="bg-[#252525] rounded-lg p-3">
              <span className="text-xs text-[#6e7681] block mb-2">Used For:</span>
              <ul className="space-y-1">
                {chatStorageArchitecture.vkDatabase.usedFor.map((use, i) => (
                  <li key={i} className="text-xs text-[#e6edf3] flex items-center gap-2">
                    <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                    {use}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Claude Code Files */}
        <section className="bg-[#1e1e1e] rounded-xl p-6 border-t-4 border-[#a78bfa]">
          <div className="flex items-center gap-3 mb-4">
            <FileJson className="w-6 h-6 text-[#a78bfa]" />
            <h2 className="text-lg font-semibold text-[#a78bfa]">{chatStorageArchitecture.claudeCodeFiles.title}</h2>
          </div>
          <p className="text-sm text-[#8b949e] mb-4">
            {chatStorageArchitecture.claudeCodeFiles.description}
          </p>

          <div className="space-y-3">
            <div className="bg-[#252525] rounded-lg p-3">
              <span className="text-xs text-[#6e7681]">Location:</span>
              <code className="text-xs text-[#a78bfa] font-mono ml-2 break-all">{chatStorageArchitecture.claudeCodeFiles.location}</code>
            </div>
            <div className="bg-[#252525] rounded-lg p-3">
              <span className="text-xs text-[#6e7681]">Format:</span>
              <code className="text-sm text-[#3fb950] font-mono ml-2">{chatStorageArchitecture.claudeCodeFiles.format}</code>
            </div>
            <div className="bg-[#252525] rounded-lg p-3">
              <span className="text-xs text-[#6e7681] block mb-2">Used For:</span>
              <ul className="space-y-1">
                {chatStorageArchitecture.claudeCodeFiles.usedFor.map((use, i) => (
                  <li key={i} className="text-xs text-[#e6edf3] flex items-center gap-2">
                    <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                    {use}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* Data Flow Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Data Flow Architecture</h2>

        <div className="flex flex-col items-center gap-4">
          {/* Claude Code at center */}
          <div className="bg-[#f0883e]/10 rounded-lg p-4 text-center w-48">
            <Bot className="w-8 h-8 text-[#f0883e] mx-auto mb-2" />
            <div className="text-sm text-[#f0883e] font-medium">Claude Code</div>
            <div className="text-xs text-[#6e7681]">Running with --output-format=stream-json</div>
          </div>

          {/* Two arrows going down */}
          <div className="flex items-center gap-16">
            <div className="flex flex-col items-center">
              <div className="text-xs text-[#6e7681] mb-2">writes to disk</div>
              <ArrowRight className="w-5 h-5 text-[#a78bfa] rotate-90" />
            </div>
            <div className="flex flex-col items-center">
              <div className="text-xs text-[#6e7681] mb-2">stdout stream</div>
              <ArrowRight className="w-5 h-5 text-[#58a6ff] rotate-90" />
            </div>
          </div>

          {/* Two destinations */}
          <div className="flex items-center gap-8">
            <div className="bg-[#a78bfa]/10 rounded-lg p-4 text-center w-48">
              <FileJson className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
              <div className="text-sm text-[#a78bfa]">~/.claude/projects/</div>
              <div className="text-xs text-[#6e7681]">Claude&apos;s own files</div>
            </div>
            <div className="bg-[#58a6ff]/10 rounded-lg p-4 text-center w-48">
              <Database className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
              <div className="text-sm text-[#58a6ff]">VK SQLite DB</div>
              <div className="text-xs text-[#6e7681]">execution_process_logs</div>
            </div>
          </div>

          {/* Usage arrows */}
          <div className="flex items-center gap-8 mt-4">
            <div className="flex flex-col items-center">
              <ArrowRight className="w-5 h-5 text-[#a78bfa] rotate-90" />
              <div className="text-xs text-[#6e7681] mt-2 text-center">
                Claude Code reads<br />for session context
              </div>
            </div>
            <div className="flex flex-col items-center">
              <ArrowRight className="w-5 h-5 text-[#58a6ff] rotate-90" />
              <div className="text-xs text-[#6e7681] mt-2 text-center">
                VK UI reads<br />for chat display
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why This Matters */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Why This Matters for My Jarvis</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]">
            <h3 className="text-sm font-medium text-[#3fb950] mb-2">Chat History</h3>
            <p className="text-xs text-[#8b949e]">
              We get chat persistence for FREE from VK&apos;s database. No need to parse Claude&apos;s files.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#58a6ff]">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Page Reload</h3>
            <p className="text-xs text-[#8b949e]">
              When user reloads page, VK fetches from execution_process_logs table - instant chat restore.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#a78bfa]">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Session Context</h3>
            <p className="text-xs text-[#8b949e]">
              Claude Code maintains its own context via its files - VK doesn&apos;t need to manage this.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
