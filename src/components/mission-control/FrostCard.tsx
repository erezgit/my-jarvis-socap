import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'shutdown';
const taskLabel = '';
const statusText = '';

const steps: { done: boolean; text: string }[] = [];
// ======================================

export function FrostCard() {
  return (
    <AgentGridCard
      name="Frost"
      status={status}
      taskLabel={taskLabel}
      statusText={statusText}
      steps={steps}
    />
  );
}
