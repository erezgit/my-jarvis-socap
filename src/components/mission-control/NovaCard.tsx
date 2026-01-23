import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = 'Fix MCP Config Persistence';
const statusText = 'Implementing fix for start.sh to preserve MCP config';
const voiceAudioPath = '';
const voiceIsNew = false;

const steps: { done: boolean; text: string }[] = [
  { done: false, text: 'Read current start.sh in my-jarvis-agent-vk' },
  { done: false, text: 'Modify start.sh to merge MCP config instead of overwrite' },
  { done: false, text: 'Test that mcpServers.vibe_kanban is preserved' },
  { done: false, text: 'Commit fix to my-jarvis-agent-vk repo' },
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
