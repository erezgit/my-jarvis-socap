"use client";

import {
  CheckCircle2,
  ArrowRight,
  Server,
  Radio,
  Eye,
  Database,
  Zap,
  Code,
  FileCode,
  Terminal,
  RefreshCw,
  AlertTriangle,
  Target,
  Clock,
  Users,
} from "lucide-react";

export default function RecommendationTab() {
  return (
    <div className="space-y-6">
      {/* Final Recommendation Banner */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <div className="flex items-start gap-4">
          <Target className="w-8 h-8 text-[#3fb950] mt-1 flex-shrink-0" />
          <div>
            <h2 className="text-xl font-bold text-[#3fb950] mb-2">
              Recommended: Hybrid File Watch + SSE + Database
            </h2>
            <p className="text-[#e6edf3] leading-relaxed">
              Use <strong>Chokidar</strong> to watch agent card files on Fly volumes,
              push updates via <strong>Server-Sent Events (SSE)</strong> to connected browsers,
              and use <strong>Supabase</strong> as a fallback for persistence and cross-machine sync.
            </p>
          </div>
        </div>
      </section>

      {/* Architecture Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">Recommended Architecture</h2>
        <div className="flex items-center justify-center gap-4">
          {/* Agent */}
          <div className="bg-[#a78bfa]/20 rounded-lg p-4 text-center w-32">
            <Terminal className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
            <div className="text-xs text-[#a78bfa] font-medium">Agent</div>
            <div className="text-xs text-[#6e7681]">Writes to file</div>
          </div>

          <ArrowRight className="w-5 h-5 text-[#6e7681]" />

          {/* Fly Volume */}
          <div className="bg-[#f0883e]/20 rounded-lg p-4 text-center w-32">
            <FileCode className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
            <div className="text-xs text-[#f0883e] font-medium">Fly Volume</div>
            <div className="text-xs text-[#6e7681]">Card.tsx file</div>
          </div>

          <ArrowRight className="w-5 h-5 text-[#6e7681]" />

          {/* Chokidar */}
          <div className="bg-[#58a6ff]/20 rounded-lg p-4 text-center w-32">
            <Zap className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-xs text-[#58a6ff] font-medium">Chokidar</div>
            <div className="text-xs text-[#6e7681]">Detects change</div>
          </div>

          <ArrowRight className="w-5 h-5 text-[#6e7681]" />

          {/* SSE Server */}
          <div className="bg-[#3fb950]/20 rounded-lg p-4 text-center w-32">
            <Radio className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
            <div className="text-xs text-[#3fb950] font-medium">SSE Stream</div>
            <div className="text-xs text-[#6e7681]">Pushes update</div>
          </div>

          <ArrowRight className="w-5 h-5 text-[#6e7681]" />

          {/* Browser */}
          <div className="bg-[#e6edf3]/20 rounded-lg p-4 text-center w-32">
            <Eye className="w-6 h-6 text-[#e6edf3] mx-auto mb-2" />
            <div className="text-xs text-[#e6edf3] font-medium">Browser</div>
            <div className="text-xs text-[#6e7681]">User sees update</div>
          </div>
        </div>

        {/* Database backup path */}
        <div className="mt-6 pt-6 border-t border-[#252525]">
          <p className="text-xs text-[#6e7681] text-center mb-4">
            + Supabase Realtime as backup for persistence & cross-machine sync
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="bg-[#a78bfa]/10 rounded-lg px-3 py-2 text-xs text-[#a78bfa]">
              Agent also writes to Supabase
            </div>
            <ArrowRight className="w-4 h-4 text-[#6e7681]" />
            <div className="bg-[#58a6ff]/10 rounded-lg px-3 py-2 text-xs text-[#58a6ff]">
              Supabase Realtime broadcasts
            </div>
            <ArrowRight className="w-4 h-4 text-[#6e7681]" />
            <div className="bg-[#3fb950]/10 rounded-lg px-3 py-2 text-xs text-[#3fb950]">
              Frontend subscribes (fallback)
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Plan */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-[#58a6ff]" />
          Implementation Plan
        </h2>

        <div className="space-y-4">
          {/* Phase 1 */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-full bg-[#3fb950] flex items-center justify-center text-xs font-bold text-black">1</div>
              <h3 className="text-[#e6edf3] font-medium">Backend: File Watcher Service</h3>
              <span className="text-xs bg-[#58a6ff]/20 text-[#58a6ff] px-2 py-0.5 rounded">~2-3 hours</span>
            </div>
            <div className="ml-8 space-y-2 text-sm text-[#6e7681]">
              <p>Create a Hono route that sets up SSE stream for agent card updates:</p>
              <pre className="bg-[#1e1e1e] rounded p-3 text-xs overflow-x-auto mt-2">
{`// server/routes/agent-updates.ts
import chokidar from 'chokidar';

app.get('/api/agent-cards/stream', (c) => {
  const stream = new ReadableStream({
    start(controller) {
      const watcher = chokidar.watch('/data/agent-cards/*.tsx', {
        usePolling: false, // Use native fs.watch
        interval: 100,
      });

      watcher.on('change', async (path) => {
        const content = await fs.readFile(path, 'utf-8');
        const data = JSON.stringify({ path, content });
        controller.enqueue(\`data: \${data}\\n\\n\`);
      });

      c.req.raw.signal.addEventListener('abort', () => {
        watcher.close();
      });
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    }
  });
});`}
              </pre>
            </div>
          </div>

          {/* Phase 2 */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-full bg-[#3fb950] flex items-center justify-center text-xs font-bold text-black">2</div>
              <h3 className="text-[#e6edf3] font-medium">Frontend: SSE Hook</h3>
              <span className="text-xs bg-[#58a6ff]/20 text-[#58a6ff] px-2 py-0.5 rounded">~1-2 hours</span>
            </div>
            <div className="ml-8 space-y-2 text-sm text-[#6e7681]">
              <p>Create a React hook that connects to the SSE stream:</p>
              <pre className="bg-[#1e1e1e] rounded p-3 text-xs overflow-x-auto mt-2">
{`// hooks/useAgentCardUpdates.ts
export function useAgentCardUpdates(cardId: string) {
  const [cardData, setCardData] = useState(null);

  useEffect(() => {
    const eventSource = new EventSource(
      \`/api/agent-cards/stream?id=\${cardId}\`
    );

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setCardData(parseCardContent(data.content));
    };

    eventSource.onerror = () => {
      // Auto-reconnect handled by EventSource
      console.log('SSE connection error, reconnecting...');
    };

    return () => eventSource.close();
  }, [cardId]);

  return cardData;
}`}
              </pre>
            </div>
          </div>

          {/* Phase 3 */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-full bg-[#3fb950] flex items-center justify-center text-xs font-bold text-black">3</div>
              <h3 className="text-[#e6edf3] font-medium">Card Data Parser</h3>
              <span className="text-xs bg-[#58a6ff]/20 text-[#58a6ff] px-2 py-0.5 rounded">~1 hour</span>
            </div>
            <div className="ml-8 space-y-2 text-sm text-[#6e7681]">
              <p>Extract status, steps, and log from the card TSX file content:</p>
              <pre className="bg-[#1e1e1e] rounded p-3 text-xs overflow-x-auto mt-2">
{`// utils/parseCardContent.ts
export function parseCardContent(content: string) {
  // Extract the data between AGENT EDITS markers
  const statusMatch = content.match(/const status.*=\\s*['"](.+)['"]/);
  const stepsMatch = content.match(/const steps = \\[([\\s\\S]*?)\\];/);
  const currentStatusMatch = content.match(
    /const currentStatus = ['"](.+)['"]/
  );
  const logMatch = content.match(/const log.*=\\s*\\[([\\s\\S]*?)\\];/);

  return {
    status: statusMatch?.[1] || 'idle',
    steps: parseSteps(stepsMatch?.[1]),
    currentStatus: currentStatusMatch?.[1] || '',
    log: parseLog(logMatch?.[1]),
  };
}`}
              </pre>
            </div>
          </div>

          {/* Phase 4 */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-full bg-[#58a6ff] flex items-center justify-center text-xs font-bold text-black">4</div>
              <h3 className="text-[#e6edf3] font-medium">Supabase Backup (Optional)</h3>
              <span className="text-xs bg-[#f0883e]/20 text-[#f0883e] px-2 py-0.5 rounded">~2 hours</span>
            </div>
            <div className="ml-8 space-y-2 text-sm text-[#6e7681]">
              <p>Add Supabase Realtime as fallback for reliability:</p>
              <ul className="list-disc list-inside space-y-1 mt-2">
                <li>Create <code className="text-[#e6edf3]">agent_card_updates</code> table</li>
                <li>Agent writes status to both file AND Supabase</li>
                <li>Frontend subscribes to Supabase as fallback</li>
                <li>Use Supabase for historical logs/persistence</li>
              </ul>
            </div>
          </div>

          {/* Phase 5 */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-full bg-[#58a6ff] flex items-center justify-center text-xs font-bold text-black">5</div>
              <h3 className="text-[#e6edf3] font-medium">Deploy & Test</h3>
              <span className="text-xs bg-[#f0883e]/20 text-[#f0883e] px-2 py-0.5 rounded">~1 hour</span>
            </div>
            <div className="ml-8 space-y-2 text-sm text-[#6e7681]">
              <ul className="list-disc list-inside space-y-1">
                <li>Deploy to Fly.io with volume mounted</li>
                <li>Test with multiple concurrent users</li>
                <li>Verify SSE reconnection on connection drop</li>
                <li>Monitor CPU usage from chokidar</li>
                <li>Test Supabase fallback when SSE fails</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Key Considerations */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#f0883e]" />
          Key Considerations
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-[#58a6ff] font-medium mb-2 flex items-center gap-2">
              <Server className="w-4 h-4" />
              Multi-Machine Setup
            </h3>
            <p className="text-sm text-[#6e7681]">
              Each Fly machine watches its own volume. For multi-machine deployments,
              use Supabase Realtime to sync updates across machines, or route users
              to the machine where their agent is running.
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-[#58a6ff] font-medium mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Latency Expectations
            </h3>
            <p className="text-sm text-[#6e7681]">
              File change detection: ~50-100ms (chokidar).<br />
              SSE delivery: ~10-50ms.<br />
              Total: <strong className="text-[#3fb950]">&lt;200ms</strong> from write to display.
              This matches dev-mode HMR latency.
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-[#58a6ff] font-medium mb-2 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Scalability
            </h3>
            <p className="text-sm text-[#6e7681]">
              SSE connections are lightweight. Node.js can handle thousands of
              concurrent SSE connections. Chokidar&apos;s fs.watch mode uses minimal
              CPU. For 100+ concurrent users, consider load balancing with sticky sessions.
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-[#58a6ff] font-medium mb-2 flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              Graceful Degradation
            </h3>
            <p className="text-sm text-[#6e7681]">
              If SSE fails, fall back to Supabase Realtime. If both fail,
              show a &quot;Last updated: X seconds ago&quot; timestamp with manual
              refresh button. Never leave the user in the dark.
            </p>
          </div>
        </div>
      </section>

      {/* Alternative Approach */}
      <section className="bg-[#58a6ff]/10 rounded-xl p-6 border border-[#58a6ff]/30">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">
          Alternative: Database-Only Approach
        </h2>
        <p className="text-[#e6edf3] mb-4">
          If maintaining file-based cards becomes complex, consider switching to
          database-only status updates:
        </p>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <strong className="text-[#3fb950]">Pros:</strong>
            <ul className="text-[#6e7681] mt-1">
              <li>• No file watching complexity</li>
              <li>• Built-in persistence</li>
              <li>• Works across machines</li>
            </ul>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <strong className="text-[#f85149]">Cons:</strong>
            <ul className="text-[#6e7681] mt-1">
              <li>• Agents must use DB instead of files</li>
              <li>• Loses &quot;edit file, see change&quot; simplicity</li>
              <li>• Supabase scaling limits</li>
            </ul>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-3">
            <strong className="text-[#f0883e]">When to use:</strong>
            <ul className="text-[#6e7681] mt-1">
              <li>• Multi-machine from day 1</li>
              <li>• Need historical logs</li>
              <li>• Team prefers DB over files</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Summary */}
      <section className="bg-[#a78bfa]/10 rounded-xl p-6 text-center">
        <p className="text-lg text-[#a78bfa] italic font-medium mb-2">
          &quot;Recreate the feedback loop, not the technology.&quot;
        </p>
        <p className="text-sm text-[#6e7681]">
          The goal isn&apos;t to run HMR in production - it&apos;s to give users instant visibility
          into agent progress. Chokidar + SSE achieves this with minimal complexity.
        </p>
      </section>
    </div>
  );
}
