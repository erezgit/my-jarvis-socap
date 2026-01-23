import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = 'Deploy MCP Fix to Fly.io';
const statusText = 'Deployed! Ready to test parallel agents';
const voiceAudioPath = '';
const voiceIsNew = false;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Fix MCP config persistence in start.sh' },
  { done: true, text: 'Add jq to Dockerfile' },
  { done: true, text: 'Push changes to GitHub' },
  { done: true, text: 'Deploy to Fly.io' },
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
