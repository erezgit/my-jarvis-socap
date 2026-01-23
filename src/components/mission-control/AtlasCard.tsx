import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = '🚀 Implementing Admin-VK Provisioning';
const statusText = 'Complete - Admin-VK page at /admin-vk in my-jarvis-web';
const voiceAudioPath = '/voice-output/jarvis_20260123_163434_Implementation_complete_I_cre.mp3';
const voiceIsNew = true;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Create lib/admin/provisioning-vk.ts with VK machine config' },
  { done: true, text: 'Create API route /api/admin/provision-vk' },
  { done: true, text: 'Create /admin-vk page with user creation form' },
  { done: true, text: 'Add VK-specific workspace setup script' },
  { done: true, text: 'Test and commit changes' },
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
