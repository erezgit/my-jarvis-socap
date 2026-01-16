// AGENT: researcher
// This file is edited directly by the Researcher agent to update status

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

const statusLabels = {
  idle: 'Idle',
  working: 'Working',
  done: 'Done',
  error: 'Error',
};

// ====== AGENT EDITS THIS SECTION ======
const status = 'done';
const task = 'Claude Code UI alternatives';

// Agent adds entries to this log array as they work
const log: Array<{time: string, text: string}> = [
  { time: '10:15:01', text: 'Starting research on Claude Code UI alternatives...' },
  { time: '10:15:12', text: 'Search 1: Found Aider, Cline, Cursor, Open WebUI, Amp as top alternatives' },
  { time: '10:15:28', text: 'Search 2: GUI wrappers - Claudia/Opcode, CloudCLI, Claude Canvas' },
  { time: '10:15:41', text: 'Search 3: Official desktop app supports Mac/Win/Linux with worktrees' },
  { time: '10:15:55', text: 'Search 4: Official VS Code extension with inline diffs, plan review' },
  { time: '10:16:08', text: 'Search 5: Open source - CloudCLI, opcode, claude-code-webui, Claudia' },
  { time: '10:16:22', text: 'Search 6: Chrome extension in beta, browser automation, no Firefox yet' },
  { time: '10:16:35', text: 'Search 7: Self-hosted UIs - claude-ui (Nuxt), anthropic-gui, Open WebUI' },
  { time: '10:16:48', text: 'Search 8: Docker options - ClaudeBox, official Docker sandbox, devcontainers' },
  { time: '10:17:01', text: 'Search 9: TUI tools - OpenCode (free, 75+ LLMs), Crustly (Rust), Crystal' },
  { time: '10:17:14', text: 'Search 10: 2026 comparison - OpenCode leads open source, Claude Code best for complex tasks' },
  { time: '10:17:20', text: 'Research complete! Found 15+ UI alternatives across all categories.' },
];
// ======================================

export function ResearcherCard() {
  return (
    <div className="bg-[#1e1e1e] border border-[#333] rounded-lg p-6 w-80 min-h-[300px] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">Researcher</h3>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${statusColors[status as keyof typeof statusColors]}`} />
          <span className="text-sm text-gray-400">{statusLabels[status as keyof typeof statusLabels]}</span>
        </div>
      </div>

      {task && (
        <div className="mb-3">
          <p className="text-sm text-gray-500">Task:</p>
          <p className="text-sm text-gray-300">{task}</p>
        </div>
      )}

      {/* Live Log Feed */}
      <div className="flex-1 overflow-y-auto">
        <p className="text-sm text-gray-500 mb-2">Log:</p>
        <div className="space-y-1 text-xs font-mono">
          {log.length === 0 ? (
            <p className="text-gray-600 italic">Waiting to start...</p>
          ) : (
            log.map((entry, i) => (
              <div key={i} className="text-gray-400">
                <span className="text-gray-600">[{entry.time}]</span>{' '}
                <span className="text-green-400">{entry.text}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
