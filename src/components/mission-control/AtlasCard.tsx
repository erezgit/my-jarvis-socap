import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = 'VK Session vs Workspace Analysis';
const statusText = 'Research complete - 9 findings documented';
const voiceAudioPath = '/voice-output/jarvis_20260122_115533_Research_complete_I_found_the.mp3';
const voiceIsNew = true;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Find + button code in my-jarvis-web-vk' },
  { done: true, text: 'Analyze session vs workspace vs worktree' },
  { done: true, text: 'Investigate skip-workspace mode' },
  { done: true, text: 'Trace agent dispatch flow' },
  { done: true, text: 'Document findings in Research.tsx' },
];
// ======================================

export function AtlasCard() {
  return (
    <AgentGridCard
      name="Atlas"
      status={status}
      taskLabel={taskLabel}
      statusText={statusText}
      steps={steps}
      voiceAudioPath={voiceAudioPath}
      voiceIsNew={voiceIsNew}
    />
  );
}
