import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = 'MCP Architecture Comparison';
const statusText = 'Investigating: filesystem config vs backend-embedded MCP';
const voiceAudioPath = '';
const voiceIsNew = false;

const steps: { done: boolean; text: string }[] = [
  { done: false, text: 'Find how Voice MCP was originally implemented (user folder approach)' },
  { done: false, text: 'Find how Composio MCP is implemented (backend-embedded)' },
  { done: false, text: 'Find how Supabase MCP is implemented (backend-embedded)' },
  { done: false, text: 'Compare the two strategies and their tradeoffs' },
  { done: false, text: 'Determine which strategy my-jarvis-agent-vk should use' },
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
