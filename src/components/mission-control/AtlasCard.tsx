import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = 'Apache 2.0 & VK Licensing Research';
const statusText = 'Starting research on Vibe Kanban licensing and Apache 2.0 usage rights';
const voiceAudioPath = '';
const voiceIsNew = false;

const steps: { done: boolean; text: string }[] = [
  { done: false, text: 'Research Apache 2.0 license terms and commercial use rights' },
  { done: false, text: 'Find Vibe Kanban license file and verify Apache 2.0' },
  { done: false, text: 'Search for examples of companies using Apache 2.0 projects commercially' },
  { done: false, text: 'Research AG Grid licensing and compatibility' },
  { done: false, text: 'Document any attribution requirements' },
  { done: false, text: 'Create research entry in Research.tsx with findings' },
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
