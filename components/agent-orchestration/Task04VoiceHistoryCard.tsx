'use client';

import { useState } from 'react';

// TASK: 04-voice-history
// Create Voice History page to show last 10 voice messages with playable audio

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Voice';
const task = 'Voice History page';

const steps = [
  { icon: '✓', text: 'Create /voice-history page' },
  { icon: '✓', text: 'Create /api/voice-files endpoint' },
  { icon: '✓', text: 'Create /api/voice-files/stream endpoint' },
  { icon: '✓', text: 'Add audio players to table' },
  { icon: '✓', text: 'Auto-refresh every 5s' },
];

const currentStatus = 'Complete! Voice History page at /voice-history shows last 10 voice files with message previews, timestamps, and playable audio bars.';

const log: Array<{time: string, text: string}> = [
  { time: '19:17', text: 'Created voice-history/page.tsx with table layout' },
  { time: '19:17', text: 'Created api/voice-files/route.ts to list mp3 files' },
  { time: '19:17', text: 'Created api/voice-files/stream/route.ts for audio streaming' },
  { time: '19:17', text: 'Added filename parsing to extract message preview' },
  { time: '19:17', text: 'Added 5-second auto-refresh interval' },
  { time: '19:18', text: 'Page complete and merged to main' },
];
// ======================================

export function Task04VoiceHistoryCard() {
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
