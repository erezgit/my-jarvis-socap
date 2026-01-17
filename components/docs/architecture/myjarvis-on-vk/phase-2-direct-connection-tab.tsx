"use client";

import { ArrowRight, CheckCircle2, Globe, Zap, Radio } from "lucide-react";

// Phase 2: Direct React-to-Fly Connection - COMPLETED
// Content sourced from: auth-backend-tab.tsx, roadmap-data.ts

export default function Phase2DirectConnectionTab() {
  return (
    <div className="space-y-6">
      {/* 1. HEADER SECTION */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-[#3fb950]">Phase 2: Direct React-to-Fly Connection</h2>
          <span className="text-xs px-3 py-1 rounded-full bg-[#3fb950]/20 text-[#3fb950] font-medium">
            completed
          </span>
        </div>
        <p className="text-sm text-[#8b949e]">
          Modify VK API client to use dynamic fly_app_url instead of static env var.
          React app connects directly to Fly backend - no Vercel proxy needed.
        </p>
      </section>

      {/* 2. WHAT section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What We're Building</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Direct WebSocket and API connection from React app to user's Fly.io backend.
        </p>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
            Dynamic baseUrl from auth state
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
            WebSocket connection using fly_app_url
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
            JWT token in all API requests
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
            ApiProvider context wrapper
          </div>
        </div>
      </section>

      {/* 3. WHY section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Why This Phase Matters</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          <span className="text-[#3fb950] font-medium">After Phase 1</span> (auth),
          we have the user's fly_app_url. Now we need to use it for all API communication.
        </p>
        <p className="text-sm text-[#8b949e]">
          <span className="text-[#58a6ff] font-medium">Enables Phase 3:</span> Two-panel chat UI
          that communicates with the Fly backend via WebSocket.
        </p>
        <div className="mt-4 bg-[#252525] rounded-lg p-3">
          <p className="text-xs text-[#f59e0b]">
            <strong>Key insight:</strong> VK already has an API client - just make baseUrl dynamic from auth state.
          </p>
        </div>
      </section>

      {/* 4. HOW section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Steps</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold text-xs flex-shrink-0">1</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Modify VK API client</div>
              <div className="text-xs text-[#6e7681]">Replace static VITE_API_URL with dynamic fly_app_url from auth</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#3fb950]/20 flex items-center justify-center text-[#3fb950] font-bold text-xs flex-shrink-0">2</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Update WebSocket connection</div>
              <div className="text-xs text-[#6e7681]">Connect to wss://{`{fly_app_url}`}/ws instead of static URL</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#a78bfa]/20 flex items-center justify-center text-[#a78bfa] font-bold text-xs flex-shrink-0">3</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Add JWT to requests</div>
              <div className="text-xs text-[#6e7681]">Authorization: Bearer header on all API calls</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#f0883e]/20 flex items-center justify-center text-[#f0883e] font-bold text-xs flex-shrink-0">4</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Create ApiProvider context</div>
              <div className="text-xs text-[#6e7681]">Wrap workspace with fly_app_url available to all components</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#f85149]/20 flex items-center justify-center text-[#f85149] font-bold text-xs flex-shrink-0">5</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Test WebSocket streaming</div>
              <div className="text-xs text-[#6e7681]">Verify all API calls and WebSocket work with direct connection</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CODE EXAMPLES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Code Examples</h2>

        {/* ApiProvider */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-[#58a6ff] mb-2">context/ApiProvider.tsx</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`interface ApiContextValue {
  baseUrl: string;
  wsUrl: string;
  token: string;
}

const ApiContext = createContext<ApiContextValue | null>(null);

export function ApiProvider({
  baseUrl,
  token,
  children
}: {
  baseUrl: string;
  token: string;
  children: React.ReactNode;
}) {
  const value = useMemo(() => ({
    baseUrl: \`https://\${baseUrl}\`,
    wsUrl: \`wss://\${baseUrl}/ws\`,
    token,
  }), [baseUrl, token]);

  return (
    <ApiContext.Provider value={value}>
      {children}
    </ApiContext.Provider>
  );
}

export function useApiConfig() {
  const context = useContext(ApiContext);
  if (!context) throw new Error('useApiConfig must be used within ApiProvider');
  return context;
}`}</pre>
          </div>
        </div>

        {/* API Client */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-[#3fb950] mb-2">lib/api.ts - Updated</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`// BEFORE: Static URL
// const API_URL = import.meta.env.VITE_API_URL;

// AFTER: Dynamic URL from context
export function createApiClient(baseUrl: string, token: string) {
  return {
    async get(path: string) {
      const res = await fetch(\`\${baseUrl}\${path}\`, {
        headers: {
          'Authorization': \`Bearer \${token}\`,
          'Content-Type': 'application/json',
        },
      });
      return res.json();
    },
    async post(path: string, data: unknown) {
      const res = await fetch(\`\${baseUrl}\${path}\`, {
        method: 'POST',
        headers: {
          'Authorization': \`Bearer \${token}\`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      return res.json();
    },
  };
}`}</pre>
          </div>
        </div>

        {/* WebSocket Client */}
        <div>
          <h3 className="text-sm font-medium text-[#a78bfa] mb-2">lib/websocket.ts - Updated</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`export function createWebSocketClient(wsUrl: string, token: string) {
  // Connect with auth token
  const ws = new WebSocket(\`\${wsUrl}?token=\${token}\`);

  ws.onopen = () => {
    console.log('Connected to Fly backend');
  };

  ws.onerror = (error) => {
    console.error('WebSocket error:', error);
  };

  return ws;
}

// Usage in component
function ChatPanel() {
  const { wsUrl, token } = useApiConfig();
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    wsRef.current = createWebSocketClient(wsUrl, token);
    return () => wsRef.current?.close();
  }, [wsUrl, token]);
}`}</pre>
          </div>
        </div>
      </section>

      {/* 6. KEY FILES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Files</h2>
        <div className="space-y-2">
          <div className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
            <Globe className="w-4 h-4 text-[#58a6ff]" />
            <span className="text-sm text-[#e6edf3] font-mono">context/ApiProvider.tsx</span>
            <span className="text-xs text-[#6e7681] ml-auto">New file</span>
          </div>
          <div className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
            <Zap className="w-4 h-4 text-[#3fb950]" />
            <span className="text-sm text-[#e6edf3] font-mono">lib/api.ts</span>
            <span className="text-xs text-[#6e7681] ml-auto">Modified</span>
          </div>
          <div className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
            <Radio className="w-4 h-4 text-[#a78bfa]" />
            <span className="text-sm text-[#e6edf3] font-mono">lib/websocket.ts</span>
            <span className="text-xs text-[#6e7681] ml-auto">Modified</span>
          </div>
        </div>
      </section>

      {/* 7. DEPENDENCIES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Dependencies</h2>
        <div className="flex items-center gap-3">
          <div className="bg-[#3fb950]/20 rounded-lg px-3 py-2 text-sm text-[#3fb950]">
            Phase 1: Auth (fly_app_url)
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#3fb950]/20 rounded-lg px-3 py-2 text-sm text-[#3fb950] font-medium">
            Phase 2: Direct Connection (this phase)
          </div>
        </div>
      </section>

      {/* What We DON'T Need */}
      <section className="bg-[#f85149]/10 rounded-xl p-6 border border-[#f85149]/30">
        <h2 className="text-lg font-semibold text-[#f85149] mb-4">What We Don't Need</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>Vercel proxy routes</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>Next.js API routes</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>Static VITE_API_URL</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>Complex middleware</span>
          </div>
        </div>
      </section>
    </div>
  );
}
