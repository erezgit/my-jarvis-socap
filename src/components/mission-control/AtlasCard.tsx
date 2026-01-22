import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = 'Apache 2.0 & VK Licensing Research';
const statusText = 'Research complete - YES you can use VK commercially';
const voiceAudioPath = '/voice-output/jarvis_20260122_212936_Research_complete_The_answer_.mp3';
const voiceIsNew = true;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Research Apache 2.0 license terms and commercial use rights' },
  { done: true, text: 'Find Vibe Kanban license file and verify Apache 2.0' },
  { done: true, text: 'Search for examples of companies using Apache 2.0 projects commercially' },
  { done: true, text: 'Research AG Grid licensing and compatibility' },
  { done: true, text: 'Document any attribution requirements' },
  { done: true, text: 'Create research entry in Research.tsx with findings' },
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
