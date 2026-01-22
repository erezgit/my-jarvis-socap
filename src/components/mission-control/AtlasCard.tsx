import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = 'Ollama + Claude Code Research';
const statusText = 'Research complete';
const voiceAudioPath = '/voice-output/jarvis_20260122_094429_Ollama_research_complete_Yes.mp3'; // Path to audio file when voice summary is ready
const voiceIsNew = true; // Set to true when audio is attached, user plays it then it turns gray

const steps = [
  { done: true, text: 'Research Ollama + Claude Code integration' },
  { done: true, text: 'Document technical details' },
  { done: true, text: 'Write findings to agent-workspace' },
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
