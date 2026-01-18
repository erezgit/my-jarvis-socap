import { GitBranch, GitFork, FolderTree, AlertTriangle, CheckCircle, XCircle } from "lucide-react";

export default function WorktreesTab() {
  return (
    <div className="space-y-8">
      {/* Intro Section */}
      <div className="bg-[#252525] rounded-xl p-6 border border-[#333]">
        <h2 className="text-xl font-bold text-[#e6edf3] mb-4 flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-[#a78bfa]" />
          Understanding Git Worktrees
        </h2>
        <p className="text-[#8b949e] leading-relaxed">
          Git worktrees allow you to have <span className="text-[#58a6ff] font-medium">multiple working directories</span> from
          the same repository, each on a different branch. This is how Vibe Kanban enables parallel agent work.
        </p>
      </div>

      {/* Traditional Git vs Worktrees Diagram */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Traditional Git */}
        <div className="bg-[#252525] rounded-xl p-6 border border-[#333]">
          <h3 className="text-lg font-bold text-[#e6edf3] mb-4">Traditional Git Workflow</h3>
          <div className="bg-[#1a1a1a] rounded-lg p-4">
            <svg viewBox="0 0 300 200" className="w-full h-auto">
              {/* Single folder */}
              <rect x="75" y="20" width="150" height="60" rx="8" fill="#2d333b" stroke="#444" strokeWidth="2"/>
              <text x="150" y="45" textAnchor="middle" fill="#e6edf3" fontSize="12" fontWeight="bold">📁 /my-project</text>
              <text x="150" y="65" textAnchor="middle" fill="#6e7681" fontSize="10">One folder</text>

              {/* Arrow down */}
              <path d="M150 80 L150 100" stroke="#6e7681" strokeWidth="2" markerEnd="url(#arrowhead)"/>

              {/* Branches - stacked (only one active) */}
              <rect x="50" y="110" width="80" height="35" rx="6" fill="#238636" stroke="#3fb950" strokeWidth="2"/>
              <text x="90" y="132" textAnchor="middle" fill="#fff" fontSize="11">main ✓</text>

              <rect x="140" y="110" width="80" height="35" rx="6" fill="#2d333b" stroke="#444" strokeWidth="2" strokeDasharray="4"/>
              <text x="180" y="132" textAnchor="middle" fill="#6e7681" fontSize="11">feature</text>

              {/* Note */}
              <text x="150" y="170" textAnchor="middle" fill="#f0883e" fontSize="10">⚠️ Only ONE branch active at a time</text>
              <text x="150" y="185" textAnchor="middle" fill="#6e7681" fontSize="9">Must &apos;git checkout&apos; to switch</text>

              {/* Arrow marker definition */}
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#6e7681"/>
                </marker>
              </defs>
            </svg>
          </div>
        </div>

        {/* Git Worktrees */}
        <div className="bg-[#252525] rounded-xl p-6 border border-[#a78bfa]/30">
          <h3 className="text-lg font-bold text-[#a78bfa] mb-4">Git Worktrees</h3>
          <div className="bg-[#1a1a1a] rounded-lg p-4">
            <svg viewBox="0 0 300 200" className="w-full h-auto">
              {/* Repository in center */}
              <ellipse cx="150" cy="30" rx="60" ry="20" fill="#2d333b" stroke="#a78bfa" strokeWidth="2"/>
              <text x="150" y="35" textAnchor="middle" fill="#a78bfa" fontSize="11" fontWeight="bold">.git repository</text>

              {/* Arrows to multiple folders */}
              <path d="M100 45 L60 80" stroke="#a78bfa" strokeWidth="2"/>
              <path d="M150 50 L150 80" stroke="#a78bfa" strokeWidth="2"/>
              <path d="M200 45 L240 80" stroke="#a78bfa" strokeWidth="2"/>

              {/* Multiple folders - all active */}
              <rect x="10" y="85" width="100" height="50" rx="6" fill="#238636" stroke="#3fb950" strokeWidth="2"/>
              <text x="60" y="105" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">📁 /main</text>
              <text x="60" y="120" textAnchor="middle" fill="#fff" fontSize="9">main branch</text>

              <rect x="120" y="85" width="100" height="50" rx="6" fill="#1f6feb" stroke="#58a6ff" strokeWidth="2"/>
              <text x="170" y="105" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">📁 /worktree-1</text>
              <text x="170" y="120" textAnchor="middle" fill="#fff" fontSize="9">vk/task-123</text>

              <rect x="190" y="85" width="100" height="50" rx="6" fill="#1f6feb" stroke="#58a6ff" strokeWidth="2"/>
              <text x="240" y="105" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">📁 /worktree-2</text>
              <text x="240" y="120" textAnchor="middle" fill="#fff" fontSize="9">vk/task-456</text>

              {/* Note */}
              <text x="150" y="160" textAnchor="middle" fill="#3fb950" fontSize="10">✓ ALL branches active simultaneously</text>
              <text x="150" y="175" textAnchor="middle" fill="#6e7681" fontSize="9">Each folder = separate working directory</text>
              <text x="150" y="190" textAnchor="middle" fill="#6e7681" fontSize="9">Agents work in parallel!</text>
            </svg>
          </div>
        </div>
      </div>

      {/* VK Agent Dispatch Flow */}
      <div className="bg-[#252525] rounded-xl p-6 border border-[#333]">
        <h3 className="text-lg font-bold text-[#e6edf3] mb-4 flex items-center gap-2">
          <GitFork className="w-5 h-5 text-[#58a6ff]" />
          How Vibe Kanban Dispatches an Agent
        </h3>

        <div className="bg-[#1a1a1a] rounded-lg p-6">
          <svg viewBox="0 0 700 280" className="w-full h-auto">
            {/* Step 1 - Create Branch */}
            <rect x="10" y="20" width="150" height="80" rx="8" fill="#2d333b" stroke="#58a6ff" strokeWidth="2"/>
            <text x="85" y="45" textAnchor="middle" fill="#58a6ff" fontSize="11" fontWeight="bold">Step 1</text>
            <text x="85" y="65" textAnchor="middle" fill="#e6edf3" fontSize="10">Create Branch</text>
            <text x="85" y="85" textAnchor="middle" fill="#6e7681" fontSize="9">vk/1234-task-name</text>

            {/* Arrow */}
            <path d="M165 60 L195 60" stroke="#6e7681" strokeWidth="2" markerEnd="url(#arrowhead2)"/>

            {/* Step 2 - Create Worktree */}
            <rect x="200" y="20" width="150" height="80" rx="8" fill="#2d333b" stroke="#a78bfa" strokeWidth="2"/>
            <text x="275" y="45" textAnchor="middle" fill="#a78bfa" fontSize="11" fontWeight="bold">Step 2</text>
            <text x="275" y="65" textAnchor="middle" fill="#e6edf3" fontSize="10">Create Worktree</text>
            <text x="275" y="85" textAnchor="middle" fill="#6e7681" fontSize="9">/tmp/vk-worktrees/1234</text>

            {/* Arrow */}
            <path d="M355 60 L385 60" stroke="#6e7681" strokeWidth="2" markerEnd="url(#arrowhead2)"/>

            {/* Step 3 - Agent Works */}
            <rect x="390" y="20" width="150" height="80" rx="8" fill="#2d333b" stroke="#3fb950" strokeWidth="2"/>
            <text x="465" y="45" textAnchor="middle" fill="#3fb950" fontSize="11" fontWeight="bold">Step 3</text>
            <text x="465" y="65" textAnchor="middle" fill="#e6edf3" fontSize="10">Agent Works</text>
            <text x="465" y="85" textAnchor="middle" fill="#6e7681" fontSize="9">Edits, commits to branch</text>

            {/* Arrow */}
            <path d="M545 60 L575 60" stroke="#6e7681" strokeWidth="2" markerEnd="url(#arrowhead2)"/>

            {/* Step 4 - Merge */}
            <rect x="580" y="20" width="110" height="80" rx="8" fill="#2d333b" stroke="#f0883e" strokeWidth="2"/>
            <text x="635" y="45" textAnchor="middle" fill="#f0883e" fontSize="11" fontWeight="bold">Step 4</text>
            <text x="635" y="65" textAnchor="middle" fill="#e6edf3" fontSize="10">Merge</text>
            <text x="635" y="85" textAnchor="middle" fill="#6e7681" fontSize="9">→ main</text>

            {/* Visual representation below */}
            <text x="350" y="130" textAnchor="middle" fill="#6e7681" fontSize="10">Visual: What the worktree contains</text>

            {/* Worktree folder structure */}
            <rect x="100" y="150" width="500" height="110" rx="8" fill="#1e1e1e" stroke="#444" strokeWidth="1"/>
            <text x="120" y="175" fill="#a78bfa" fontSize="11" fontWeight="bold">📁 /tmp/vk-worktrees/1234/</text>

            {/* Files that ARE there */}
            <text x="140" y="200" fill="#3fb950" fontSize="10">✓ .claude/</text>
            <text x="260" y="200" fill="#3fb950" fontSize="10">✓ vibe-kanban/</text>
            <text x="400" y="200" fill="#3fb950" fontSize="10">✓ CLAUDE.md</text>

            {/* Files that are NOT there */}
            <text x="140" y="225" fill="#f85149" fontSize="10">✗ my-jarvis/</text>
            <text x="300" y="225" fill="#6e7681" fontSize="9">(gitignored - NOT in worktree!)</text>

            {/* Arrow marker definition */}
            <defs>
              <marker id="arrowhead2" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#6e7681"/>
              </marker>
            </defs>
          </svg>
        </div>
      </div>

      {/* The Problem - Why Agents Failed */}
      <div className="bg-[#f85149]/10 rounded-xl p-6 border border-[#f85149]/30">
        <h3 className="text-lg font-bold text-[#f85149] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Why Our Agents Failed (Jan 17, 2026)
        </h3>

        <div className="space-y-4">
          <div className="bg-[#1a1a1a] rounded-lg p-4">
            <p className="text-[#e6edf3] font-medium mb-2">Root Cause:</p>
            <p className="text-[#8b949e]">
              The <code className="bg-[#2d333b] px-2 py-0.5 rounded text-[#f0883e]">my-jarvis/</code> folder is listed
              in <code className="bg-[#2d333b] px-2 py-0.5 rounded text-[#f0883e]">.gitignore</code>
            </p>
          </div>

          <div className="bg-[#1a1a1a] rounded-lg p-4">
            <p className="text-[#e6edf3] font-medium mb-2">What This Means:</p>
            <ul className="space-y-2 text-[#8b949e]">
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
                <span>Worktrees only contain files <strong className="text-[#e6edf3]">tracked by git</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
                <span>Gitignored files/folders are <strong className="text-[#e6edf3]">completely absent</strong> from worktrees</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
                <span>Agents couldn&apos;t see my-jarvis-app, my-jarvis-web-vk, or my-jarvis-agent-vk</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
                <span>They literally had no code to work on!</span>
              </li>
            </ul>
          </div>

          {/* Before/After diagram */}
          <div className="bg-[#1a1a1a] rounded-lg p-4">
            <svg viewBox="0 0 600 160" className="w-full h-auto">
              {/* Main repo */}
              <text x="150" y="20" textAnchor="middle" fill="#e6edf3" fontSize="12" fontWeight="bold">Main Repo (/jarvis)</text>
              <rect x="20" y="30" width="260" height="120" rx="8" fill="#2d333b" stroke="#3fb950" strokeWidth="2"/>
              <text x="40" y="55" fill="#3fb950" fontSize="10">✓ .claude/</text>
              <text x="40" y="75" fill="#3fb950" fontSize="10">✓ vibe-kanban/</text>
              <text x="40" y="95" fill="#3fb950" fontSize="10">✓ CLAUDE.md</text>
              <text x="40" y="115" fill="#f0883e" fontSize="10">📁 my-jarvis/  ← in .gitignore</text>
              <text x="60" y="135" fill="#6e7681" fontSize="9">├── my-jarvis-app/</text>
              <text x="60" y="148" fill="#6e7681" fontSize="9">├── my-jarvis-web-vk/</text>

              {/* Arrow */}
              <path d="M290 90 L320 90" stroke="#6e7681" strokeWidth="2" strokeDasharray="4"/>
              <text x="305" y="80" fill="#6e7681" fontSize="9">worktree</text>
              <text x="305" y="102" fill="#6e7681" fontSize="9">created</text>

              {/* Worktree */}
              <text x="450" y="20" textAnchor="middle" fill="#e6edf3" fontSize="12" fontWeight="bold">Agent Worktree</text>
              <rect x="320" y="30" width="260" height="120" rx="8" fill="#2d333b" stroke="#f85149" strokeWidth="2"/>
              <text x="340" y="55" fill="#3fb950" fontSize="10">✓ .claude/</text>
              <text x="340" y="75" fill="#3fb950" fontSize="10">✓ vibe-kanban/</text>
              <text x="340" y="95" fill="#3fb950" fontSize="10">✓ CLAUDE.md</text>
              <text x="340" y="120" fill="#f85149" fontSize="11" fontWeight="bold">❌ my-jarvis/ MISSING!</text>
              <text x="340" y="140" fill="#6e7681" fontSize="9">Agent can&apos;t access the code</text>
            </svg>
          </div>
        </div>
      </div>

      {/* The Solution - Two Modes */}
      <div className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <h3 className="text-lg font-bold text-[#3fb950] mb-4 flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          The Solution: Direct Mode vs Branch Mode
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Direct Mode */}
          <div className="bg-[#1a1a1a] rounded-lg p-4 border border-[#3fb950]/50">
            <h4 className="text-[#3fb950] font-bold mb-3 flex items-center gap-2">
              <FolderTree className="w-4 h-4" />
              Direct Mode (90% of tasks)
            </h4>
            <ul className="space-y-2 text-[#8b949e] text-sm">
              <li>• Agent works on <strong className="text-[#e6edf3]">main branch directly</strong></li>
              <li>• Given explicit path: <code className="bg-[#2d333b] px-1.5 rounded text-[#58a6ff] text-xs">/Users/.../jarvis</code></li>
              <li>• Changes appear <strong className="text-[#3fb950]">immediately</strong></li>
              <li>• No merge needed</li>
              <li>• Use for: docs, configs, research, quick fixes</li>
            </ul>
          </div>

          {/* Branch Mode */}
          <div className="bg-[#1a1a1a] rounded-lg p-4 border border-[#58a6ff]/50">
            <h4 className="text-[#58a6ff] font-bold mb-3 flex items-center gap-2">
              <GitBranch className="w-4 h-4" />
              Branch Mode (10% of tasks)
            </h4>
            <ul className="space-y-2 text-[#8b949e] text-sm">
              <li>• Agent works in <strong className="text-[#e6edf3]">worktree on vk/ branch</strong></li>
              <li>• For repos that ARE tracked in git</li>
              <li>• Requires merge when done</li>
              <li>• Use for: vibe-kanban code changes</li>
              <li>• <span className="text-[#f0883e]">NOT for my-jarvis/ (gitignored)</span></li>
            </ul>
          </div>
        </div>

        {/* Key Instruction */}
        <div className="mt-4 bg-[#2d333b] rounded-lg p-4">
          <p className="text-[#e6edf3] font-medium mb-2">Key Instruction for Direct Mode Agents:</p>
          <code className="block bg-[#1a1a1a] p-3 rounded text-sm text-[#8b949e]">
            DIRECT MODE - Work on main branch.<br/>
            WORKING DIRECTORY: /Users/erezfern/Workspace/jarvis<br/>
            Work directly in this path, NOT in the VK worktree.
          </code>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-[#252525] rounded-xl p-6 border border-[#333]">
        <h3 className="text-lg font-bold text-[#e6edf3] mb-4">Key Takeaways</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">🌳</div>
            <p className="text-[#e6edf3] font-medium">Worktrees</p>
            <p className="text-[#6e7681] text-sm">Multiple folders, same repo, different branches</p>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">🚫</div>
            <p className="text-[#e6edf3] font-medium">Gitignore</p>
            <p className="text-[#6e7681] text-sm">Ignored files don&apos;t exist in worktrees</p>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">✅</div>
            <p className="text-[#e6edf3] font-medium">Direct Mode</p>
            <p className="text-[#6e7681] text-sm">Tell agents to use main repo path directly</p>
          </div>
        </div>
      </div>
    </div>
  );
}
