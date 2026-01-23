import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = '📋 Deployment & Admin-VK Research';
const statusText = 'Research complete - created admin-vk-provisioning-tab.tsx';
const voiceAudioPath = '/voice-output/jarvis_20260123_162552_Research_complete_I_analyzed_.mp3';
const voiceIsNew = true;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Analyze my-jarvis-agent-vk deployment process (Dockerfile, start.sh, fly.toml)' },
  { done: true, text: 'Review my-jarvis-web admin panel for user provisioning' },
  { done: true, text: 'Document complete deployment checklist for new users' },
  { done: true, text: 'Design admin-vk page structure for VK-based user creation' },
  { done: true, text: 'Add deployment docs to JarvisOnVK implementation page' },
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
