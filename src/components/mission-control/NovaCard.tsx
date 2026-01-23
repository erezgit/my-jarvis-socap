import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'idle';
const taskLabel = 'Fix MCP Config Persistence';
const statusText = 'Complete - MCP config now persists correctly';
const voiceAudioPath = '/Users/erezfern/Workspace/jarvis/.claude/skills/voice/output/jarvis_20260123_121005_Task_complete_I_fixed_the_MCP.mp3';
const voiceIsNew = true;

const steps: { done: boolean; text: string }[] = [
  { done: true, text: 'Read current start.sh in my-jarvis-agent-vk' },
  { done: true, text: 'Modify start.sh to merge MCP config instead of overwrite' },
  { done: true, text: 'Add jq to Dockerfile for JSON merging' },
  { done: true, text: 'Commit fix to my-jarvis-agent-vk repo' },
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
