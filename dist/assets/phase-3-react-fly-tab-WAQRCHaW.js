import{d as p,j as e,Z as r,e as i,S as x,A as c,c as h,b as f}from"./index-DlATOIPv.js";import{K as m}from"./key-B1v2g6O6.js";import{R as o}from"./radio-phJ7HKQn.js";import{C as n}from"./circle-CMleNni_.js";/**
 * @license lucide-react v0.539.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],b=p("link-2",u),t={phase:"Phase 3",title:"Direct React-to-Fly Connection",status:"Complete",statusColor:"#3fb950",updatedDate:"January 18, 2026",updatedTime:"11:30",keyInsight:"All WebSocket hooks now use buildWsUrl() with VITE_API_BASE_URL for Fly.io connection."},j=[{name:"ApiProvider",purpose:"React context that wraps workspace with fly_app_url",description:"Provides dynamic API configuration to all child components",location:"lib/ApiProvider.tsx",color:"#a78bfa"},{name:"useApiConfig",purpose:"Hook that returns current API base URL and auth token",description:"Consumes ApiProvider context, returns { baseUrl, token }",location:"hooks/useApiConfig.ts",color:"#58a6ff"},{name:"WebSocketClient",purpose:"Dynamic WebSocket connection using fly_app_url",description:"Connects directly to user's Fly backend for real-time updates",location:"lib/WebSocketClient.ts",color:"#3fb950"}],N=[{text:"Modify VK API client to use dynamic fly_app_url instead of static env var",done:!0},{text:"Update WebSocket connection to use fly_app_url directly",done:!0},{text:"Add JWT token to all API requests (Authorization: Bearer header)",done:!0},{text:"Create ApiProvider context that wraps workspace with fly_app_url",done:!0},{text:"Add ApiProvider wrapper to App.tsx",done:!0},{text:"Test: all API calls go directly to user's Fly backend, no proxy",done:!0}],d=[{name:"React App",icon:i,color:"#58a6ff",description:"Vercel hosted"},{name:"Auth Context",icon:m,color:"#f0883e",description:"fly_app_url + JWT"},{name:"User's Fly Backend",icon:x,color:"#3fb950",description:"*.fly.dev"}],a={apiProvider:`// lib/ApiProvider.tsx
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
}`,makeRequest:`// lib/api.ts - Modified makeRequest function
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
};`,webSocketClient:`// lib/WebSocketClient.ts - Dynamic WebSocket connection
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
};`,useWorkspace:`// hooks/useWorkspace.ts - Using dynamic API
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
};`},g=[{hook:"useJsonPatchWsStream",purpose:"Generic JSON patch streaming over WebSocket",location:"hooks/useJsonPatchWsStream.ts",pattern:"Uses buildWsUrl() from config for Fly.io connection",status:"✅ Fixed"},{hook:"useLogStream",purpose:"Real-time log streaming from execution processes",location:"hooks/useLogStream.ts",pattern:"Uses buildWsUrl() from config for Fly.io connection",status:"✅ Fixed (Jan 18)"},{hook:"streamJsonPatchEntries",purpose:"Utility for JSON patch streaming (used by useConversationHistory)",location:"utils/streamJsonPatchEntries.ts",pattern:"Uses buildWsUrl() from config for Fly.io connection",status:"✅ Fixed (Jan 18)"}];function A(){return e.jsxs("div",{className:"space-y-6",children:[e.jsx("section",{className:"bg-gradient-to-r from-[#a78bfa]/20 to-[#3fb950]/20 rounded-xl p-6",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx(r,{className:"w-8 h-8 text-[#a78bfa]"}),e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-[#e6edf3]",children:[t.phase,": ",t.title]}),e.jsx("p",{className:"text-sm text-[#8b949e]",children:t.keyInsight})]})]}),e.jsxs("div",{className:"text-right",children:[e.jsx("span",{className:"text-xs px-3 py-1 rounded-full font-medium",style:{backgroundColor:`${t.statusColor}20`,color:t.statusColor},children:t.status}),e.jsx("div",{className:"text-xs text-[#6e7681] mt-2",children:t.updatedDate}),e.jsx("div",{className:"text-[10px] text-[#6e7681]",children:t.updatedTime})]})]})}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"What We're Building"}),e.jsxs("p",{className:"text-sm text-[#8b949e] mb-6",children:["Make the React frontend connect ",e.jsx("strong",{children:"directly"})," to each user's Fly backend. No Vercel proxy needed after login. The fly_app_url from auth determines where all API calls go."]}),e.jsx("div",{className:"bg-[#252525] rounded-xl p-6",children:e.jsx("div",{className:"flex items-center justify-center gap-8",children:d.map((s,l)=>e.jsxs("div",{className:"flex items-center gap-8",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"w-16 h-16 mx-auto rounded-xl flex items-center justify-center mb-3",style:{backgroundColor:`${s.color}20`},children:e.jsx(s.icon,{className:"w-8 h-8",style:{color:s.color}})}),e.jsx("div",{className:"text-sm font-medium text-[#e6edf3]",children:s.name}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:s.description})]}),l<d.length-1&&e.jsx(c,{className:"w-6 h-6 text-[#6e7681]"})]},s.name))})})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2",children:[e.jsx(b,{className:"w-5 h-5 text-[#a78bfa]"}),"Key Components"]}),e.jsx("div",{className:"grid grid-cols-3 gap-4",children:j.map(s=>e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx("div",{className:"w-2 h-2 rounded-full",style:{backgroundColor:s.color}}),e.jsx("span",{className:"text-sm font-medium",style:{color:s.color},children:s.name})]}),e.jsx("p",{className:"text-xs text-[#e6edf3] mb-2",children:s.purpose}),e.jsx("p",{className:"text-xs text-[#6e7681] mb-2",children:s.description}),e.jsx("code",{className:"text-xs text-[#8b949e] bg-[#1e1e1e] px-2 py-1 rounded",children:s.location})]},s.name))})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2",children:[e.jsx(o,{className:"w-5 h-5 text-[#f0883e]"}),"Existing VK WebSocket Patterns"]}),e.jsx("p",{className:"text-sm text-[#8b949e] mb-4",children:"VK already has sophisticated WebSocket handling. We just need to make the URLs dynamic."}),e.jsx("div",{className:"space-y-3",children:g.map(s=>e.jsx("div",{className:"bg-[#252525] rounded-lg p-4",children:e.jsxs("div",{className:"flex items-start justify-between",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("code",{className:"text-sm text-[#58a6ff] font-mono",children:s.hook}),e.jsx("span",{className:"text-xs text-[#3fb950]",children:s.status})]}),e.jsx("p",{className:"text-xs text-[#e6edf3] mt-1",children:s.purpose}),e.jsx("p",{className:"text-xs text-[#6e7681] mt-1",children:s.pattern})]}),e.jsx("code",{className:"text-xs text-[#6e7681] bg-[#1e1e1e] px-2 py-1 rounded",children:s.location})]})},s.hook))}),e.jsx("div",{className:"mt-4 bg-[#3fb950]/10 rounded-lg p-3",children:e.jsxs("p",{className:"text-xs text-[#3fb950]",children:[e.jsx("strong",{children:"All WebSocket hooks fixed!"})," All hooks now use ",e.jsx("code",{children:"buildWsUrl()"})," from ",e.jsx("code",{children:"lib/config.ts"}),"which reads ",e.jsx("code",{children:"VITE_API_BASE_URL"})," to connect directly to Fly.io backend instead of Vercel."]})})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Tasks"}),e.jsx("div",{className:"space-y-2",children:N.map((s,l)=>e.jsxs("div",{className:"flex items-start gap-3 px-4 py-3 rounded-lg bg-[#252525]",children:[s.done?e.jsx(h,{className:"w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5"}):e.jsx(n,{className:"w-5 h-5 text-[#6e7681] flex-shrink-0 mt-0.5"}),e.jsx("span",{className:`text-sm ${s.done?"text-[#6e7681] line-through":"text-[#e6edf3]"}`,children:s.text})]},l))})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Code Examples"}),e.jsxs("div",{className:"mb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(m,{className:"w-4 h-4 text-[#a78bfa]"}),e.jsx("span",{className:"text-sm font-medium text-[#a78bfa]",children:"ApiProvider - Dynamic Context"})]}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:a.apiProvider})})]}),e.jsxs("div",{className:"mb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(i,{className:"w-4 h-4 text-[#58a6ff]"}),e.jsx("span",{className:"text-sm font-medium text-[#58a6ff]",children:"Dynamic API Client with JWT"})]}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:a.makeRequest})})]}),e.jsxs("div",{className:"mb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(o,{className:"w-4 h-4 text-[#3fb950]"}),e.jsx("span",{className:"text-sm font-medium text-[#3fb950]",children:"Dynamic WebSocket Client"})]}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:a.webSocketClient})})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(r,{className:"w-4 h-4 text-[#f0883e]"}),e.jsx("span",{className:"text-sm font-medium text-[#f0883e]",children:"Usage in Hooks"})]}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:a.useWorkspace})})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Architecture Flow"}),e.jsx("div",{className:"bg-[#252525] rounded-xl p-6",children:e.jsxs("div",{className:"flex gap-4 h-56",children:[e.jsxs("div",{className:"flex-1 bg-[#58a6ff]/10 rounded-lg p-4 flex flex-col",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx(i,{className:"w-5 h-5 text-[#58a6ff]"}),e.jsx("span",{className:"text-sm font-medium text-[#58a6ff]",children:"User's Browser"})]}),e.jsxs("div",{className:"flex-1 flex flex-col justify-center space-y-2",children:[e.jsx("div",{className:"text-xs text-[#e6edf3]",children:"React App (from Vercel)"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"↓ Login → get fly_app_url"}),e.jsx("div",{className:"text-xs text-[#e6edf3]",children:"ApiProvider wraps app"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"↓ Provides baseUrl + token"}),e.jsx("div",{className:"text-xs text-[#e6edf3]",children:"All API calls use config"})]})]}),e.jsx("div",{className:"flex items-center flex-col justify-center",children:e.jsxs("div",{className:"text-center",children:[e.jsx(c,{className:"w-8 h-8 text-[#a78bfa] mb-2"}),e.jsx("div",{className:"text-[10px] text-[#a78bfa] font-medium",children:"DIRECT"}),e.jsx("div",{className:"text-[10px] text-[#6e7681]",children:"No proxy"}),e.jsx("div",{className:"text-[10px] text-[#6e7681]",children:"JWT auth"})]})}),e.jsxs("div",{className:"flex-1 bg-[#3fb950]/10 rounded-lg p-4 flex flex-col",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx(x,{className:"w-5 h-5 text-[#3fb950]"}),e.jsx("span",{className:"text-sm font-medium text-[#3fb950]",children:"User's Fly Backend"})]}),e.jsxs("div",{className:"flex-1 flex flex-col justify-center space-y-2",children:[e.jsx("div",{className:"text-xs text-[#e6edf3]",children:"user-xyz.fly.dev"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"↑ HTTP API requests"}),e.jsx("div",{className:"text-xs text-[#e6edf3]",children:"VK Rust Server"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"↑ WebSocket streams"}),e.jsx("div",{className:"text-xs text-[#e6edf3]",children:"SQLite + Volume"})]})]})]})}),e.jsxs("p",{className:"text-xs text-[#6e7681] mt-3 text-center",children:["React connects ",e.jsx("strong",{children:"directly"})," to Fly.io backend. Vercel only serves static files after initial load."]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2",children:[e.jsx(f,{className:"w-5 h-5 text-[#f85149]"}),"Security Considerations"]}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsx("div",{className:"text-sm font-medium text-[#e6edf3] mb-2",children:"JWT Token Handling"}),e.jsxs("ul",{className:"text-xs text-[#8b949e] space-y-1",children:[e.jsx("li",{children:"• Token stored in memory (not localStorage)"}),e.jsx("li",{children:"• Refresh token in httpOnly cookie"}),e.jsx("li",{children:"• Token expires in 15 minutes"}),e.jsx("li",{children:"• Auto-refresh before expiry"})]})]}),e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsx("div",{className:"text-sm font-medium text-[#e6edf3] mb-2",children:"CORS Configuration"}),e.jsxs("ul",{className:"text-xs text-[#8b949e] space-y-1",children:[e.jsx("li",{children:"• Fly backend allows Vercel origin"}),e.jsx("li",{children:"• Credentials included in requests"}),e.jsx("li",{children:"• WebSocket origin validated"}),e.jsx("li",{children:"• No wildcard CORS headers"})]})]})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Dependencies"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(n,{className:"w-5 h-5 text-[#6e7681]"}),e.jsx("span",{className:"text-sm text-[#e6edf3]",children:"Phase 2: Add Auth & User Setup"}),e.jsx("span",{className:"text-xs text-[#6e7681] ml-auto",children:"planned"})]}),e.jsx("p",{className:"text-xs text-[#6e7681] mt-2 ml-8",children:"Need useAuth hook that returns fly_app_url and JWT token"})]}),e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(n,{className:"w-5 h-5 text-[#6e7681]"}),e.jsx("span",{className:"text-sm text-[#e6edf3]",children:"Phase 1: Fork & Deploy Base"}),e.jsx("span",{className:"text-xs text-[#6e7681] ml-auto",children:"next"})]}),e.jsx("p",{className:"text-xs text-[#6e7681] mt-2 ml-8",children:"Need my-jarvis-web-vk and my-jarvis-agent-vk deployed and working"})]})]})]}),e.jsxs("section",{className:"bg-[#3fb950]/10 rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#3fb950] mb-2",children:"Deliverable"}),e.jsx("p",{className:"text-sm text-[#e6edf3]",children:"React app connects directly to Fly backend using dynamic fly_app_url from auth. No Vercel proxy needed for API calls or WebSocket streams. Full isolation between users - each sees only their own backend."})]})]})}export{A as default};
