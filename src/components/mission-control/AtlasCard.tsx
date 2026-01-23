import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = '🔧 Fix Vite strictPort + Deploy to Fly.io';
const statusText = 'Complete - Vite running on port 5173';
const voiceAudioPath = '/voice-output/jarvis_20260123_110452_Vite_port_fix_complete_I_adde.mp3';
const voiceIsNew = true;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Add strictPort: true to vite.config.ts on Fly volume' },
  { done: true, text: 'Update start.sh to kill existing process on port 5173' },
  { done: true, text: 'Commit changes to my-jarvis-agent-vk' },
  { done: true, text: 'Deploy to Fly.io with fly deploy' },
  { done: true, text: 'Verify Vite runs on correct port after restart' },
  { done: true, text: 'Generate voice summary' },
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
