import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = 'Mission Control Test';
const statusText = 'Testing agent dispatch and card update workflow. Agent will update this card to prove the system works.';

const steps = [
  { done: false, text: 'Read this card file' },
  { done: false, text: 'Update status to show progress' },
  { done: false, text: 'Mark steps as done' },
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
