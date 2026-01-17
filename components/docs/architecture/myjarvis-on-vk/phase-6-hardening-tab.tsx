"use client";

import { ArrowRight, CheckCircle2, Shield, AlertTriangle, RefreshCw, Heart } from "lucide-react";

// Phase 6: Production Hardening - PLANNED
// Content sourced from: roadmap-data.ts

export default function Phase6HardeningTab() {
  return (
    <div className="space-y-6">
      {/* 1. HEADER SECTION */}
      <section className="bg-[#6e7681]/10 rounded-xl p-6 border border-[#6e7681]/30">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-[#3ecf8e]">Phase 6: Production Hardening</h2>
          <span className="text-xs px-3 py-1 rounded-full bg-[#6e7681]/20 text-[#6e7681] font-medium">
            planned
          </span>
        </div>
        <p className="text-sm text-[#8b949e]">
          Make the preview rock-solid. Handle HMR errors gracefully, add loading states,
          implement health checks for both processes.
        </p>
      </section>

      {/* 2. WHAT section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What We're Building</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Rock-solid preview that handles errors gracefully.
        </p>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#3ecf8e]" />
            HMR error handling (don't crash on bad code)
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#3ecf8e]" />
            TypeScript checking (warn but don't block)
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#3ecf8e]" />
            Graceful degradation on Vite restart
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#3ecf8e]" />
            iframe loading states and error boundaries
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#3ecf8e]" />
            Health checks for both processes
          </div>
        </div>
      </section>

      {/* 3. WHY section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Why This Phase Matters</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          <span className="text-[#f59e0b] font-medium">After Phase 5</span> (agent write flow),
          agents are writing code. Sometimes they write bad code. We need to handle this gracefully.
        </p>
        <p className="text-sm text-[#8b949e]">
          <span className="text-[#58a6ff] font-medium">Enables Phase 7:</span> Deploy & Polish.
          Can't deploy production without proper error handling.
        </p>
        <div className="mt-4 bg-[#252525] rounded-lg p-3">
          <p className="text-xs text-[#f59e0b]">
            <strong>Key insight:</strong> Dev server is NOT production server. This is intentional - HMR only works in dev mode.
          </p>
        </div>
      </section>

      {/* 4. HOW section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Steps</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#f85149]/20 flex items-center justify-center text-[#f85149] font-bold text-xs flex-shrink-0">1</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Implement HMR error handling</div>
              <div className="text-xs text-[#6e7681]">Show error overlay, don't crash the app</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#f0883e]/20 flex items-center justify-center text-[#f0883e] font-bold text-xs flex-shrink-0">2</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Add TypeScript checking</div>
              <div className="text-xs text-[#6e7681]">Warn on type errors but don't block hot reload</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold text-xs flex-shrink-0">3</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Create graceful degradation</div>
              <div className="text-xs text-[#6e7681]">Handle Vite server restarts smoothly</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#a78bfa]/20 flex items-center justify-center text-[#a78bfa] font-bold text-xs flex-shrink-0">4</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Implement iframe loading states</div>
              <div className="text-xs text-[#6e7681]">Loading spinner, error states, retry button</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#3fb950]/20 flex items-center justify-center text-[#3fb950] font-bold text-xs flex-shrink-0">5</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Test machine wake/sleep cycle</div>
              <div className="text-xs text-[#6e7681]">Verify both processes start together reliably</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#3ecf8e]/20 flex items-center justify-center text-[#3ecf8e] font-bold text-xs flex-shrink-0">6</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Add health checks</div>
              <div className="text-xs text-[#6e7681]">Monitor both VK agent and Vite server health</div>
            </div>
          </div>
        </div>
      </section>

      {/* Error Scenarios */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f85149] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Error Scenarios to Handle
        </h2>
        <div className="space-y-3">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-[#f85149]"></div>
              <span className="text-sm font-medium text-[#e6edf3]">Agent writes invalid syntax</span>
            </div>
            <p className="text-xs text-[#8b949e] ml-5">
              → Vite shows error overlay in iframe, main app unaffected
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-[#f0883e]"></div>
              <span className="text-sm font-medium text-[#e6edf3]">Vite server crashes</span>
            </div>
            <p className="text-xs text-[#8b949e] ml-5">
              → iframe shows "reconnecting...", auto-retry when server recovers
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-[#58a6ff]"></div>
              <span className="text-sm font-medium text-[#e6edf3]">Machine wakes from sleep</span>
            </div>
            <p className="text-xs text-[#8b949e] ml-5">
              → Both processes start via start.sh, iframe reconnects automatically
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-[#a78bfa]"></div>
              <span className="text-sm font-medium text-[#e6edf3]">Component runtime error</span>
            </div>
            <p className="text-xs text-[#8b949e] ml-5">
              → ErrorBoundary catches it, shows friendly message, preserves app state
            </p>
          </div>
        </div>
      </section>

      {/* 6. CODE EXAMPLES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Code Examples</h2>

        {/* Health Check Endpoint */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-[#3ecf8e] mb-2">Health Check Implementation</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`// start.sh with health checks
#!/bin/bash

# Start processes
cd /data/agent && ./vk-server --port 3100 &
VK_PID=$!

cd /data/app && npm run dev -- --host 0.0.0.0 --port 3000 &
VITE_PID=$!

# Health check loop
while true; do
  # Check VK agent
  if ! curl -sf http://localhost:3100/health > /dev/null; then
    echo "VK agent unhealthy, restarting..."
    kill $VK_PID 2>/dev/null
    cd /data/agent && ./vk-server --port 3100 &
    VK_PID=$!
  fi

  # Check Vite
  if ! curl -sf http://localhost:3000 > /dev/null; then
    echo "Vite unhealthy, restarting..."
    kill $VITE_PID 2>/dev/null
    cd /data/app && npm run dev -- --host 0.0.0.0 --port 3000 &
    VITE_PID=$!
  fi

  sleep 30
done`}</pre>
          </div>
        </div>

        {/* iframe with reconnect */}
        <div>
          <h3 className="text-sm font-medium text-[#58a6ff] mb-2">iframe with Reconnection</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`export function PreviewIframe({ flyAppUrl }: PreviewIframeProps) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [key, setKey] = useState(0);

  const handleLoad = () => setStatus('ready');
  const handleError = () => {
    setStatus('error');
    // Auto-retry after 2 seconds
    setTimeout(() => {
      setStatus('loading');
      setKey(k => k + 1);
    }, 2000);
  };

  return (
    <div className="h-full w-full relative">
      {status === 'loading' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      )}
      {status === 'error' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto" />
            <p className="text-sm mt-2">Reconnecting...</p>
          </div>
        </div>
      )}
      <iframe
        key={key}
        src={\`https://\${flyAppUrl}:3000\`}
        onLoad={handleLoad}
        onError={handleError}
        className="w-full h-full"
      />
    </div>
  );
}`}</pre>
          </div>
        </div>
      </section>

      {/* 7. KEY FILES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Files</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#3ecf8e]" />
            start.sh (health checks)
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-[#58a6ff]" />
            PreviewIframe.tsx
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#f85149]" />
            ErrorBoundary.tsx
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-sm text-[#e6edf3] font-mono flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#a78bfa]" />
            vite.config.ts
          </div>
        </div>
      </section>

      {/* 8. DEPENDENCIES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Dependencies</h2>
        <div className="flex items-center gap-3">
          <div className="bg-[#f59e0b]/20 rounded-lg px-3 py-2 text-sm text-[#f59e0b]">
            Phase 5: Agent Write Flow
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#3ecf8e]/20 rounded-lg px-3 py-2 text-sm text-[#3ecf8e] font-medium">
            Phase 6: Production Hardening (this phase)
          </div>
        </div>
      </section>
    </div>
  );
}
