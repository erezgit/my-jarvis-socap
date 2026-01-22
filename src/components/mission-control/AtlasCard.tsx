import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = 'Ollama + Claude Code Research';
const statusText = 'Starting research on Ollama integration with Claude Code...';
const voiceAudioPath = ''; // Path to audio file when voice summary is ready
const voiceIsNew = false; // Set to true when audio is attached, user plays it then it turns gray

const steps = [
  { done: false, text: 'Research Ollama + Claude Code integration' },
  { done: false, text: 'Document technical details' },
  { done: false, text: 'Write findings to agent-workspace' },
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
