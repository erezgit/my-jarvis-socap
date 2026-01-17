import { ArrowRight, CheckCircle2, Circle, Shield, User, Database, Key, Server, Lock, Globe, ExternalLink, Code } from "lucide-react";

// Phase metadata
const phaseInfo = {
  phase: "Phase 2",
  title: "Add Auth & User Setup",
  status: "Planned",
  statusColor: "#3fb950",
  updatedDate: "January 17, 2026",
  updatedTime: "19:30",
  keyInsight: "Copy from my-jarvis-web, adapt to Vite. One project per user, auto-created, hidden from UI.",
};

// Tasks with completion status
const tasks = [
  { text: "Copy login/signup pages from my-jarvis-web into VK frontend", done: false },
  { text: "Add Supabase client (lib/supabase.ts) - adapt for Vite env vars", done: false },
  { text: "Create useAuth hook that returns user + flyAppUrl", done: false },
  { text: "Add auth guard to App.tsx - show login if no session", done: false },
  { text: "Create Supabase edge function to lookup user_instances → fly_app_url", done: false },
  { text: "Auto-create one VK project per user on first login", done: false },
  { text: "Hide project selector in UI - user doesn't need to see it", done: false },
  { text: "Test: login → get fly_app_url → connect to Fly backend", done: false },
];

// Auth flow steps
const authFlowSteps = [
  { step: 1, name: "User Login", icon: User, color: "#58a6ff", description: "User enters email/password in VK frontend" },
  { step: 2, name: "Supabase Auth", icon: Shield, color: "#3fb950", description: "Supabase validates credentials, returns session" },
  { step: 3, name: "Lookup Instance", icon: Database, color: "#a78bfa", description: "Edge function queries user_instances table" },
  { step: 4, name: "Return fly_app_url", icon: Server, color: "#f0883e", description: "User's personal Fly backend URL returned" },
];

// Key files to create/modify
const keyFiles = [
  { path: "lib/supabase.ts", purpose: "Supabase client for Vite (uses VITE_ env vars)", source: "Copy from my-jarvis-web/lib/supabase/client.ts" },
  { path: "hooks/useAuth.ts", purpose: "Auth hook returning user, session, and flyAppUrl", source: "New implementation" },
  { path: "contexts/AuthContext.tsx", purpose: "React context for auth state management", source: "New implementation" },
  { path: "pages/Login.tsx", purpose: "Login page adapted from my-jarvis-web", source: "Copy from my-jarvis-web/app/login/page.tsx" },
  { path: "App.tsx", purpose: "Add auth guard, wrap with AuthProvider", source: "Modify existing" },
  { path: "supabase/functions/get-user-instance/index.ts", purpose: "Edge function for fly_app_url lookup", source: "New implementation" },
];

// Configuration examples
const codeExamples = {
  supabaseClient: `// lib/supabase.ts - Adapted for Vite
import { createClient } from '@supabase/supabase-js';

// Vite uses import.meta.env instead of process.env
// All env vars must be prefixed with VITE_
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

// Type-safe database access - copy from my-jarvis-web/lib/supabase/types.ts
// The full types file is already in the existing codebase
// Just import and use:
import type { Database } from '../lib/supabase/types';

// user_instances Row type includes:
// id, user_id, fly_app_name, fly_app_url, status,
// created_at, provisioned_at, last_accessed, waiting_list_id,
// password, agent_version (2 fields NOT in types.ts yet!)`,

  useAuthHook: `// hooks/useAuth.ts
import { useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

interface AuthState {
  user: User | null;
  session: Session | null;
  flyAppUrl: string | null;
  loading: boolean;
  isAuthenticated: boolean;
}

export function useAuth(): AuthState {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [flyAppUrl, setFlyAppUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchFlyAppUrl(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth
      .onAuthStateChange((_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          fetchFlyAppUrl(session.user.id);
        } else {
          setFlyAppUrl(null);
        }
      });

    return () => subscription.unsubscribe();
  }, []);

  async function fetchFlyAppUrl(userId: string) {
    // Call edge function to get user's Fly instance URL
    const { data, error } = await supabase.functions
      .invoke('get-user-instance', { body: { userId } });

    if (!error && data?.fly_app_url) {
      setFlyAppUrl(data.fly_app_url);
    }
    setLoading(false);
  }

  return {
    user,
    session,
    flyAppUrl,
    loading,
    isAuthenticated: !!session,
  };
}`,

  authGuard: `// App.tsx - With Auth Guard
import { useAuth } from './hooks/useAuth';
import { Login } from './pages/Login';

function AppContent() {
  const { isAuthenticated, loading, flyAppUrl } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  // Not authenticated → show login
  if (!isAuthenticated) {
    return <Login />;
  }

  // Authenticated but no Fly instance → show provisioning message
  if (!flyAppUrl) {
    return <ProvisioningPending />;
  }

  // Ready → render main app with flyAppUrl in context
  return (
    <ApiProvider baseUrl={flyAppUrl}>
      <MainApp />
    </ApiProvider>
  );
}`,

  edgeFunction: `// supabase/functions/get-user-instance/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

serve(async (req) => {
  const { userId } = await req.json();

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  );

  // Lookup user's Fly instance
  const { data, error } = await supabase
    .from('user_instances')
    .select('fly_app_url, status')
    .eq('user_id', userId)
    .eq('status', 'active')
    .single();

  if (error || !data) {
    return new Response(
      JSON.stringify({ error: 'No active instance found' }),
      { status: 404 }
    );
  }

  return new Response(
    JSON.stringify({ fly_app_url: data.fly_app_url }),
    { headers: { 'Content-Type': 'application/json' } }
  );
});`,

  envFile: `# .env (for Vite)
# Vite requires VITE_ prefix for all client-side env vars

VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Note: These are PUBLIC keys, safe to expose in browser
# Row Level Security on Supabase protects the data`,
};

// Database schema - ACTUAL from Supabase MCP query (Jan 17, 2026)
const databaseSchema = {
  userInstances: `-- user_instances table (ALREADY EXISTS in Supabase)
-- DO NOT CREATE - just use it!

-- Actual schema from production (verified via Supabase MCP):
user_instances {
  id: uuid (PK, default: uuid_generate_v4())
  user_id: uuid | null (unique, references auth.users)
  waiting_list_id: uuid | null (FK to waiting_list)
  fly_app_name: text (required, unique)
  fly_app_url: text (required)
  status: text (required) -- 'pending' | 'active' | 'suspended'
  created_at: timestamp | null (default: now())
  provisioned_at: timestamp | null
  last_accessed: timestamp | null
  password: text | null -- For user's Jarvis instance
  agent_version: text | null -- Version of deployed agent
}

-- Related table:
waiting_list {
  id: uuid (PK, default: uuid_generate_v4())
  email: text (required, unique)
  name: text (required)
  status: text (default: 'pending') -- 'pending' | 'approved' | 'rejected'
  signup_date: timestamp | null (default: now())
  about: text | null
  notes: text | null
}

-- Related table:
signup_codes {
  id: uuid (PK, default: uuid_generate_v4())
  code: text (required, unique)
  status: text (default: 'unused')
  waiting_list_id: uuid | null (FK to waiting_list)
  user_id: uuid | null
  created_at: timestamp | null (default: now())
  expires_at: timestamp | null
  used_at: timestamp | null
}

-- RLS is already configured in production
-- Project ref: ocvkyhlfdjrvvipljbsa`,
};

export default function Phase2AuthUserTab() {
  return (
    <div className="space-y-6">
      {/* Phase Header */}
      <section className="bg-gradient-to-r from-[#3fb950]/20 to-[#a78bfa]/20 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Shield className="w-8 h-8 text-[#3fb950]" />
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
          Add Supabase authentication to VK React frontend. Users log in, get their personal Fly.io backend URL,
          and auto-receive a hidden VK project. The goal: user logs in → immediately connected to their Jarvis instance.
        </p>

        {/* Auth Flow Visual */}
        <div className="bg-[#252525] rounded-xl p-6">
          <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Authentication Flow</h3>
          <div className="flex items-center justify-between">
            {authFlowSteps.map((step, index) => (
              <div key={step.step} className="flex items-center">
                <div className="text-center">
                  <div
                    className="w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-2"
                    style={{ backgroundColor: `${step.color}20` }}
                  >
                    <step.icon className="w-7 h-7" style={{ color: step.color }} />
                  </div>
                  <div className="text-xs font-medium text-[#e6edf3]">{step.name}</div>
                  <div className="text-[10px] text-[#6e7681] max-w-[120px]">{step.description}</div>
                </div>
                {index < authFlowSteps.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-[#6e7681] mx-4" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Architecture Decision */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Key className="w-5 h-5 text-[#f0883e]" />
          Key Architecture Decisions
        </h2>

        <div className="grid grid-cols-2 gap-4">
          {/* Supabase for Auth */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-[#3fb950]" />
              <span className="text-sm font-medium text-[#3fb950]">Supabase Auth Only</span>
            </div>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>• VK has its own JWT system for API auth</li>
              <li>• Supabase handles login/signup only</li>
              <li>• user_instances table links users to Fly URLs</li>
              <li>• No overlap with VK's internal auth</li>
            </ul>
          </div>

          {/* One Project Per User */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-4 h-4 text-[#58a6ff]" />
              <span className="text-sm font-medium text-[#58a6ff]">One Hidden Project</span>
            </div>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>• Auto-create VK project on first login</li>
              <li>• User never sees project selector</li>
              <li>• Project = user's personal workspace</li>
              <li>• Simplifies UI dramatically</li>
            </ul>
          </div>

          {/* Vite Env Vars */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Code className="w-4 h-4 text-[#a78bfa]" />
              <span className="text-sm font-medium text-[#a78bfa]">Vite Environment</span>
            </div>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>• Use VITE_ prefix for all env vars</li>
              <li>• Access via import.meta.env</li>
              <li>• Not process.env like Next.js</li>
              <li>• Public keys only (RLS protects data)</li>
            </ul>
          </div>

          {/* Edge Function */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="w-4 h-4 text-[#f0883e]" />
              <span className="text-sm font-medium text-[#f0883e]">Edge Function Lookup</span>
            </div>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>• get-user-instance edge function</li>
              <li>• Queries user_instances table</li>
              <li>• Returns fly_app_url for user</li>
              <li>• Called after successful auth</li>
            </ul>
          </div>
        </div>

        <div className="mt-4 bg-[#3fb950]/10 rounded-lg p-3">
          <p className="text-xs text-[#3fb950]">
            <strong>Key Insight:</strong> Supabase provides auth + user_instances lookup. VK backend handles everything else.
            User provisioning is MANUAL via Admin Panel (not automated in Phase 2).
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

      {/* Key Files */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Files</h2>
        <div className="space-y-3">
          {keyFiles.map((file) => (
            <div key={file.path} className="bg-[#252525] rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <code className="text-xs text-[#58a6ff] font-mono">{file.path}</code>
                <span className="text-[10px] text-[#6e7681]">{file.source}</span>
              </div>
              <p className="text-xs text-[#8b949e]">{file.purpose}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Code Examples */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Code Examples</h2>

        {/* .env file */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Lock className="w-4 h-4 text-[#f0883e]" />
            <span className="text-sm font-medium text-[#f0883e]">.env (Vite environment)</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{codeExamples.envFile}</pre>
          </div>
        </div>

        {/* Supabase Client */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Database className="w-4 h-4 text-[#3fb950]" />
            <span className="text-sm font-medium text-[#3fb950]">lib/supabase.ts</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{codeExamples.supabaseClient}</pre>
          </div>
        </div>

        {/* useAuth Hook */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <User className="w-4 h-4 text-[#58a6ff]" />
            <span className="text-sm font-medium text-[#58a6ff]">hooks/useAuth.ts</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{codeExamples.useAuthHook}</pre>
          </div>
        </div>

        {/* Auth Guard */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-[#a78bfa]" />
            <span className="text-sm font-medium text-[#a78bfa]">App.tsx (Auth Guard)</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{codeExamples.authGuard}</pre>
          </div>
        </div>

        {/* Edge Function */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Globe className="w-4 h-4 text-[#f0883e]" />
            <span className="text-sm font-medium text-[#f0883e]">Edge Function: get-user-instance</span>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
            <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{codeExamples.edgeFunction}</pre>
          </div>
        </div>
      </section>

      {/* Database Schema */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-[#a78bfa]" />
          Database Schema
        </h2>
        <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
          <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre-wrap">{databaseSchema.userInstances}</pre>
        </div>
        <p className="text-xs text-[#6e7681] mt-3">
          This table already exists in Supabase from my-jarvis-web. We just need to add the edge function to query it.
        </p>
      </section>

      {/* THREE SEPARATE SYSTEMS - Important Clarification */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Three Separate Systems (Don't Confuse Them!)</h2>

        {/* Critical callout */}
        <div className="bg-[#f0883e]/10 rounded-lg p-4 mb-6">
          <p className="text-sm text-[#f0883e] font-medium">
            ⚠️ These are THREE independent systems. We only ADD a login gate. We don't replace or modify anything inside VK.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {/* 1. OUR Login Gate */}
          <div className="bg-[#3fb950]/10 rounded-xl p-4 border border-[#3fb950]/30">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-[#3fb950]" />
              <span className="text-sm font-medium text-[#3fb950]">1. OUR Login Gate</span>
            </div>
            <ul className="text-xs text-[#8b949e] space-y-2">
              <li>• Supabase email/password</li>
              <li>• User logs in once</li>
              <li>• We lookup fly_app_url</li>
              <li>• Login token in browser cookie</li>
              <li>• That's IT - done with Supabase</li>
            </ul>
            <div className="mt-3 text-xs text-[#3fb950] font-medium">
              ✓ THIS IS WHAT WE BUILD
            </div>
          </div>

          {/* 2. VK Internal Auth */}
          <div className="bg-[#252525] rounded-xl p-4 border border-[#30363d]">
            <div className="flex items-center gap-2 mb-3">
              <Server className="w-5 h-5 text-[#58a6ff]" />
              <span className="text-sm font-medium text-[#58a6ff]">2. VK Internal Auth</span>
            </div>
            <ul className="text-xs text-[#8b949e] space-y-2">
              <li>• JWT for VK's own API calls</li>
              <li>• OAuth with GitHub/Google</li>
              <li>• VK uses this internally</li>
              <li>• Lives in VK's Postgres</li>
              <li>• We don't see or touch this</li>
            </ul>
            <div className="mt-3 text-xs text-[#6e7681]">
              → DON'T TOUCH - works automatically
            </div>
          </div>

          {/* 3. VK Session & Storage */}
          <div className="bg-[#252525] rounded-xl p-4 border border-[#30363d]">
            <div className="flex items-center gap-2 mb-3">
              <Database className="w-5 h-5 text-[#a78bfa]" />
              <span className="text-sm font-medium text-[#a78bfa]">3. VK Session & Storage</span>
            </div>
            <ul className="text-xs text-[#8b949e] space-y-2">
              <li>• Claude Agent SDK → JSON files</li>
              <li>• VK SQLite → task history</li>
              <li>• Chat messages, session data</li>
              <li>• Persistent volume on Fly.io</li>
              <li>• What you see in Prisma</li>
            </ul>
            <div className="mt-3 text-xs text-[#6e7681]">
              → DON'T TOUCH - works automatically
            </div>
          </div>
        </div>

        {/* Flow explanation */}
        <div className="mt-6 bg-[#252525] rounded-lg p-4">
          <p className="text-xs text-[#e6edf3] mb-2 font-medium">How they connect:</p>
          <div className="flex items-center gap-2 text-xs text-[#8b949e]">
            <span className="bg-[#3fb950]/20 text-[#3fb950] px-2 py-1 rounded">User logs in (Supabase)</span>
            <ArrowRight className="w-4 h-4 text-[#6e7681]" />
            <span className="bg-[#58a6ff]/20 text-[#58a6ff] px-2 py-1 rounded">Gets fly_app_url</span>
            <ArrowRight className="w-4 h-4 text-[#6e7681]" />
            <span className="bg-[#a78bfa]/20 text-[#a78bfa] px-2 py-1 rounded">VK works as normal</span>
          </div>
          <p className="text-xs text-[#6e7681] mt-3">
            We're just adding a gate. After login, VK's internal auth and storage work exactly as they always did.
          </p>
        </div>
      </section>

      {/* Auto-Project Creation Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Auto-Project Creation</h2>
        <div className="bg-[#252525] rounded-xl p-4">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#58a6ff]/20 rounded-lg flex items-center justify-center mb-2">
                    <User className="w-6 h-6 text-[#58a6ff]" />
                  </div>
                  <div className="text-xs text-[#e6edf3]">User Login</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#3fb950]/20 rounded-lg flex items-center justify-center mb-2">
                    <Database className="w-6 h-6 text-[#3fb950]" />
                  </div>
                  <div className="text-xs text-[#e6edf3]">Check VK DB</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#f0883e]/20 rounded-lg flex items-center justify-center mb-2">
                    <Code className="w-6 h-6 text-[#f0883e]" />
                  </div>
                  <div className="text-xs text-[#e6edf3]">Create Project?</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#a78bfa]/20 rounded-lg flex items-center justify-center mb-2">
                    <Lock className="w-6 h-6 text-[#a78bfa]" />
                  </div>
                  <div className="text-xs text-[#e6edf3]">Hidden Project</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 bg-[#58a6ff]/10 rounded-lg p-3">
          <p className="text-xs text-[#58a6ff]">
            <strong>Flow:</strong> On first login, VK backend checks if user has a project. If not, creates one automatically.
            User never sees the project selector - their workspace is implicit.
          </p>
        </div>
      </section>

      {/* Dependencies */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Dependencies</h2>
        <div className="space-y-3">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
              <span className="text-sm text-[#e6edf3]">Phase 0: Local Development Setup</span>
              <span className="text-xs text-[#3fb950] ml-auto">completed</span>
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Circle className="w-5 h-5 text-[#f0883e]" />
              <span className="text-sm text-[#e6edf3]">Phase 1: Fork & Deploy Base</span>
              <span className="text-xs text-[#f0883e] ml-auto">next</span>
            </div>
          </div>
        </div>
        <p className="text-xs text-[#6e7681] mt-3">
          Phase 1 must be complete first: we need VK frontend on Vercel and backend on Fly.io before adding auth.
        </p>
      </section>

      {/* NPM Dependencies */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">NPM Dependencies to Add</h2>
        <div className="bg-[#252525] rounded-lg p-4 overflow-x-auto">
          <pre className="text-xs text-[#e6edf3] font-mono">{`# Core Supabase client
npm install @supabase/supabase-js

# Optional: Pre-built auth UI components
npm install @supabase/auth-ui-react @supabase/auth-ui-shared`}</pre>
        </div>
      </section>

      {/* Deliverable */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-2">Deliverable</h2>
        <p className="text-sm text-[#e6edf3]">
          VK React app has Supabase login. After authentication, user auto-receives a hidden VK project
          and connects to their personal Fly.io backend. User experience: enter credentials → land in chat.
        </p>
      </section>

      {/* Sources */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <ExternalLink className="w-5 h-5 text-[#6e7681]" />
          Research Sources
        </h2>
        <div className="space-y-2 text-xs">
          <a href="https://supabase.com/docs/guides/auth/quickstarts/react" target="_blank" rel="noopener noreferrer" className="block text-[#58a6ff] hover:underline">
            Supabase Auth with React - Official Docs
          </a>
          <a href="https://www.parsatajik.com/posts/how-to-add-supabase-auth-to-your-react-vite-app" target="_blank" rel="noopener noreferrer" className="block text-[#58a6ff] hover:underline">
            How to Add Supabase Auth to React Vite App
          </a>
          <a href="https://blog.logrocket.com/authenticate-react-applications-supabase-auth/" target="_blank" rel="noopener noreferrer" className="block text-[#58a6ff] hover:underline">
            Authenticate React Applications with Supabase - LogRocket
          </a>
        </div>
      </section>
    </div>
  );
}
