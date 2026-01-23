import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = '🔬 Extract Process from Session History';
const statusText = 'Starting research on VK session history...';
const voiceAudioPath = '';
const voiceIsNew = false;

const steps: { done: boolean; text: string }[] = [
  { done: false, text: 'Query VK database for last 10 sessions' },
  { done: false, text: 'Analyze conversation patterns and workflows' },
  { done: false, text: 'Extract recurring process steps' },
  { done: false, text: 'Create ReactFlow diagram in CoIntelligence page' },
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
