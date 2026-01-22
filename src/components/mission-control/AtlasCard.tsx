import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = 'VK Session vs Workspace Analysis';
const statusText = 'Starting research on session/workspace/worktree differences...';
const voiceAudioPath = ''; // Path to audio file when voice summary is ready
const voiceIsNew = false; // Set to true when audio is attached, user plays it then it turns gray

const steps = [
  { done: false, text: 'Analyze plus button behavior in my-jarvis-web-vk' },
  { done: false, text: 'Trace session creation flow in agent-vk backend' },
  { done: false, text: 'Compare workspace vs session in VK database schema' },
  { done: false, text: 'Analyze skip-workspace mode for agent dispatch' },
  { done: false, text: 'Document findings and generate voice summary' },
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
