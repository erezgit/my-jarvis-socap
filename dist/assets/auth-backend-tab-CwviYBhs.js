import{c as r,j as e,D as c,Z as d,U as i,C as t}from"./index-40IetH2G.js";import{C as x}from"./cloud-C007RYuP.js";import{A as a}from"./arrow-right-CqXcZkXW.js";import{E as o}from"./external-link-BY-8c1Wb.js";/**
 * @license lucide-react v0.539.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],p=r("copy",m),l=[{step:1,title:"App Load",detail:"Check Supabase session",color:"#58a6ff"},{step:2,title:"Login Page",detail:"If no session, show login",color:"#3fb950"},{step:3,title:"Supabase Auth",detail:"GitHub/Google/Magic Link",color:"#a78bfa"},{step:4,title:"Edge Function",detail:"Get fly_app_url",color:"#f0883e"},{step:5,title:"Connect",detail:"Direct to Fly backend",color:"#f85149"}];function b(){return e.jsxs("div",{className:"space-y-6",children:[e.jsxs("section",{className:"bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#3fb950] mb-4",children:"Simplified Architecture (Jan 15, 2026)"}),e.jsx("p",{className:"text-sm text-[#8b949e] mb-4",children:"Two-piece architecture: VK React app with auth → Direct connection to user's Fly backend. No proxy layer."}),e.jsxs("div",{className:"flex items-center justify-center gap-4",children:[e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4 text-center",children:[e.jsx(x,{className:"w-6 h-6 text-[#58a6ff] mx-auto mb-2"}),e.jsx("div",{className:"text-sm font-medium text-[#e6edf3]",children:"VK React App"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"Login + Workspace"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"Vercel (static)"})]}),e.jsx(a,{className:"w-6 h-6 text-[#3fb950]"}),e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4 text-center",children:[e.jsx(c,{className:"w-6 h-6 text-[#a78bfa] mx-auto mb-2"}),e.jsx("div",{className:"text-sm font-medium text-[#e6edf3]",children:"Supabase"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"Auth + user_instances"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"Edge function lookup"})]}),e.jsx(a,{className:"w-6 h-6 text-[#3fb950]"}),e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4 text-center",children:[e.jsx(d,{className:"w-6 h-6 text-[#f0883e] mx-auto mb-2"}),e.jsx("div",{className:"text-sm font-medium text-[#e6edf3]",children:"Fly.io Backend"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"Per-user instance"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"Direct connection"})]})]})]}),e.jsxs("section",{className:"bg-[#58a6ff]/10 rounded-xl p-6 border border-[#58a6ff]/30",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#58a6ff] mb-2",children:"React-First Auth (Updated Jan 15, 2026)"}),e.jsx("p",{className:"text-sm text-[#8b949e]",children:"Login and signup pages live in the VK React app. Copy directly from my-jarvis-web. No separate Next.js app needed for auth."})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#58a6ff] mb-4",children:"Authentication Flow"}),e.jsx("div",{className:"flex items-center justify-center gap-3 flex-wrap",children:l.map((s,n)=>e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"bg-[#252525] rounded-lg p-3 text-center w-32",style:{borderTop:`2px solid ${s.color}`},children:[e.jsxs("div",{className:"text-xs font-bold mb-1",style:{color:s.color},children:[s.step,". ",s.title]}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:s.detail})]}),n<l.length-1&&e.jsx(a,{className:"w-4 h-4 text-[#6e7681]"})]},s.step))})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#58a6ff] mb-4",children:"Detailed Authentication Flow"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold flex-shrink-0",children:"1"}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm font-medium text-[#e6edf3]",children:"User lands on myjarvis.app"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"React app checks Supabase session. If logged in → skip to workspace."})]})]}),e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-[#3fb950]/20 flex items-center justify-center text-[#3fb950] font-bold flex-shrink-0",children:"2"}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm font-medium text-[#e6edf3]",children:"Login/Signup page (copied from my-jarvis-web)"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"Supabase Auth with GitHub, Google, Magic Link options."})]})]}),e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-[#a78bfa]/20 flex items-center justify-center text-[#a78bfa] font-bold flex-shrink-0",children:"3"}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm font-medium text-[#e6edf3]",children:"Supabase edge function: get user's fly_app_url"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"Query user_instances table, return fly_app_url + generate JWT."})]})]}),e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-[#f0883e]/20 flex items-center justify-center text-[#f0883e] font-bold flex-shrink-0",children:"4"}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm font-medium text-[#e6edf3]",children:"React stores fly_app_url, connects directly to Fly"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"All API calls: https://{fly_app_url}/api/* with JWT header."})]})]})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#f0883e] mb-4 flex items-center gap-2",children:[e.jsx(p,{className:"w-5 h-5"}),"Copy from my-jarvis-web"]}),e.jsx("p",{className:"text-sm text-[#8b949e] mb-4",children:"These files already exist in my-jarvis-web. Copy them into the VK React frontend."}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsx("h3",{className:"text-sm text-[#58a6ff] mb-2",children:"Auth Pages"}),e.jsxs("div",{className:"space-y-1 text-xs text-[#8b949e] font-mono",children:[e.jsx("div",{children:"app/login/page.tsx"}),e.jsx("div",{children:"app/signup/page.tsx"}),e.jsx("div",{children:"components/auth/LoginForm.tsx"}),e.jsx("div",{children:"components/auth/SignupForm.tsx"})]})]}),e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsx("h3",{className:"text-sm text-[#3fb950] mb-2",children:"Auth Utilities"}),e.jsxs("div",{className:"space-y-1 text-xs text-[#8b949e] font-mono",children:[e.jsx("div",{children:"lib/supabase.ts"}),e.jsx("div",{children:"hooks/useAuth.ts"}),e.jsx("div",{children:"lib/desktop/auth.ts (getUserInstance)"})]})]})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#58a6ff] mb-4",children:"Supabase Client in React"}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4",children:e.jsx("pre",{className:"text-xs text-[#8b949e] font-mono overflow-x-auto",children:`// lib/supabase.ts (copy from my-jarvis-web)
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

// hooks/useAuth.ts
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [flyAppUrl, setFlyAppUrl] = useState<string | null>(null);

  useEffect(() => {
    // Check existing session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        // Get fly_app_url from edge function
        const url = await getUserFlyAppUrl(session.user.id);
        setFlyAppUrl(url);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setUser(session?.user ?? null);
        if (session?.user) {
          const url = await getUserFlyAppUrl(session.user.id);
          setFlyAppUrl(url);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  return { user, flyAppUrl, signIn, signOut };
}`})})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#a78bfa] mb-4",children:"Supabase Edge Function"}),e.jsx("p",{className:"text-sm text-[#8b949e] mb-4",children:"Simple function that returns the user's Fly app URL from user_instances table."}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4",children:e.jsx("pre",{className:"text-xs text-[#8b949e] font-mono overflow-x-auto",children:`// supabase/functions/get-instance/index.ts
import { createClient } from '@supabase/supabase-js';

Deno.serve(async (req) => {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader) {
    return new Response(JSON.stringify({ error: 'No auth' }), { status: 401 });
  }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_ANON_KEY')!,
    { global: { headers: { Authorization: authHeader } } }
  );

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  // Get user's Fly instance
  const { data: instance } = await supabase
    .from('user_instances')
    .select('fly_app_url, status')
    .eq('user_id', user.id)
    .eq('status', 'ready')
    .single();

  if (!instance) {
    return new Response(JSON.stringify({ error: 'No instance' }), { status: 404 });
  }

  return new Response(JSON.stringify({
    fly_app_url: instance.fly_app_url
  }));
});`})})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#f0883e] mb-4",children:"user_instances Table (Existing)"}),e.jsx("p",{className:"text-sm text-[#8b949e] mb-4",children:"We reuse the existing user_instances table from my-jarvis-web. No changes needed."}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4",children:e.jsx("pre",{className:"text-xs text-[#8b949e] font-mono",children:`-- Already exists in Supabase
user_instances {
  id: UUID (primary key)
  user_id: UUID (links to Supabase auth.users)
  fly_app_name: string     -- e.g., "my-jarvis-erez"
  fly_app_url: string      -- e.g., "my-jarvis-erez.fly.dev"
  status: string           -- "ready", "provisioning", "error"
  created_at: timestamp
}

-- Edge function query
SELECT fly_app_url FROM user_instances
WHERE user_id = auth.uid() AND status = 'ready';`})})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Per-User Isolation"}),e.jsxs("div",{className:"grid grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsxs("div",{className:"text-sm text-[#3fb950] mb-3 flex items-center gap-2",children:[e.jsx(i,{className:"w-4 h-4"}),"User A"]}),e.jsxs("div",{className:"space-y-2 text-xs font-mono",children:[e.jsx("div",{className:"text-[#58a6ff]",children:"my-jarvis-usera.fly.dev"}),e.jsx("div",{className:"ml-4 text-[#6e7681]",children:"├── SQLite database"}),e.jsx("div",{className:"ml-4 text-[#6e7681]",children:"├── Projects, Tasks, Sessions"}),e.jsx("div",{className:"ml-4 text-[#6e7681]",children:"├── Agent workspaces"}),e.jsx("div",{className:"ml-4 text-[#6e7681]",children:"└── Persistent volume"})]})]}),e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsxs("div",{className:"text-sm text-[#a78bfa] mb-3 flex items-center gap-2",children:[e.jsx(i,{className:"w-4 h-4"}),"User B"]}),e.jsxs("div",{className:"space-y-2 text-xs font-mono",children:[e.jsx("div",{className:"text-[#58a6ff]",children:"my-jarvis-userb.fly.dev"}),e.jsx("div",{className:"ml-4 text-[#6e7681]",children:"├── SQLite database"}),e.jsx("div",{className:"ml-4 text-[#6e7681]",children:"├── Projects, Tasks, Sessions"}),e.jsx("div",{className:"ml-4 text-[#6e7681]",children:"├── Agent workspaces"}),e.jsx("div",{className:"ml-4 text-[#6e7681]",children:"└── Persistent volume"})]})]})]}),e.jsx("p",{className:"text-xs text-[#6e7681] mt-4 text-center",children:"Complete isolation: Each user has their own Fly.io app with separate database and storage."})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Router Guard Pattern"}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsx("h3",{className:"text-sm text-[#6e7681] mb-3",children:"Default: Login Page"}),e.jsx("pre",{className:"text-xs text-[#8b949e] font-mono",children:`// App.tsx
function App() {
  const { user, flyAppUrl } = useAuth();

  // Not logged in → Login page
  if (!user) {
    return <LoginPage />;
  }

  // No instance yet → Loading
  if (!flyAppUrl) {
    return <LoadingSpinner />;
  }

  // Ready → Workspace
  return (
    <ApiProvider baseUrl={flyAppUrl}>
      <Workspace />
    </ApiProvider>
  );
}`})]}),e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4",children:[e.jsx("h3",{className:"text-sm text-[#3fb950] mb-3",children:"After Login: Skip to Workspace"}),e.jsx("pre",{className:"text-xs text-[#8b949e] font-mono",children:`// User visits myjarvis.app
// ↓
// Check Supabase session
// ↓
// Session exists?
//   YES → Get fly_app_url → Workspace
//   NO  → Show Login Page
// ↓
// User logs in
// ↓
// Get fly_app_url from edge function
// ↓
// Store in state/localStorage
// ↓
// Render Workspace with ApiProvider`})]})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Changes to VK React App"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx(t,{className:"w-5 h-5 text-[#3fb950] mt-0.5 flex-shrink-0"}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm text-[#e6edf3]",children:"Add Supabase client and auth hooks"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"Copy lib/supabase.ts and hooks/useAuth.ts from my-jarvis-web"})]})]}),e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx(t,{className:"w-5 h-5 text-[#3fb950] mt-0.5 flex-shrink-0"}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm text-[#e6edf3]",children:"Add Login/Signup pages as routes"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"Copy components from my-jarvis-web, adapt to Vite/React Router"})]})]}),e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx(t,{className:"w-5 h-5 text-[#3fb950] mt-0.5 flex-shrink-0"}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm text-[#e6edf3]",children:"Modify API client to use dynamic fly_app_url"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"Instead of static VITE_API_URL, use fly_app_url from auth state"})]})]}),e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx(t,{className:"w-5 h-5 text-[#3fb950] mt-0.5 flex-shrink-0"}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm text-[#e6edf3]",children:"Add auth guard to App.tsx"}),e.jsx("div",{className:"text-xs text-[#6e7681]",children:"Check session on load, redirect to login if needed"})]})]})]})]}),e.jsxs("section",{className:"bg-[#f85149]/10 rounded-xl p-6 border border-[#f85149]/30",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#f85149] mb-4",children:"What We Don't Need"}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm text-[#8b949e]",children:[e.jsx("span",{className:"text-[#f85149]",children:"✕"}),e.jsx("span",{children:"Vercel proxy routes"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-sm text-[#8b949e]",children:[e.jsx("span",{className:"text-[#f85149]",children:"✕"}),e.jsx("span",{children:"Next.js API routes for app"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-sm text-[#8b949e]",children:[e.jsx("span",{className:"text-[#f85149]",children:"✕"}),e.jsx("span",{children:"user_id in VK database tables"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-sm text-[#8b949e]",children:[e.jsx("span",{className:"text-[#f85149]",children:"✕"}),e.jsx("span",{children:"Shared Postgres for app data"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-sm text-[#8b949e]",children:[e.jsx("span",{className:"text-[#f85149]",children:"✕"}),e.jsx("span",{children:"Complex multi-tenant middleware"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-sm text-[#8b949e]",children:[e.jsx("span",{className:"text-[#f85149]",children:"✕"}),e.jsx("span",{children:"Three separate systems"})]})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#6e7681] mb-4 flex items-center gap-2",children:[e.jsx(o,{className:"w-5 h-5"}),"Environment Variables"]}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4",children:e.jsx("pre",{className:"text-xs text-[#8b949e] font-mono",children:`# .env (VK React app)
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...

# No need for:
# - VITE_API_URL (dynamic from auth)
# - Next.js specific vars
# - Proxy configuration`})})]})]})}export{b as default};
