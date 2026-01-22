import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = 'Plus Button vs New Session';
const statusText = 'Found answer: Both are IDENTICAL';
const voiceAudioPath = '/voice-output/jarvis_20260122_120347_Research_complete_The_plus_bu.mp3';
const voiceIsNew = true;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Trace + button click path (navigateToCreate)' },
  { done: true, text: 'Trace session switcher new session path' },
  { done: true, text: 'Compare what gets created in DB' },
  { done: true, text: 'Document behavioral differences' },
  { done: true, text: 'Add research entry' },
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
