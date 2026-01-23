import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = '📋 Deployment & Admin-VK Research';
const statusText = 'Starting research on deployment process and user provisioning';
const voiceAudioPath = '';
const voiceIsNew = false;

const steps: { done: boolean; text: string }[] = [
  { done: false, text: 'Analyze my-jarvis-agent-vk deployment process (Dockerfile, start.sh, fly.toml)' },
  { done: false, text: 'Review my-jarvis-web admin panel for user provisioning' },
  { done: false, text: 'Document complete deployment checklist for new users' },
  { done: false, text: 'Design admin-vk page structure for VK-based user creation' },
  { done: false, text: 'Add deployment docs to JarvisOnVK implementation page' },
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
