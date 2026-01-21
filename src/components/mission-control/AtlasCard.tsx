import { AgentGridCard } from './AgentGridCard';

// ====== AGENT EDITS THIS SECTION ======
const status: 'idle' | 'working' | 'error' | 'shutdown' = 'working';
const taskLabel = 'Researching SDK differences';
const statusText = 'Deep dive research into Claude Agent SDK vs Claude Code CLI. Analyzing what capabilities the SDK offers that the CLI does not, what developers are building with each, and whether VK\'s CLI-based approach has meaningful drawbacks.';

const steps = [
  { done: false, text: 'Search Anthropic documentation' },
  { done: false, text: 'Find SDK vs CLI comparisons' },
  { done: false, text: 'Research SDK use cases' },
  { done: false, text: 'Analyze streaming differences' },
  { done: false, text: 'Write findings summary' },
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
