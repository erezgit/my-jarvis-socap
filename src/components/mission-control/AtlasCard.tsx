import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = 'Vibe Kanban Research';
const statusText = 'Research complete';
const voiceAudioPath = '/voice-output/jarvis_20260122_125742_Daniel_Ive_completed_the_Vib.mp3';
const voiceIsNew = true;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Explore VK codebase structure' },
  { done: true, text: 'Identify tech stack' },
  { done: true, text: 'Understand agent/workspace/session management' },
  { done: true, text: 'Document key APIs' },
  { done: true, text: 'Analyze MCP integration' },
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
