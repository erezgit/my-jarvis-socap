import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = 'Add Voice Player to Cards';
const statusText = 'Voice player added to agent cards. Green button = audio ready, gray = no audio.';
const voiceAudioPath = '/voice-output/jarvis_20260122_012355_Voice_player_implementation_co.mp3'; // Path to audio file when voice summary is ready
const voiceIsNew = true; // Set to true when audio is attached, user plays it then it turns gray

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Create VoicePlayer component for mission-control' },
  { done: true, text: 'Add voiceAudioPath prop to AgentGridCard' },
  { done: true, text: 'Integrate player into card layout' },
  { done: true, text: 'Update AtlasCard with voiceAudioPath field' },
  { done: true, text: 'Commit changes to main' },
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
      voiceAudioPath={voiceAudioPath}
      voiceIsNew={voiceIsNew}
    />
  );
}
