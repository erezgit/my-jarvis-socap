import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = '🔬 Extract Process from Session History';
const statusText = 'Complete - Process diagram added to CoIntelligence';
const voiceAudioPath = '/voice-output/jarvis_20260123_111725_Research_complete_Ive_analyz.mp3';
const voiceIsNew = true;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Query VK database for last 10 sessions' },
  { done: true, text: 'Analyze conversation patterns and workflows' },
  { done: true, text: 'Extract recurring process steps' },
  { done: true, text: 'Create ReactFlow diagram in CoIntelligence page' },
  { done: true, text: 'Generate voice summary' },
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
