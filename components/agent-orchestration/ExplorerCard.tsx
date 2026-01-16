// AGENT: explorer
// This file is edited directly by the Explorer agent to update status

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
const task = 'Claude Code background agents';

// Agent adds entries to this log array as they work
const log: Array<{time: string, text: string}> = [
  { time: '15:42:00', text: 'Starting: Background agents research (10 searches)' },
  { time: '15:42:15', text: 'Search 1: run_in_background param for Bash & Task tools. Ctrl+B to background running tasks. /bashes command to manage.' },
  { time: '15:42:35', text: 'Search 2: v2.0.64 async agents can wake main agent. Subagents continue after main completes. True orchestration workflows.' },
  { time: '15:42:55', text: 'Search 3: Parallel patterns - git worktrees for isolation, context isolation per subagent, pipeline vs parallel modes.' },
  { time: '15:43:15', text: 'Search 4: Git worktrees key for parallel agents. /fork and /tasks commands proposed. Tools: Claude Squad, Vibe Kanban, CCPM.' },
  { time: '15:43:35', text: 'Search 5: Agent SDK - define subagents via code, .claude/agents/*.md, or /agents command. Built-in general-purpose subagent.' },
  { time: '15:43:55', text: 'Search 6: CC Mirror exposes builtin orchestrator. Claude-Flow for swarms. Fan-Out, Pipeline, Map-Reduce patterns.' },
  { time: '15:44:15', text: 'Search 7: Background process mgmt: Ctrl+B, K to kill, /bashes status. Real-time log monitoring. Circuit breaker patterns.' },
  { time: '15:44:35', text: 'Search 8: Conductor pattern: task JSON + blockedBy/blocks deps. Programmatic Tool Calling for code-based orchestration.' },
  { time: '15:44:55', text: 'Search 9: Sessions persist to ~/.claude/projects/. Resume with -r or --resume. Subagents retain full history on resume.' },
  { time: '15:45:15', text: 'Search 10: Lifecycle hooks: Stop, SubagentStop, SessionEnd. KillShell bug can crash CC. 30-day cleanup period.' },
  { time: '15:45:30', text: '✅ DONE: 10 searches completed. Key findings documented above.' },
];
// ======================================

export function ExplorerCard() {
  return (
    <div className="bg-[#1e1e1e] border border-[#333] rounded-lg p-6 w-80 min-h-[300px] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">Explorer</h3>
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
