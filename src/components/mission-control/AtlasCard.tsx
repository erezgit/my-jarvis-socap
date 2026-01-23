import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = '📱 Mobile View & Top Bar Research';
const statusText = 'Research complete - Phase 11 document created with implementation plan';
const voiceAudioPath = '/voice-output/jarvis_20260123_032703_Phase_11_research_complete_I_.mp3';
const voiceIsNew = true;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Read my-jarvis-app skill and understand dispatch procedure' },
  { done: true, text: 'Examine My Jarvis Web top bar implementation' },
  { done: true, text: 'Examine current JarvisLayout.tsx in my-jarvis-web-vk' },
  { done: true, text: 'Document current state of mobile view' },
  { done: true, text: 'Create Phase 11 document with implementation plan' },
  { done: true, text: 'Commit research to main' },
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
