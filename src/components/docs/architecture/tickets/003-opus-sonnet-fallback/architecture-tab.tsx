"use client";

import { Server, ArrowRight, Clock, AlertTriangle, Database, Code } from "lucide-react";

export default function ArchitectureTab() {
  return (
    <div className="space-y-6">
      {/* Architecture Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 text-center">
          Model Fallback Flow
        </h2>

        <div className="bg-[#161b22] rounded-lg p-6 font-mono text-xs border border-[#333]">
          <div className="flex items-center justify-between gap-4">
            {/* Request */}
            <div className="bg-[#252525] rounded-lg p-3 text-center flex-1">
              <div className="text-[#8b949e] text-xs mb-1">User Request</div>
              <div className="text-[#e6edf3]">chat.ts</div>
            </div>

            <ArrowRight className="w-4 h-4 text-[#6e7681]" />

            {/* Check State */}
            <div className="bg-[#58a6ff]/10 border border-[#58a6ff] rounded-lg p-3 text-center flex-1">
              <div className="text-[#58a6ff] text-xs mb-1">Check State</div>
              <div className="text-[#e6edf3]">userModelOverride</div>
              <div className="text-[#6e7681] text-xs mt-1">Map&lt;userId, ModelState&gt;</div>
            </div>

            <ArrowRight className="w-4 h-4 text-[#6e7681]" />

            {/* Model Selection */}
            <div className="bg-[#a78bfa]/10 border border-[#a78bfa] rounded-lg p-3 text-center flex-1">
              <div className="text-[#a78bfa] text-xs mb-1">Select Model</div>
              <div className="text-[#e6edf3]">Opus or Sonnet</div>
              <div className="text-[#6e7681] text-xs mt-1">Based on state + time</div>
            </div>

            <ArrowRight className="w-4 h-4 text-[#6e7681]" />

            {/* API Call */}
            <div className="bg-[#3fb950]/10 border border-[#3fb950] rounded-lg p-3 text-center flex-1">
              <div className="text-[#3fb950] text-xs mb-1">API Call</div>
              <div className="text-[#e6edf3]">Claude SDK</div>
            </div>
          </div>

          {/* Error Path */}
          <div className="mt-6 pt-4 border-t border-[#333]">
            <div className="text-center text-[#f59e0b] text-xs mb-3">On 429 Error (Rate Limit)</div>
            <div className="flex items-center justify-center gap-4">
              <div className="bg-[#f59e0b]/10 border border-[#f59e0b] rounded-lg p-2 text-center">
                <div className="text-[#f59e0b]">Catch Error</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#6e7681]" />
              <div className="bg-[#f59e0b]/10 border border-[#f59e0b] rounded-lg p-2 text-center">
                <div className="text-[#f59e0b]">Set Flag + Timestamp</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#6e7681]" />
              <div className="bg-[#3fb950]/10 border border-[#3fb950] rounded-lg p-2 text-center">
                <div className="text-[#3fb950]">Retry with Sonnet</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* State Structure */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-[#58a6ff]" />
          State Structure
        </h2>

        <div className="bg-[#252525] rounded-lg p-4 font-mono text-xs">
          <pre className="text-[#e6edf3]">{`// Per-user model state (in-memory)
interface ModelState {
  useSonnet: boolean;      // Currently using Sonnet?
  switchedAt: number;      // Timestamp when switched
}

// Map: userId -> ModelState
const userModelOverride = new Map<string, ModelState>();`}</pre>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-3">
            <div className="text-sm font-medium text-[#58a6ff] mb-2">Why In-Memory?</div>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>Simple - no database changes needed</li>
              <li>Fast - no I/O for model selection</li>
              <li>Auto-clears on deploy (desired behavior)</li>
            </ul>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <div className="text-sm font-medium text-[#3fb950] mb-2">Why Per-User?</div>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>Each user has their own Opus quota</li>
              <li>User A's limit doesn't affect User B</li>
              <li>Clean isolation of state</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Error Detection */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#f59e0b]" />
          Error Detection Logic
        </h2>

        <div className="space-y-4">
          <div className="bg-[#252525] rounded-lg p-4 font-mono text-xs">
            <pre className="text-[#e6edf3]">{`function isRateLimitError(error: unknown): boolean {
  const msg = String(error?.message || error).toLowerCase();
  return msg.includes("rate") ||
         msg.includes("limit") ||
         msg.includes("429") ||
         msg.includes("exceeded") ||
         msg.includes("quota");
}`}</pre>
          </div>

          <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-4">
            <div className="text-sm font-medium text-[#f59e0b] mb-2">Why String Matching?</div>
            <div className="text-xs text-[#8b949e]">
              <p>We use keyword matching because:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>SDK error shape varies between versions</li>
                <li>OAuth vs API key errors may differ</li>
                <li>Robust against future SDK changes</li>
                <li>Simple and easy to extend</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Time-Based Reset */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#a78bfa]" />
          Time-Based Reset
        </h2>

        <div className="space-y-4">
          <div className="bg-[#252525] rounded-lg p-4 font-mono text-xs">
            <pre className="text-[#e6edf3]">{`const RESET_INTERVAL_MS = 2.5 * 60 * 60 * 1000; // 2.5 hours

function shouldTryOpus(state: ModelState | undefined): boolean {
  if (!state?.useSonnet) return true;  // Never switched

  const elapsed = Date.now() - state.switchedAt;
  return elapsed > RESET_INTERVAL_MS;  // Try Opus again
}`}</pre>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-3">
              <div className="text-sm font-medium text-[#a78bfa] mb-1">Why 2.5 Hours?</div>
              <div className="text-xs text-[#8b949e]">
                Anthropic uses a 5-hour rolling window. Checking at half that time
                ensures we try Opus again reasonably soon after quota resets.
              </div>
            </div>
            <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-3">
              <div className="text-sm font-medium text-[#58a6ff] mb-1">Conservative Approach</div>
              <div className="text-xs text-[#8b949e]">
                If Opus fails again, we immediately fall back to Sonnet.
                No harm in trying - users get Opus back ASAP.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Integration Point */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-[#3fb950]" />
          Integration Point
        </h2>

        <div className="space-y-4">
          <div className="text-sm text-[#8b949e]">
            File: <code className="text-[#e6edf3]">my-jarvis-agent/lib/claude-webui-server/handlers/chat.ts</code>
          </div>

          <div className="bg-[#252525] rounded-lg p-4 font-mono text-xs">
            <div className="text-[#6e7681] mb-2">// Line ~151: Model selection</div>
            <pre className="text-[#e6edf3]">{`const queryOptions = {
  // ... other options
  model: getModelForUser(userId),  // Returns Opus or Sonnet
};`}</pre>
          </div>

          <div className="bg-[#252525] rounded-lg p-4 font-mono text-xs">
            <div className="text-[#6e7681] mb-2">// Catch block: Handle 429</div>
            <pre className="text-[#e6edf3]">{`} catch (error) {
  if (isRateLimitError(error)) {
    switchToSonnet(userId);
    // Inform user to retry (or auto-retry)
  }
  // ... existing error handling
}`}</pre>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Benefits of This Approach</h2>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">~20</div>
            <div className="text-sm text-[#3fb950] font-medium">Lines of Code</div>
            <div className="text-xs text-[#6e7681] mt-1">Minimal complexity</div>
          </div>
          <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">0</div>
            <div className="text-sm text-[#58a6ff] font-medium">DB Changes</div>
            <div className="text-xs text-[#6e7681] mt-1">In-memory only</div>
          </div>
          <div className="bg-[#a78bfa]/10 border border-[#a78bfa]/30 rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">Auto</div>
            <div className="text-sm text-[#a78bfa] font-medium">Recovery</div>
            <div className="text-xs text-[#6e7681] mt-1">Time-based reset</div>
          </div>
        </div>
      </section>
    </div>
  );
}
