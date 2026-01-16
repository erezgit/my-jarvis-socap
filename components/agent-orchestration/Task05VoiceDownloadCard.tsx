'use client';

import { useState } from 'react';

// TASK: 05-voice-download
// Add download button to Voice History page to save files to Downloads folder

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'working';
const agentName = 'Voice DL';
const task = 'Add download to Voice History';

const steps = [
  { icon: '✓', text: 'Read current Voice History' },
  { icon: '✓', text: 'Add download button/icon' },
  { icon: '✓', text: 'Add download API endpoint' },
  { icon: '✓', text: 'Test & verify download' },
  { icon: '→', text: 'Commit changes' },
];

const currentStatus = 'Committing changes to main branch...';

const log: Array<{time: string, text: string}> = [
  { time: '00:01', text: 'Read Voice History page structure' },
  { time: '00:01', text: 'Read stream API route' },
  { time: '00:02', text: 'Planning: download icon + endpoint' },
  { time: '00:03', text: 'Added "Save" column header to table' },
  { time: '00:03', text: 'Added download icon with SVG to each row' },
  { time: '00:04', text: 'Created /api/voice-files/download/route.ts' },
  { time: '00:04', text: 'Uses Content-Disposition: attachment header' },
  { time: '00:05', text: 'Verified all changes are complete' },
];
// ======================================

export function Task05VoiceDownloadCard() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="cursor-pointer hover:bg-[#222] transition-colors"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="grid grid-cols-[70px_100px_180px_1fr_1fr] gap-3 px-4 py-3 items-start">
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${statusColors[status]}`} />
          <span className="text-xs text-gray-400 capitalize">{status}</span>
        </div>
        <div className="text-white font-medium text-sm">{agentName}</div>
        <div className="text-gray-300 text-sm">{task}</div>
        <div className="space-y-0.5">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
              <span className={step.icon === '✓' ? 'text-green-400' : step.icon === '→' ? 'text-yellow-400' : 'text-gray-500'}>
                {step.icon}
              </span>
              <span className={step.icon === '✓' ? 'text-gray-400' : step.icon === '→' ? 'text-white' : 'text-gray-500'}>
                {step.text}
              </span>
            </div>
          ))}
        </div>
        <div className="text-sm text-gray-300 leading-relaxed">{currentStatus}</div>
      </div>
      {expanded && log.length > 0 && (
        <div className="px-4 pb-3 border-t border-[#333] bg-[#1a1a1a]">
          <div className="pt-3 space-y-1 text-xs font-mono max-h-48 overflow-y-auto">
            {log.map((entry, i) => (
              <div key={i} className="text-gray-400">
                <span className="text-gray-600">[{entry.time}]</span>{' '}
                <span className="text-green-400">{entry.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
