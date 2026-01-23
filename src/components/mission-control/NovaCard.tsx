import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = 'Web Agent MCP Investigation';
const statusText = 'Starting investigation - why cant web Jarvis dispatch sub-agents?';
const voiceAudioPath = '';
const voiceIsNew = false;

const steps: { done: boolean; text: string }[] = [
  { done: false, text: 'Verify .claude.json MCP config on Fly.io volume' },
  { done: false, text: 'Check if VK MCP server starts inside Fly container' },
  { done: false, text: 'Understand how Claude Code loads MCP tools at session start' },
  { done: false, text: 'Test if web Jarvis can dispatch sub-agents like local Jarvis' },
  { done: false, text: 'Document findings and recommend solution' },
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
