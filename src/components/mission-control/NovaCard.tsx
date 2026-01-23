import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = 'MCP Fix + Connection Investigation';
const statusText = 'Complete! Root cause identified, limits increased';
const voiceAudioPath = '';
const voiceIsNew = false;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Fix MCP config persistence in start.sh' },
  { done: true, text: 'Add jq to Dockerfile' },
  { done: true, text: 'Make skip_worktree default to true' },
  { done: true, text: 'Deep investigation: WebSocket connection accumulation' },
  { done: true, text: 'Increase fly.toml limits to 200/100' },
  { done: true, text: 'Deploy all changes to Fly.io' },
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
