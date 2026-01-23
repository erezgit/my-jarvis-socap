import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = '🔧 Fix Vite strictPort + Deploy to Fly.io';
const statusText = 'Starting Vite port fix and deployment';
const voiceAudioPath = '';
const voiceIsNew = false;

const steps: { done: boolean; text: string }[] = [
  { done: false, text: 'Add strictPort: true to vite.config.ts on Fly volume' },
  { done: false, text: 'Update start.sh to kill existing process on port 5173' },
  { done: false, text: 'Commit changes to my-jarvis-agent-vk' },
  { done: false, text: 'Deploy to Fly.io with fly deploy' },
  { done: false, text: 'Verify Vite runs on correct port after restart' },
  { done: false, text: 'Generate voice summary' },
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
