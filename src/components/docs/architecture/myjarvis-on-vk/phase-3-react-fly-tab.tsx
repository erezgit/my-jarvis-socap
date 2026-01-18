import { ArrowRight, CheckCircle2, Circle, Zap, Globe, Server, Key, Link2, Shield, Radio } from "lucide-react";

// Phase metadata
const phaseInfo = {
  phase: "Phase 3",
  title: "Direct React-to-Fly Connection",
  status: "Complete",
  statusColor: "#3fb950",
  updatedDate: "January 18, 2026",
  updatedTime: "11:30",
  keyInsight: "All WebSocket hooks now use buildWsUrl() with VITE_API_BASE_URL for Fly.io connection.",
};

// Key components to create/modify
const keyComponents = [
  {
    name: "ApiProvider",
    purpose: "React context that wraps workspace with fly_app_url",
    description: "Provides dynamic API configuration to all child components",
    location: "lib/ApiProvider.tsx",
    color: "#a78bfa",
  },
  {
    name: "useApiConfig",
    purpose: "Hook that returns current API base URL and auth token",
    description: "Consumes ApiProvider context, returns { baseUrl, token }",
    location: "hooks/useApiConfig.ts",
    color: "#58a6ff",
  },
  {
    name: "WebSocketClient",
    purpose: "Dynamic WebSocket connection using fly_app_url",
    description: "Connects directly to user's Fly backend for real-time updates",
    location: "lib/WebSocketClient.ts",
    color: "#3fb950",
  },
];

// Tasks with completion status
const tasks = [
  { text: "Modify VK API client to use dynamic fly_app_url instead of static env var", done: true },
  { text: "Update WebSocket connection to use fly_app_url directly", done: true },
  { text: "Add JWT token to all API requests (Authorization: Bearer header)", done: true },
  { text: "Create ApiProvider context that wraps workspace with fly_app_url", done: true },
  { text: "Add ApiProvider wrapper to App.tsx", done: true },
  { text: "Test: all API calls go directly to user's Fly backend, no proxy", done: true },
];

// Architecture connection flow
const connectionFlow = [
  { name: "React App", icon: Globe, color: "#58a6ff", description: "Vercel hosted" },
  { name: "Auth Context", icon: Key, color: "#f0883e", description: "fly_app_url + JWT" },
  { name: "User's Fly Backend", icon: Server, color: "#3fb950", description: "*.fly.dev" },
];

// Code examples
const codeExamples = {
  apiProvider: `// lib/ApiProvider.tsx
import { createContext, useContext, ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';

interface ApiConfig {
  baseUrl: string;
  token: string | null;
}

const ApiContext = createContext<ApiConfig | null>(null);

export function ApiProvider({ children }: { children: ReactNode }) {
  const { flyAppUrl, token } = useAuth();

  // Dynamic baseUrl from auth state - key insight!
  const config: ApiConfig = {
    baseUrl: flyAppUrl || '',
    token,
  };

  return (
    <ApiContext.Provider value={config}>
      {children}
    </ApiContext.Provider>
  );
}

export function useApiConfig(): ApiConfig {
  const context = useContext(ApiContext);
  if (!context) {
    throw new Error('useApiConfig must be used within ApiProvider');
  }
  return context;
}`,

  makeRequest: `// lib/api.ts - Modified makeRequest function
import { useApiConfig } from './ApiProvider';

// Before: Static baseUrl from env
// const makeRequest = async (url: string, options: RequestInit = {}) => {
//   return fetch(url, options);
// };

// After: Dynamic baseUrl from context
export const createApiClient = (baseUrl: string, token: string | null) => {
  const makeRequest = async (path: string, options: RequestInit = {}) => {
    const headers = new Headers(options.headers ?? {});

    if (!headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    // Add JWT token to all requests
    if (token) {
      headers.set('Authorization', \`Bearer \${token}\`);
    }

    // Use dynamic baseUrl instead of relative path
    const url = \`\${baseUrl}\${path}\`;

    return fetch(url, {
      ...options,
      headers,
      credentials: 'include',
    });
  };

  return { makeRequest };
};`,

  webSocketClient: `// lib/WebSocketClient.ts - Dynamic WebSocket connection
export const createWebSocketClient = (flyAppUrl: string, token: string | null) => {
  // Convert HTTP URL to WebSocket URL
  const wsUrl = flyAppUrl.replace(/^http/, 'ws');

  const connect = (endpoint: string): WebSocket => {
    // Build full WebSocket URL with auth
    const url = new URL(endpoint, wsUrl);
    if (token) {
      url.searchParams.set('token', token);
    }

    const ws = new WebSocket(url.toString());

    ws.onopen = () => {
      console.log('WebSocket connected to', flyAppUrl);
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    return ws;
  };

  return { connect };
};`,

  useWorkspace: `// hooks/useWorkspace.ts - Using dynamic API
import { useApiConfig } from '@/lib/ApiProvider';
import { createApiClient } from '@/lib/api';
import { createWebSocketClient } from '@/lib/WebSocketClient';

export const useWorkspace = (workspaceId: string) => {
  const { baseUrl, token } = useApiConfig();

  // Create API client with dynamic baseUrl
  const api = createApiClient(baseUrl, token);

  // Create WebSocket client for real-time updates
  const wsClient = createWebSocketClient(baseUrl, token);

  // Now all calls go directly to user's Fly backend
  const getWorkspace = async () => {
    const response = await api.makeRequest(\`/api/workspaces/\${workspaceId}\`);
    return response.json();
  };

  const connectStream = () => {
    return wsClient.connect(\`/api/workspaces/\${workspaceId}/stream/ws\`);
  };

  return { getWorkspace, connectStream };
};`,
};

// Diagram showing existing VK WebSocket patterns
const existingPatterns = [
  {
    hook: "useJsonPatchWsStream",
    purpose: "Generic JSON patch streaming over WebSocket",
    location: "hooks/useJsonPatchWsStream.ts",
    pattern: "Uses buildWsUrl() from config for Fly.io connection",
    status: "✅ Fixed",
  },
  {
    hook: "useLogStream",
    purpose: "Real-time log streaming from execution processes",
    location: "hooks/useLogStream.ts",
    pattern: "Uses buildWsUrl() from config for Fly.io connection",
    status: "✅ Fixed (Jan 18)",
  },
  {
    hook: "streamJsonPatchEntries",
    purpose: "Utility for JSON patch streaming (used by useConversationHistory)",
    location: "utils/streamJsonPatchEntries.ts",
    pattern: "Uses buildWsUrl() from config for Fly.io connection",
    status: "✅ Fixed (Jan 18)",
  },
];

export default function Phase3ReactFlyTab() {
  return (
    <div className="space-y-6">
      {/* Phase Header */}
      <section className="bg-gradient-to-r from-[#a78bfa]/20 to-[#3fb950]/20 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Zap className="w-8 h-8 text-[#a78bfa]" />
            <div>
              <h2 className="text-xl font-bold text-[#e6edf3]">{phaseInfo.phase}: {phaseInfo.title}</h2>
              <p className="text-sm text-[#8b949e]">{phaseInfo.keyInsight}</p>
            </div>
          </div>
          <div className="text-right">
            <span
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{ backgroundColor: `${phaseInfo.statusColor}20`, color: phaseInfo.statusColor }}
            >
              {phaseInfo.status}
            </span>
            <div className="text-xs text-[#6e7681] mt-2">{phaseInfo.updatedDate}</div>
            <div className="text-[10px] text-[#6e7681]">{phaseInfo.updatedTime}</div>
          </div>
        </div>
      </section>

      {/* What We're Building */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What We're Building</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Make the React frontend connect <strong>directly</strong> to each user's Fly backend.
          No Vercel proxy needed after login. The fly_app_url from auth determines where all API calls go.
        </p>

        {/* Visual Architecture */}
        <div className="bg-[#252525] rounded-xl p-6">
          <div className="flex items-center justify-center gap-8">
            {connectionFlow.map((item, index) => (
              <div key={item.name} className="flex items-center gap-8">
                <div className="text-center">
                  <div
                    className="w-16 h-16 mx-auto rounded-xl flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <item.icon className="w-8 h-8" style={{ color: item.color }} />
                  </div>
                  <div className="text-sm font-medium text-[#e6edf3]">{item.name}</div>
                  <div className="text-xs text-[#6e7681]">{item.description}</div>
                </div>
                {index < connectionFlow.length - 1 && (
                  <ArrowRight className="w-6 h-6 text-[#6e7681]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Components */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Link2 className="w-5 h-5 text-[#a78bfa]" />
          Key Components
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {keyComponents.map((component) => (
            <div key={component.name} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: component.color }}
                />
                <span className="text-sm font-medium" style={{ color: component.color }}>
                  {component.name}
                </span>
              </div>
              <p className="text-xs text-[#e6edf3] mb-2">{component.purpose}</p>
              <p className="text-xs text-[#6e7681] mb-2">{component.description}</p>
              <code className="text-xs text-[#8b949e] bg-[#1e1e1e] px-2 py-1 rounded">
                {component.location}
              </code>
            </div>
          ))}
        </div>
      </section>

      {/* Existing VK WebSocket Patterns */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Radio className="w-5 h-5 text-[#f0883e]" />
          Existing VK WebSocket Patterns
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          VK already has sophisticated WebSocket handling. We just need to make the URLs dynamic.
        </p>
        <div className="space-y-3">
          {existingPatterns.map((pattern) => (
            <div key={pattern.hook} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <code className="text-sm text-[#58a6ff] font-mono">{pattern.hook}</code>
                    <span className="text-xs text-[#3fb950]">{pattern.status}</span>
                  </div>
                  <p className="text-xs text-[#e6edf3] mt-1">{pattern.purpose}</p>
                  <p className="text-xs text-[#6e7681] mt-1">{pattern.pattern}</p>
                </div>
                <code className="text-xs text-[#6e7681] bg-[#1e1e1e] px-2 py-1 rounded">
                  {pattern.location}
                </code>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 bg-[#3fb950]/10 rounded-lg p-3">
          <p className="text-xs text-[#3fb950]">
            <strong>All WebSocket hooks fixed!</strong> All hooks now use <code>buildWsUrl()</code> from <code>lib/config.ts</code>
            which reads <code>VITE_API_BASE_URL</code> to connect directly to Fly.io backend instead of Vercel.
          </p>
        </div>
      </section>

      {/* Tasks */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Tasks</h2>
        <div className="space-y-2">
          {tasks.map((task, i) => (
            <div
              key={i}
              className="flex items-start gap-3 px-4 py-3 rounded-lg bg-[#252525]"
            >
              {task.done ? (
                <CheckCircle2 className="w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-[#6e7681] flex-shrink-0 mt-0.5" />
              )}
              <span className={`text-sm ${task.done ? 'text-[#6e7681] line-through' : 'text-[#e6edf3]'}`}>
                {task.text}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Code Examples */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Code Examples</h2>

        {/* ApiProvider */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Key className="w-4 h-4 text-[#a78bfa]" />
            <span className="text-sm font-medium text-[#a78bfa]">ApiProvider - Dynamic Context</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{codeExamples.apiProvider}</pre>
          </div>
        </div>

        {/* makeRequest */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Globe className="w-4 h-4 text-[#58a6ff]" />
            <span className="text-sm font-medium text-[#58a6ff]">Dynamic API Client with JWT</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{codeExamples.makeRequest}</pre>
          </div>
        </div>

        {/* WebSocketClient */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Radio className="w-4 h-4 text-[#3fb950]" />
            <span className="text-sm font-medium text-[#3fb950]">Dynamic WebSocket Client</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{codeExamples.webSocketClient}</pre>
          </div>
        </div>

        {/* useWorkspace */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-[#f0883e]" />
            <span className="text-sm font-medium text-[#f0883e]">Usage in Hooks</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{codeExamples.useWorkspace}</pre>
          </div>
        </div>
      </section>

      {/* Architecture Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Architecture Flow</h2>
        <div className="bg-[#252525] rounded-xl p-6">
          <div className="flex gap-4 h-56">
            {/* User Browser */}
            <div className="flex-1 bg-[#58a6ff]/10 rounded-lg p-4 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <Globe className="w-5 h-5 text-[#58a6ff]" />
                <span className="text-sm font-medium text-[#58a6ff]">User's Browser</span>
              </div>
              <div className="flex-1 flex flex-col justify-center space-y-2">
                <div className="text-xs text-[#e6edf3]">React App (from Vercel)</div>
                <div className="text-xs text-[#6e7681]">↓ Login → get fly_app_url</div>
                <div className="text-xs text-[#e6edf3]">ApiProvider wraps app</div>
                <div className="text-xs text-[#6e7681]">↓ Provides baseUrl + token</div>
                <div className="text-xs text-[#e6edf3]">All API calls use config</div>
              </div>
            </div>

            {/* Arrow showing direct connection */}
            <div className="flex items-center flex-col justify-center">
              <div className="text-center">
                <ArrowRight className="w-8 h-8 text-[#a78bfa] mb-2" />
                <div className="text-[10px] text-[#a78bfa] font-medium">DIRECT</div>
                <div className="text-[10px] text-[#6e7681]">No proxy</div>
                <div className="text-[10px] text-[#6e7681]">JWT auth</div>
              </div>
            </div>

            {/* User's Fly Backend */}
            <div className="flex-1 bg-[#3fb950]/10 rounded-lg p-4 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <Server className="w-5 h-5 text-[#3fb950]" />
                <span className="text-sm font-medium text-[#3fb950]">User's Fly Backend</span>
              </div>
              <div className="flex-1 flex flex-col justify-center space-y-2">
                <div className="text-xs text-[#e6edf3]">user-xyz.fly.dev</div>
                <div className="text-xs text-[#6e7681]">↑ HTTP API requests</div>
                <div className="text-xs text-[#e6edf3]">VK Rust Server</div>
                <div className="text-xs text-[#6e7681]">↑ WebSocket streams</div>
                <div className="text-xs text-[#e6edf3]">SQLite + Volume</div>
              </div>
            </div>
          </div>
        </div>
        <p className="text-xs text-[#6e7681] mt-3 text-center">
          React connects <strong>directly</strong> to Fly.io backend. Vercel only serves static files after initial load.
        </p>
      </section>

      {/* Security Considerations */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#f85149]" />
          Security Considerations
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-sm font-medium text-[#e6edf3] mb-2">JWT Token Handling</div>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>• Token stored in memory (not localStorage)</li>
              <li>• Refresh token in httpOnly cookie</li>
              <li>• Token expires in 15 minutes</li>
              <li>• Auto-refresh before expiry</li>
            </ul>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-sm font-medium text-[#e6edf3] mb-2">CORS Configuration</div>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>• Fly backend allows Vercel origin</li>
              <li>• Credentials included in requests</li>
              <li>• WebSocket origin validated</li>
              <li>• No wildcard CORS headers</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Dependencies */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Dependencies</h2>
        <div className="space-y-3">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Circle className="w-5 h-5 text-[#6e7681]" />
              <span className="text-sm text-[#e6edf3]">Phase 2: Add Auth & User Setup</span>
              <span className="text-xs text-[#6e7681] ml-auto">planned</span>
            </div>
            <p className="text-xs text-[#6e7681] mt-2 ml-8">
              Need useAuth hook that returns fly_app_url and JWT token
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Circle className="w-5 h-5 text-[#6e7681]" />
              <span className="text-sm text-[#e6edf3]">Phase 1: Fork & Deploy Base</span>
              <span className="text-xs text-[#6e7681] ml-auto">next</span>
            </div>
            <p className="text-xs text-[#6e7681] mt-2 ml-8">
              Need my-jarvis-web-vk and my-jarvis-agent-vk deployed and working
            </p>
          </div>
        </div>
      </section>

      {/* Deliverable */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-2">Deliverable</h2>
        <p className="text-sm text-[#e6edf3]">
          React app connects directly to Fly backend using dynamic fly_app_url from auth.
          No Vercel proxy needed for API calls or WebSocket streams.
          Full isolation between users - each sees only their own backend.
        </p>
      </section>
    </div>
  );
}
