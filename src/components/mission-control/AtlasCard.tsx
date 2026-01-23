import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = '📱 Mobile View & Top Bar Research';
const statusText = 'Starting research on mobile responsiveness and top bar consistency';
const voiceAudioPath = '';
const voiceIsNew = false;

const steps: { done: boolean; text: string }[] = [
  { done: false, text: 'Read my-jarvis-app skill and understand dispatch procedure' },
  { done: false, text: 'Examine My Jarvis Web top bar implementation' },
  { done: false, text: 'Examine current JarvisLayout.tsx in my-jarvis-web-vk' },
  { done: false, text: 'Document current state of mobile view' },
  { done: false, text: 'Create Phase 11 document with implementation plan' },
  { done: false, text: 'Commit research to main' },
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
