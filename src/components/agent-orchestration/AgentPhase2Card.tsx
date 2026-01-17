'use client';

import { useState } from 'react';

// AGENT: phase2-212
// This file is edited directly by the agent to update status
// CARD FILE: AgentPhase2Card.tsx

const statusColors = {
  idle: 'bg-gray-500',
  working: 'bg-green-500 animate-pulse',
  done: 'bg-blue-500',
  error: 'bg-red-500',
};

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'done' | 'error' = 'done';
const agentName = 'Phase2';
const task = 'Auth & User Setup';

// Progress steps: Use ✓ for done, → for current, ○ for pending
const steps = [
  { icon: '✓', text: 'Setup Supabase' },
  { icon: '✓', text: 'Create auth hook' },
  { icon: '✓', text: 'Build login gate' },
  { icon: '✓', text: 'User instances table' },
  { icon: '✓', text: 'Test auth flow' },
];

// Current status paragraph - what's happening right now
const currentStatus = 'All Phase 2 auth implementation complete. Created Supabase client, useSupabaseAuth hook, Login page, auth guard in App.tsx, and edge function.';

// Full log for expanded view
const log: Array<{time: string, text: string}> = [
  { time: '19:45', text: 'Started Phase 2 - Auth & User Setup' },
  { time: '19:46', text: 'Exploring VK frontend structure' },
  { time: '19:50', text: 'Installed @supabase/supabase-js' },
  { time: '19:52', text: 'Created lib/supabase.ts and supabase-types.ts' },
  { time: '19:55', text: 'Created useSupabaseAuth hook' },
  { time: '19:58', text: 'Created SupabaseAuthContext' },
  { time: '20:02', text: 'Created Login page with LoadingScreen and ProvisioningPending' },
  { time: '20:06', text: 'Added SupabaseAuthGate to App.tsx' },
  { time: '20:08', text: 'Created get-user-instance edge function' },
  { time: '20:10', text: 'Created .env.example and updated vite-env.d.ts' },
  { time: '20:12', text: 'TypeScript compiles successfully' },
];
// ======================================

export function AgentPhase2Card() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="cursor-pointer hover:bg-[#222] transition-colors"
      onClick={() => setExpanded(!expanded)}
    >
      {/* Main Row */}
      <div className="grid grid-cols-[70px_100px_180px_1fr_1fr] gap-3 px-4 py-3 items-start">
        {/* Status */}
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${statusColors[status]}`} />
          <span className="text-xs text-gray-400 capitalize">{status}</span>
        </div>

        {/* Agent */}
        <div className="text-white font-medium text-sm">{agentName}</div>

        {/* Task */}
        <div className="text-gray-300 text-sm">{task}</div>

        {/* Progress Steps */}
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

        {/* Current Status */}
        <div className="text-sm text-gray-300 leading-relaxed">
          {currentStatus}
        </div>
      </div>

      {/* Expanded Logs */}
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
