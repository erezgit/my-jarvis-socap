import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = 'Research Page Visual Redesign';
const statusText = 'Redesign complete - architecture-style sections with color-coded findings';
const voiceAudioPath = '/voice-output/jarvis_20260122_214156_Research_page_redesign_complet.mp3';
const voiceIsNew = true;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Study architecture-tab.tsx design patterns (sections, colors, grids)' },
  { done: true, text: 'Redesign ResearchDetail component with visual sections' },
  { done: true, text: 'Add colored cards/borders for findings like architecture pages' },
  { done: true, text: 'Improve code references with better visual hierarchy' },
  { done: true, text: 'Generate voice summary and commit' },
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
