import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = 'Web Agent MCP Investigation';
const statusText = 'ROOT CAUSE FOUND: Missing .mcp.json in /data/app on Fly.io - fix documented';
const voiceAudioPath = '/voice-output/jarvis_20260123_115250_Investigation_complete_I_foun.mp3';
const voiceIsNew = true;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Verify .claude.json MCP config on Fly.io volume' },
  { done: true, text: 'Check if VK MCP server starts inside Fly container' },
  { done: true, text: 'Understand how Claude Code loads MCP tools at session start' },
  { done: true, text: 'Test if web Jarvis can dispatch sub-agents like local Jarvis' },
  { done: true, text: 'Document findings and recommend solution' },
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
