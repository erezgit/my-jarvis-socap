import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = 'MCP Architecture Comparison';
const statusText = 'COMPLETED - See Research page for full findings';
const voiceAudioPath = '/voice-output/jarvis_20260123_120327_Investigation_complete_I_foun.mp3';
const voiceIsNew = true;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Find how Voice MCP was originally implemented (user folder approach)' },
  { done: true, text: 'Find how Composio MCP is implemented (backend-embedded)' },
  { done: true, text: 'Find how Supabase MCP is implemented (backend-embedded)' },
  { done: true, text: 'Compare the two strategies and their tradeoffs' },
  { done: true, text: 'Determine which strategy my-jarvis-agent-vk should use' },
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
