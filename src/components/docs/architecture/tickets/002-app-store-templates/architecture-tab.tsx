"use client";

import { FolderTree, GitBranch, Server, ArrowRight } from "lucide-react";

export default function ArchitectureTab() {
  return (
    <div className="space-y-6">
      {/* Repository Structure */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <FolderTree className="w-5 h-5 text-[#f59e0b]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Repository Structure</h2>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Dev App */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-3">my-jarvis-app (Dev)</h3>
            <p className="text-xs text-[#6e7681] mb-3">Erez's personal dashboard - stays unchanged</p>
            <pre className="text-xs text-[#8b949e] font-mono bg-[#1a1a1a] p-3 rounded overflow-x-auto">
{`my-jarvis-app/
├── src/
│   ├── components/
│   │   └── docs/
│   │       ├── memory/
│   │       └── architecture/
│   ├── pages/
│   └── App.tsx
├── package.json
└── vite.config.ts`}
            </pre>
          </div>

          {/* App Store */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f59e0b] mb-3">my-jarvis-app-store (Templates)</h3>
            <p className="text-xs text-[#6e7681] mb-3">All user templates in one repo</p>
            <pre className="text-xs text-[#8b949e] font-mono bg-[#1a1a1a] p-3 rounded overflow-x-auto">
{`my-jarvis-app-store/
├── templates/
│   ├── basic/           # First template
│   │   ├── src/
│   │   ├── package.json
│   │   └── vite.config.ts
│   ├── therapist/       # Future
│   ├── engineer/        # Future
│   └── store-manager/   # Future
└── README.md`}
            </pre>
          </div>
        </div>
      </section>

      {/* GitHub Repos */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <GitBranch className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">GitHub Repositories</h2>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-4 bg-[#252525] rounded-lg p-4">
            <div className="w-3 h-3 rounded-full bg-[#a78bfa]" />
            <div className="flex-1">
              <div className="text-sm text-[#e6edf3]">my-jarvis-app</div>
              <div className="text-xs text-[#6e7681]">github.com/erezgit/my-jarvis-app</div>
            </div>
            <span className="text-xs px-2 py-1 rounded bg-[#a78bfa]/20 text-[#a78bfa]">Dev Only</span>
          </div>

          <div className="flex items-center gap-4 bg-[#252525] rounded-lg p-4">
            <div className="w-3 h-3 rounded-full bg-[#f59e0b]" />
            <div className="flex-1">
              <div className="text-sm text-[#e6edf3]">my-jarvis-app-store</div>
              <div className="text-xs text-[#6e7681]">github.com/erezgit/my-jarvis-app-store</div>
            </div>
            <span className="text-xs px-2 py-1 rounded bg-[#f59e0b]/20 text-[#f59e0b]">Templates</span>
          </div>
        </div>
      </section>

      {/* Deployment Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Server className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Deployment Flow</h2>
        </div>

        <div className="bg-[#252525] rounded-lg p-6">
          <div className="flex items-center justify-between text-sm">
            <div className="text-center">
              <div className="w-16 h-16 rounded-lg bg-[#f59e0b]/20 flex items-center justify-center mb-2 mx-auto">
                <FolderTree className="w-8 h-8 text-[#f59e0b]" />
              </div>
              <div className="text-[#e6edf3]">App Store</div>
              <div className="text-xs text-[#6e7681]">templates/basic/</div>
            </div>

            <ArrowRight className="w-6 h-6 text-[#6e7681]" />

            <div className="text-center">
              <div className="w-16 h-16 rounded-lg bg-[#58a6ff]/20 flex items-center justify-center mb-2 mx-auto">
                <GitBranch className="w-8 h-8 text-[#58a6ff]" />
              </div>
              <div className="text-[#e6edf3]">Clone/Copy</div>
              <div className="text-xs text-[#6e7681]">to user's instance</div>
            </div>

            <ArrowRight className="w-6 h-6 text-[#6e7681]" />

            <div className="text-center">
              <div className="w-16 h-16 rounded-lg bg-[#3fb950]/20 flex items-center justify-center mb-2 mx-auto">
                <Server className="w-8 h-8 text-[#3fb950]" />
              </div>
              <div className="text-[#e6edf3]">Fly.io</div>
              <div className="text-xs text-[#6e7681]">/data/app/</div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4">
          <h3 className="text-sm font-medium text-[#3fb950] mb-2">Current Target: erez.dev</h3>
          <p className="text-xs text-[#8b949e]">
            For immediate testing, we'll deploy the basic template to erez.dev (Fly.io).
            This replaces the current my-jarvis-app content with the light-themed user template.
          </p>
        </div>
      </section>

      {/* Basic Template Specs */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-5 h-5 rounded bg-[#f59e0b] flex items-center justify-center text-xs font-bold text-black">B</div>
          <h2 className="text-lg font-semibold text-[#e6edf3]">Basic Template Specifications</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3">Theme</h3>
            <ul className="text-xs text-[#8b949e] space-y-2">
              <li className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-[#f8f9fa] border border-[#333]" />
                <span>Light background (#f8f9fa or similar)</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-[#1a1a1a]" />
                <span>Dark text for readability</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-[#e5e7eb]" />
                <span>Light gray accents (match my-jarvis-web)</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">Pages to Include</h3>
            <ul className="text-xs text-[#8b949e] space-y-2">
              <li>• Welcome / Home page</li>
              <li>• About My Jarvis</li>
              <li>• Getting Started guide</li>
              <li>• Simple file/note viewer (optional)</li>
            </ul>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#f59e0b] mb-3">Layout</h3>
            <ul className="text-xs text-[#8b949e] space-y-2">
              <li>• Thin sidebar with icons (same as current)</li>
              <li>• Main content area</li>
              <li>• Optional: split view for file list + detail</li>
            </ul>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-3">To Remove</h3>
            <ul className="text-xs text-[#8b949e] space-y-2">
              <li>• Memory page (dev-specific)</li>
              <li>• Architecture tickets (dev-specific)</li>
              <li>• Agent orchestration (dev-specific)</li>
              <li>• Dark theme colors</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
