import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = 'Mission Control Test';
const statusText = 'Test complete! Mission Control works.';
const voiceAudioPath = ''; // Path to audio file when voice summary is ready
const voiceIsNew = false; // Set to true when audio is attached, user plays it then it turns gray

const steps = [
  { done: true, text: 'Read this card file' },
  { done: true, text: 'Update status to show progress' },
  { done: true, text: 'Mark steps as done' },
  { done: true, text: 'Commit changes to main' },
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
