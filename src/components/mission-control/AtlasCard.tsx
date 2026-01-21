import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = 'Mission Control Test';
const statusText = 'All steps complete. Committing to main...';

const steps = [
  { done: true, text: 'Read this card file' },
  { done: true, text: 'Update status to show progress' },
  { done: true, text: 'Mark steps as done' },
  { done: false, text: 'Commit changes to main' },
];
// ======================================

export function AtlasCard() {
  return (
    <AgentGridCard
      name="Atlas"
      status={status}
      taskLabel={taskLabel}
      statusText={statusText}
      steps={steps}
    />
  );
}
