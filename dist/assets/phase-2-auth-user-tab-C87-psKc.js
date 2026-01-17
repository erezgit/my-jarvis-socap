import{j as e,b as i,D as l,S as h,C as d}from"./index-BEYXwrxZ.js";import{U as r}from"./user-J7ecuM0n.js";import{A as a}from"./arrow-right-DNzKwGvp.js";import{K as f}from"./key-CZ9CV5w3.js";import{C as o}from"./code-DfcAfirE.js";import{G as x}from"./globe-aKs3sA2t.js";import{C as u}from"./circle-DbOjjY-1.js";import{L as m}from"./lock-C4ikbKhb.js";import{E as b}from"./external-link-UpQyggwo.js";const t={phase:"Phase 2",title:"Add Auth & User Setup",status:"Complete",statusColor:"#3fb950",updatedDate:"January 17, 2026",updatedTime:"20:15",keyInsight:"Supabase auth gate added. Login → lookup fly_app_url → VK works normally."},j=[{text:"Copy login/signup pages from my-jarvis-web into VK frontend",done:!0},{text:"Add Supabase client (lib/supabase.ts) - adapt for Vite env vars",done:!0},{text:"Create useAuth hook that returns user + flyAppUrl",done:!0},{text:"Add auth guard to App.tsx - show login if no session",done:!0},{text:"Create Supabase edge function to lookup user_instances → fly_app_url",done:!0},{text:"Auto-create one VK project per user on first login",done:!1},{text:"Hide project selector in UI - user doesn't need to see it",done:!1},{text:"Test: login → get fly_app_url → connect to Fly backend",done:!1}],p=[{step:1,name:"User Login",icon:r,color:"#58a6ff",description:"User enters email/password in VK frontend"},{step:2,name:"Supabase Auth",icon:i,color:"#3fb950",description:"Supabase validates credentials, returns session"},{step:3,name:"Lookup Instance",icon:l,color:"#a78bfa",description:"Edge function queries user_instances table"},{step:4,name:"Return fly_app_url",icon:h,color:"#f0883e",description:"User's personal Fly backend URL returned"}],g=[{path:"lib/supabase.ts",purpose:"Supabase client for Vite (uses VITE_ env vars)",source:"Copy from my-jarvis-web/lib/supabase/client.ts"},{path:"hooks/useAuth.ts",purpose:"Auth hook returning user, session, and flyAppUrl",source:"New implementation"},{path:"contexts/AuthContext.tsx",purpose:"React context for auth state management",source:"New implementation"},{path:"pages/Login.tsx",purpose:"Login page adapted from my-jarvis-web",source:"Copy from my-jarvis-web/app/login/page.tsx"},{path:"App.tsx",purpose:"Add auth guard, wrap with AuthProvider",source:"Modify existing"},{path:"supabase/functions/get-user-instance/index.ts",purpose:"Edge function for fly_app_url lookup",source:"New implementation"}],n={supabaseClient:`// lib/supabase.ts - Adapted for Vite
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
// password, agent_version (2 fields NOT in types.ts yet!)`,useAuthHook:`// hooks/useAuth.ts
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
}`,authGuard:`// App.tsx - With Auth Guard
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
}`,edgeFunction:`// supabase/functions/get-user-instance/index.ts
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
});`,envFile:`# .env (for Vite)
# Vite requires VITE_ prefix for all client-side env vars

VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Note: These are PUBLIC keys, safe to expose in browser
# Row Level Security on Supabase protects the data`},N={userInstances:`-- user_instances table (ALREADY EXISTS in Supabase)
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
-- Project ref: ocvkyhlfdjrvvipljbsa`};function V(){return e.jsxs("div",{className:"space-y-6",children:[e.jsx("section",{className:"bg-gradient-to-r from-[#3fb950]/20 to-[#a78bfa]/20 rounded-xl p-6",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx(i,{className:"w-8 h-8 text-[#3fb950]"}),e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl font-bold text-[#e6edf3]",children:[t.phase,": ",t.title]}),e.jsx("p",{className:"text-sm text-[#8b949e]",children:t.keyInsight})]})]}),e.jsxs("div",{className:"text-right",children:[e.jsx("span",{className:"text-xs px-3 py-1 rounded-full font-medium",style:{backgroundColor:`${t.statusColor}20`,color:t.statusColor},children:t.status}),e.jsx("div",{className:"text-xs text-[#6e7681] mt-2",children:t.updatedDate}),e.jsx("div",{className:"text-[10px] text-[#6e7681]",children:t.updatedTime})]})]})}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"What We're Building"}),e.jsx("p",{className:"text-sm text-[#8b949e] mb-6",children:"Add Supabase authentication to VK React frontend. Users log in, get their personal Fly.io backend URL, and auto-receive a hidden VK project. The goal: user logs in → immediately connected to their Jarvis instance."}),e.jsxs("div",{className:"bg-[#252525] rounded-xl p-6",children:[e.jsx("h3",{className:"text-sm font-medium text-[#e6edf3] mb-4",children:"Authentication Flow"}),e.jsx("div",{className:"flex items-center justify-between",children:p.map((s,c)=>e.jsxs("div",{className:"flex items-center",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-2",style:{backgroundColor:`${s.color}20`},children:e.jsx(s.icon,{className:"w-7 h-7",style:{color:s.color}})}),e.jsx("div",{className:"text-xs font-medium text-[#e6edf3]",children:s.name}),e.jsx("div",{className:"text-[10px] text-[#6e7681] max-w-[120px]",children:s.description})]}),c<p.length-1&&e.jsx(a,{className:"w-5 h-5 text-[#6e7681] mx-4"})]},s.step))})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2",children:[e.jsx(f,{className:"w-5 h-5 text-[#f0883e]"}),"Key Architecture Decisions"]}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(i,{className:"w-4 h-4 text-[#3fb950]"}),e.jsx("span",{className:"text-sm font-medium text-[#3fb950]",children:"Supabase Auth Only"})]}),e.jsxs("ul",{className:"text-xs text-[#8b949e] space-y-1",children:[e.jsx("li",{children:"• VK has its own JWT system for API auth"}),e.jsx("li",{children:"• Supabase handles login/signup only"}),e.jsx("li",{children:"• user_instances table links users to Fly URLs"}),e.jsx("li",{children:"• No overlap with VK's internal auth"})]})]}),e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(r,{className:"w-4 h-4 text-[#58a6ff]"}),e.jsx("span",{className:"text-sm font-medium text-[#58a6ff]",children:"One Hidden Project"})]}),e.jsxs("ul",{className:"text-xs text-[#8b949e] space-y-1",children:[e.jsx("li",{children:"• Auto-create VK project on first login"}),e.jsx("li",{children:"• User never sees project selector"}),e.jsx("li",{children:"• Project = user's personal workspace"}),e.jsx("li",{children:"• Simplifies UI dramatically"})]})]}),e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(o,{className:"w-4 h-4 text-[#a78bfa]"}),e.jsx("span",{className:"text-sm font-medium text-[#a78bfa]",children:"Vite Environment"})]}),e.jsxs("ul",{className:"text-xs text-[#8b949e] space-y-1",children:[e.jsx("li",{children:"• Use VITE_ prefix for all env vars"}),e.jsx("li",{children:"• Access via import.meta.env"}),e.jsx("li",{children:"• Not process.env like Next.js"}),e.jsx("li",{children:"• Public keys only (RLS protects data)"})]})]}),e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(x,{className:"w-4 h-4 text-[#f0883e]"}),e.jsx("span",{className:"text-sm font-medium text-[#f0883e]",children:"Edge Function Lookup"})]}),e.jsxs("ul",{className:"text-xs text-[#8b949e] space-y-1",children:[e.jsx("li",{children:"• get-user-instance edge function"}),e.jsx("li",{children:"• Queries user_instances table"}),e.jsx("li",{children:"• Returns fly_app_url for user"}),e.jsx("li",{children:"• Called after successful auth"})]})]})]}),e.jsx("div",{className:"mt-4 bg-[#3fb950]/10 rounded-lg p-3",children:e.jsxs("p",{className:"text-xs text-[#3fb950]",children:[e.jsx("strong",{children:"Key Insight:"})," Supabase provides auth + user_instances lookup. VK backend handles everything else. User provisioning is MANUAL via Admin Panel (not automated in Phase 2)."]})})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Tasks"}),e.jsx("div",{className:"space-y-2",children:j.map((s,c)=>e.jsxs("div",{className:"flex items-start gap-3 px-4 py-3 rounded-lg bg-[#252525]",children:[s.done?e.jsx(d,{className:"w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5"}):e.jsx(u,{className:"w-5 h-5 text-[#6e7681] flex-shrink-0 mt-0.5"}),e.jsx("span",{className:`text-sm ${s.done?"text-[#6e7681] line-through":"text-[#e6edf3]"}`,children:s.text})]},c))})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Key Files"}),e.jsx("div",{className:"space-y-3",children:g.map(s=>e.jsxs("div",{className:"bg-[#252525] rounded-lg p-3",children:[e.jsxs("div",{className:"flex items-center justify-between mb-1",children:[e.jsx("code",{className:"text-xs text-[#58a6ff] font-mono",children:s.path}),e.jsx("span",{className:"text-[10px] text-[#6e7681]",children:s.source})]}),e.jsx("p",{className:"text-xs text-[#8b949e]",children:s.purpose})]},s.path))})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Code Examples"}),e.jsxs("div",{className:"mb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(m,{className:"w-4 h-4 text-[#f0883e]"}),e.jsx("span",{className:"text-sm font-medium text-[#f0883e]",children:".env (Vite environment)"})]}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:n.envFile})})]}),e.jsxs("div",{className:"mb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(l,{className:"w-4 h-4 text-[#3fb950]"}),e.jsx("span",{className:"text-sm font-medium text-[#3fb950]",children:"lib/supabase.ts"})]}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:n.supabaseClient})})]}),e.jsxs("div",{className:"mb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(r,{className:"w-4 h-4 text-[#58a6ff]"}),e.jsx("span",{className:"text-sm font-medium text-[#58a6ff]",children:"hooks/useAuth.ts"})]}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:n.useAuthHook})})]}),e.jsxs("div",{className:"mb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(i,{className:"w-4 h-4 text-[#a78bfa]"}),e.jsx("span",{className:"text-sm font-medium text-[#a78bfa]",children:"App.tsx (Auth Guard)"})]}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:n.authGuard})})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[e.jsx(x,{className:"w-4 h-4 text-[#f0883e]"}),e.jsx("span",{className:"text-sm font-medium text-[#f0883e]",children:"Edge Function: get-user-instance"})]}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:n.edgeFunction})})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2",children:[e.jsx(l,{className:"w-5 h-5 text-[#a78bfa]"}),"Database Schema"]}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:N.userInstances})}),e.jsx("p",{className:"text-xs text-[#6e7681] mt-3",children:"This table already exists in Supabase from my-jarvis-web. We just need to add the edge function to query it."})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Three Separate Systems (Don't Confuse Them!)"}),e.jsx("div",{className:"bg-[#f0883e]/10 rounded-lg p-4 mb-6",children:e.jsx("p",{className:"text-sm text-[#f0883e] font-medium",children:"⚠️ These are THREE independent systems. We only ADD a login gate. We don't replace or modify anything inside VK."})}),e.jsxs("div",{className:"grid grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-[#3fb950]/10 rounded-xl p-4 border border-[#3fb950]/30",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx(i,{className:"w-5 h-5 text-[#3fb950]"}),e.jsx("span",{className:"text-sm font-medium text-[#3fb950]",children:"1. OUR Login Gate"})]}),e.jsxs("ul",{className:"text-xs text-[#8b949e] space-y-2",children:[e.jsx("li",{children:"• Supabase email/password"}),e.jsx("li",{children:"• User logs in once"}),e.jsx("li",{children:"• We lookup fly_app_url"}),e.jsx("li",{children:"• Login token in browser cookie"}),e.jsx("li",{children:"• That's IT - done with Supabase"})]}),e.jsx("div",{className:"mt-3 text-xs text-[#3fb950] font-medium",children:"✓ THIS IS WHAT WE BUILD"})]}),e.jsxs("div",{className:"bg-[#252525] rounded-xl p-4 border border-[#30363d]",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx(h,{className:"w-5 h-5 text-[#58a6ff]"}),e.jsx("span",{className:"text-sm font-medium text-[#58a6ff]",children:"2. VK Internal Auth"})]}),e.jsxs("ul",{className:"text-xs text-[#8b949e] space-y-2",children:[e.jsx("li",{children:"• JWT for VK's own API calls"}),e.jsx("li",{children:"• OAuth with GitHub/Google"}),e.jsx("li",{children:"• VK uses this internally"}),e.jsx("li",{children:"• Lives in VK's Postgres"}),e.jsx("li",{children:"• We don't see or touch this"})]}),e.jsx("div",{className:"mt-3 text-xs text-[#6e7681]",children:"→ DON'T TOUCH - works automatically"})]}),e.jsxs("div",{className:"bg-[#252525] rounded-xl p-4 border border-[#30363d]",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx(l,{className:"w-5 h-5 text-[#a78bfa]"}),e.jsx("span",{className:"text-sm font-medium text-[#a78bfa]",children:"3. VK Session & Storage"})]}),e.jsxs("ul",{className:"text-xs text-[#8b949e] space-y-2",children:[e.jsx("li",{children:"• Claude Agent SDK → JSON files"}),e.jsx("li",{children:"• VK SQLite → task history"}),e.jsx("li",{children:"• Chat messages, session data"}),e.jsx("li",{children:"• Persistent volume on Fly.io"}),e.jsx("li",{children:"• What you see in Prisma"})]}),e.jsx("div",{className:"mt-3 text-xs text-[#6e7681]",children:"→ DON'T TOUCH - works automatically"})]})]}),e.jsxs("div",{className:"mt-6 bg-[#252525] rounded-lg p-4",children:[e.jsx("p",{className:"text-xs text-[#e6edf3] mb-2 font-medium",children:"How they connect:"}),e.jsxs("div",{className:"flex items-center gap-2 text-xs text-[#8b949e]",children:[e.jsx("span",{className:"bg-[#3fb950]/20 text-[#3fb950] px-2 py-1 rounded",children:"User logs in (Supabase)"}),e.jsx(a,{className:"w-4 h-4 text-[#6e7681]"}),e.jsx("span",{className:"bg-[#58a6ff]/20 text-[#58a6ff] px-2 py-1 rounded",children:"Gets fly_app_url"}),e.jsx(a,{className:"w-4 h-4 text-[#6e7681]"}),e.jsx("span",{className:"bg-[#a78bfa]/20 text-[#a78bfa] px-2 py-1 rounded",children:"VK works as normal"})]}),e.jsx("p",{className:"text-xs text-[#6e7681] mt-3",children:"We're just adding a gate. After login, VK's internal auth and storage work exactly as they always did."})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Auto-Project Creation"}),e.jsx("div",{className:"bg-[#252525] rounded-xl p-4",children:e.jsx("div",{className:"flex items-center gap-4",children:e.jsx("div",{className:"flex-1",children:e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"w-12 h-12 bg-[#58a6ff]/20 rounded-lg flex items-center justify-center mb-2",children:e.jsx(r,{className:"w-6 h-6 text-[#58a6ff]"})}),e.jsx("div",{className:"text-xs text-[#e6edf3]",children:"User Login"})]}),e.jsx(a,{className:"w-5 h-5 text-[#6e7681]"}),e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"w-12 h-12 bg-[#3fb950]/20 rounded-lg flex items-center justify-center mb-2",children:e.jsx(l,{className:"w-6 h-6 text-[#3fb950]"})}),e.jsx("div",{className:"text-xs text-[#e6edf3]",children:"Check VK DB"})]}),e.jsx(a,{className:"w-5 h-5 text-[#6e7681]"}),e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"w-12 h-12 bg-[#f0883e]/20 rounded-lg flex items-center justify-center mb-2",children:e.jsx(o,{className:"w-6 h-6 text-[#f0883e]"})}),e.jsx("div",{className:"text-xs text-[#e6edf3]",children:"Create Project?"})]}),e.jsx(a,{className:"w-5 h-5 text-[#6e7681]"}),e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"w-12 h-12 bg-[#a78bfa]/20 rounded-lg flex items-center justify-center mb-2",children:e.jsx(m,{className:"w-6 h-6 text-[#a78bfa]"})}),e.jsx("div",{className:"text-xs text-[#e6edf3]",children:"Hidden Project"})]})]})})})}),e.jsx("div",{className:"mt-4 bg-[#58a6ff]/10 rounded-lg p-3",children:e.jsxs("p",{className:"text-xs text-[#58a6ff]",children:[e.jsx("strong",{children:"Flow:"})," On first login, VK backend checks if user has a project. If not, creates one automatically. User never sees the project selector - their workspace is implicit."]})})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Dependencies"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"bg-[#252525] rounded-lg p-4",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(d,{className:"w-5 h-5 text-[#3fb950]"}),e.jsx("span",{className:"text-sm text-[#e6edf3]",children:"Phase 0: Local Development Setup"}),e.jsx("span",{className:"text-xs text-[#3fb950] ml-auto",children:"completed"})]})}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(u,{className:"w-5 h-5 text-[#f0883e]"}),e.jsx("span",{className:"text-sm text-[#e6edf3]",children:"Phase 1: Fork & Deploy Base"}),e.jsx("span",{className:"text-xs text-[#f0883e] ml-auto",children:"next"})]})})]}),e.jsx("p",{className:"text-xs text-[#6e7681] mt-3",children:"Phase 1 must be complete first: we need VK frontend on Vercel and backend on Fly.io before adding auth."})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"NPM Dependencies to Add"}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono",children:`# Core Supabase client
npm install @supabase/supabase-js

# Optional: Pre-built auth UI components
npm install @supabase/auth-ui-react @supabase/auth-ui-shared`})})]}),e.jsxs("section",{className:"bg-[#3fb950]/10 rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#3fb950] mb-2",children:"Deliverable"}),e.jsx("p",{className:"text-sm text-[#e6edf3]",children:"VK React app has Supabase login. After authentication, user auto-receives a hidden VK project and connects to their personal Fly.io backend. User experience: enter credentials → land in chat."})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2",children:[e.jsx(b,{className:"w-5 h-5 text-[#6e7681]"}),"Research Sources"]}),e.jsxs("div",{className:"space-y-2 text-xs",children:[e.jsx("a",{href:"https://supabase.com/docs/guides/auth/quickstarts/react",target:"_blank",rel:"noopener noreferrer",className:"block text-[#58a6ff] hover:underline",children:"Supabase Auth with React - Official Docs"}),e.jsx("a",{href:"https://www.parsatajik.com/posts/how-to-add-supabase-auth-to-your-react-vite-app",target:"_blank",rel:"noopener noreferrer",className:"block text-[#58a6ff] hover:underline",children:"How to Add Supabase Auth to React Vite App"}),e.jsx("a",{href:"https://blog.logrocket.com/authenticate-react-applications-supabase-auth/",target:"_blank",rel:"noopener noreferrer",className:"block text-[#58a6ff] hover:underline",children:"Authenticate React Applications with Supabase - LogRocket"})]})]})]})}export{V as default};
