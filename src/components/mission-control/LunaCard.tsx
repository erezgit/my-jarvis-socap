import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'shutdown';
const taskLabel = '';
const statusText = '';

const steps: { done: boolean; text: string }[] = [];
// ======================================

export function LunaCard() {
  return (
    <AgentGridCard
      name="Luna"
      status={status}
      taskLabel={taskLabel}
      statusText={statusText}
      steps={steps}
    />
  );
}
