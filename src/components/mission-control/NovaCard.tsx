import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = 'Add Voice Player to Cards';
const statusText = 'Adding a voice player component to agent cards with play button that turns green when audio is ready.';

const steps: { done: boolean; text: string }[] = [
  { done: false, text: 'Create VoicePlayer component for mission-control' },
  { done: false, text: 'Add voiceAudioPath prop to AgentGridCard' },
  { done: false, text: 'Integrate player into card layout' },
  { done: false, text: 'Update AtlasCard with voiceAudioPath field' },
  { done: false, text: 'Test with sample audio file' },
];
// ======================================

export function NovaCard() {
  return (
    <AgentGridCard
      name="Nova"
      status={status}
      taskLabel={taskLabel}
      statusText={statusText}
      steps={steps}
    />
  );
}
