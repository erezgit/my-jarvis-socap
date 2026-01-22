import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = 'VK Session vs Workspace Analysis';
const statusText = 'Analysis complete - documented session vs workspace architecture';
const voiceAudioPath = '/voice-output/jarvis_20260122_114014_VK_session_workspace_analysis_.mp3';
const voiceIsNew = true; // Set to true when audio is attached, user plays it then it turns gray

const steps = [
  { done: true, text: 'Analyze plus button behavior in my-jarvis-web-vk' },
  { done: true, text: 'Trace session creation flow in agent-vk backend' },
  { done: true, text: 'Compare workspace vs session in VK database schema' },
  { done: true, text: 'Analyze skip-workspace mode for agent dispatch' },
  { done: true, text: 'Document findings and generate voice summary' },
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
