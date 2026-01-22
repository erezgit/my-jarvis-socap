import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = 'Research Page Visual Redesign';
const statusText = 'Starting Research page redesign to match architecture styling...';
const voiceAudioPath = '';
const voiceIsNew = false;

const steps: { done: boolean; text: string }[] = [
  { done: false, text: 'Study architecture-tab.tsx design patterns (sections, colors, grids)' },
  { done: false, text: 'Redesign ResearchDetail component with visual sections' },
  { done: false, text: 'Add colored cards/borders for findings like architecture pages' },
  { done: false, text: 'Improve code references with better visual hierarchy' },
  { done: false, text: 'Generate voice summary and commit' },
];
// ======================================

export function NovaCard() {
  return (
    <AgentGridCard
      name="Nova"
      status={status}
      taskLabel={taskLabel}
      statusText={statusText}
      steps={steps}
      voiceAudioPath={voiceAudioPath}
      voiceIsNew={voiceIsNew}
    />
  );
}
