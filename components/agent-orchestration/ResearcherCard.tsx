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
const task = 'Researched Next.js 15';
const result = 'Turbopack (default dev server), React 19 support, Server Actions (stable)';
const lastUpdated = '2026-01-16T15:27:00Z';
// ======================================

export function ResearcherCard() {
  return (
    <div className="bg-[#1e1e1e] border border-[#333] rounded-lg p-6 w-72">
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

      {result && (
        <div className="mb-3">
          <p className="text-sm text-gray-500">Result:</p>
          <p className="text-sm text-green-400">{result}</p>
        </div>
      )}

      {lastUpdated && (
        <p className="text-xs text-gray-600 mt-4">
          Updated: {lastUpdated}
        </p>
      )}
    </div>
  );
}
