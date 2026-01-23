// Task Queue - Shows upcoming tasks for agents
// Left column in Mission Control

interface QueuedTask {
  id: string;
  icon: string;
  title: string;
  agent?: 'Atlas' | 'Nova' | 'Echo' | 'Bolt' | 'Luna' | 'Frost';
}

// ====== EDIT THIS SECTION TO UPDATE QUEUE ======
const queuedTasks: QueuedTask[] = [
  { id: '255', icon: '🎯', title: 'Task Queue UI Component', agent: 'Nova' },
  { id: '256', icon: '🔄', title: 'Agent Loop Timer (20s)', agent: 'Nova' },
  { id: '257', icon: '📊', title: 'Process Visualization', agent: 'Atlas' },
  { id: '258', icon: '🧠', title: 'Human-on-Loop Mode', agent: 'Nova' },
  { id: '259', icon: '📝', title: 'Roadmap Sync to Queue', agent: 'Luna' },
];
// ================================================

export function TaskQueue() {
  return (
    <div className="h-full flex flex-col bg-[#1a1a1a] rounded-xl border border-[#2a2a2a] overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#2a2a2a]">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
          Up Next
        </h2>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {queuedTasks.map((task, index) => (
          <div
            key={task.id}
            className={`
              flex items-center gap-3 px-3 py-2.5 rounded-lg
              ${index === 0
                ? 'bg-[#252525] border border-[#3a3a3a]'
                : 'bg-[#1e1e1e] border border-transparent hover:border-[#333]'
              }
              transition-colors cursor-pointer
            `}
          >
            {/* Icon */}
            <span className="text-lg flex-shrink-0">{task.icon}</span>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                {index === 0 && (
                  <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">
                    Next
                  </span>
                )}
              </div>
              <p className={`text-sm truncate ${index === 0 ? 'text-white font-medium' : 'text-gray-300'}`}>
                {task.title}
              </p>
              {task.agent && (
                <p className="text-xs text-gray-500 mt-0.5">
                  → {task.agent}
                </p>
              )}
            </div>

            {/* Task ID */}
            <span className="text-xs text-gray-600 font-mono">
              #{task.id}
            </span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-4 py-2 border-t border-[#2a2a2a] bg-[#161616]">
        <p className="text-xs text-gray-600 text-center">
          {queuedTasks.length} tasks queued
        </p>
      </div>
    </div>
  );
}
