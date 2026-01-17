"use client";

import { ArrowRight, CheckCircle2, Copy, ExternalLink, Users, Database, Cloud, Zap } from "lucide-react";

// Auth flow steps
const authFlow = [
  { step: 1, title: "App Load", detail: "Check Supabase session", color: "#58a6ff" },
  { step: 2, title: "Login Page", detail: "If no session, show login", color: "#3fb950" },
  { step: 3, title: "Supabase Auth", detail: "GitHub/Google/Magic Link", color: "#a78bfa" },
  { step: 4, title: "Edge Function", detail: "Get fly_app_url", color: "#f0883e" },
  { step: 5, title: "Connect", detail: "Direct to Fly backend", color: "#f85149" },
];

export default function AuthBackendTab() {
  return (
    <div className="space-y-6">
      {/* Simplified Architecture Banner */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Simplified Architecture (Jan 15, 2026)</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Two-piece architecture: VK React app with auth → Direct connection to user&apos;s Fly backend. No proxy layer.
        </p>
        <div className="flex items-center justify-center gap-4">
          <div className="bg-[#252525] rounded-lg p-4 text-center">
            <Cloud className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-sm font-medium text-[#e6edf3]">VK React App</div>
            <div className="text-xs text-[#6e7681]">Login + Workspace</div>
            <div className="text-xs text-[#6e7681]">Vercel (static)</div>
          </div>
          <ArrowRight className="w-6 h-6 text-[#3fb950]" />
          <div className="bg-[#252525] rounded-lg p-4 text-center">
            <Database className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
            <div className="text-sm font-medium text-[#e6edf3]">Supabase</div>
            <div className="text-xs text-[#6e7681]">Auth + user_instances</div>
            <div className="text-xs text-[#6e7681]">Edge function lookup</div>
          </div>
          <ArrowRight className="w-6 h-6 text-[#3fb950]" />
          <div className="bg-[#252525] rounded-lg p-4 text-center">
            <Zap className="w-6 h-6 text-[#f0883e] mx-auto mb-2" />
            <div className="text-sm font-medium text-[#e6edf3]">Fly.io Backend</div>
            <div className="text-xs text-[#6e7681]">Per-user instance</div>
            <div className="text-xs text-[#6e7681]">Direct connection</div>
          </div>
        </div>
      </section>

      {/* React-First Auth Banner */}
      <section className="bg-[#58a6ff]/10 rounded-xl p-6 border border-[#58a6ff]/30">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-2">React-First Auth (Updated Jan 15, 2026)</h2>
        <p className="text-sm text-[#8b949e]">
          Login and signup pages live in the VK React app. Copy directly from my-jarvis-web.
          No separate Next.js app needed for auth.
        </p>
      </section>

      {/* Auth Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Authentication Flow</h2>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {authFlow.map((step, i) => (
            <div key={step.step} className="flex items-center gap-3">
              <div
                className="bg-[#252525] rounded-lg p-3 text-center w-32"
                style={{ borderTop: `2px solid ${step.color}` }}
              >
                <div className="text-xs font-bold mb-1" style={{ color: step.color }}>
                  {step.step}. {step.title}
                </div>
                <div className="text-xs text-[#6e7681]">{step.detail}</div>
              </div>
              {i < authFlow.length - 1 && <ArrowRight className="w-4 h-4 text-[#6e7681]" />}
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Auth Flow - from multi-tenant */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Detailed Authentication Flow</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold flex-shrink-0">1</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">User lands on myjarvis.app</div>
              <div className="text-xs text-[#6e7681]">React app checks Supabase session. If logged in → skip to workspace.</div>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-[#3fb950]/20 flex items-center justify-center text-[#3fb950] font-bold flex-shrink-0">2</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Login/Signup page (copied from my-jarvis-web)</div>
              <div className="text-xs text-[#6e7681]">Supabase Auth with GitHub, Google, Magic Link options.</div>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-[#a78bfa]/20 flex items-center justify-center text-[#a78bfa] font-bold flex-shrink-0">3</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Supabase edge function: get user&apos;s fly_app_url</div>
              <div className="text-xs text-[#6e7681]">Query user_instances table, return fly_app_url + generate JWT.</div>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-[#f0883e]/20 flex items-center justify-center text-[#f0883e] font-bold flex-shrink-0">4</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">React stores fly_app_url, connects directly to Fly</div>
              <div className="text-xs text-[#6e7681]">All API calls: https://&#123;fly_app_url&#125;/api/* with JWT header.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Copy from my-jarvis-web */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4 flex items-center gap-2">
          <Copy className="w-5 h-5" />
          Copy from my-jarvis-web
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          These files already exist in my-jarvis-web. Copy them into the VK React frontend.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm text-[#58a6ff] mb-2">Auth Pages</h3>
            <div className="space-y-1 text-xs text-[#8b949e] font-mono">
              <div>app/login/page.tsx</div>
              <div>app/signup/page.tsx</div>
              <div>components/auth/LoginForm.tsx</div>
              <div>components/auth/SignupForm.tsx</div>
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm text-[#3fb950] mb-2">Auth Utilities</h3>
            <div className="space-y-1 text-xs text-[#8b949e] font-mono">
              <div>lib/supabase.ts</div>
              <div>hooks/useAuth.ts</div>
              <div>lib/desktop/auth.ts (getUserInstance)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Supabase Client Setup */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Supabase Client in React</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// lib/supabase.ts (copy from my-jarvis-web)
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
}`}
          </pre>
        </div>
      </section>

      {/* Edge Function for Instance Lookup */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Supabase Edge Function</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Simple function that returns the user&apos;s Fly app URL from user_instances table.
        </p>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
{`// supabase/functions/get-instance/index.ts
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
});`}
          </pre>
        </div>
      </section>

      {/* user_instances Table */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">user_instances Table (Existing)</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          We reuse the existing user_instances table from my-jarvis-web. No changes needed.
        </p>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono">
{`-- Already exists in Supabase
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
WHERE user_id = auth.uid() AND status = 'ready';`}
          </pre>
        </div>
      </section>

      {/* Per-User Isolation - from multi-tenant */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Per-User Isolation</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-sm text-[#3fb950] mb-3 flex items-center gap-2">
              <Users className="w-4 h-4" />
              User A
            </div>
            <div className="space-y-2 text-xs font-mono">
              <div className="text-[#58a6ff]">my-jarvis-usera.fly.dev</div>
              <div className="ml-4 text-[#6e7681]">├── SQLite database</div>
              <div className="ml-4 text-[#6e7681]">├── Projects, Tasks, Sessions</div>
              <div className="ml-4 text-[#6e7681]">├── Agent workspaces</div>
              <div className="ml-4 text-[#6e7681]">└── Persistent volume</div>
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-sm text-[#a78bfa] mb-3 flex items-center gap-2">
              <Users className="w-4 h-4" />
              User B
            </div>
            <div className="space-y-2 text-xs font-mono">
              <div className="text-[#58a6ff]">my-jarvis-userb.fly.dev</div>
              <div className="ml-4 text-[#6e7681]">├── SQLite database</div>
              <div className="ml-4 text-[#6e7681]">├── Projects, Tasks, Sessions</div>
              <div className="ml-4 text-[#6e7681]">├── Agent workspaces</div>
              <div className="ml-4 text-[#6e7681]">└── Persistent volume</div>
            </div>
          </div>
        </div>
        <p className="text-xs text-[#6e7681] mt-4 text-center">
          Complete isolation: Each user has their own Fly.io app with separate database and storage.
        </p>
      </section>

      {/* Router Guard */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Router Guard Pattern</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm text-[#6e7681] mb-3">Default: Login Page</h3>
            <pre className="text-xs text-[#8b949e] font-mono">
{`// App.tsx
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
}`}
            </pre>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm text-[#3fb950] mb-3">After Login: Skip to Workspace</h3>
            <pre className="text-xs text-[#8b949e] font-mono">
{`// User visits myjarvis.app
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
// Render Workspace with ApiProvider`}
            </pre>
          </div>
        </div>
      </section>

      {/* What Changes in VK */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Changes to VK React App</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-sm text-[#e6edf3]">Add Supabase client and auth hooks</div>
              <div className="text-xs text-[#6e7681]">Copy lib/supabase.ts and hooks/useAuth.ts from my-jarvis-web</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-sm text-[#e6edf3]">Add Login/Signup pages as routes</div>
              <div className="text-xs text-[#6e7681]">Copy components from my-jarvis-web, adapt to Vite/React Router</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-sm text-[#e6edf3]">Modify API client to use dynamic fly_app_url</div>
              <div className="text-xs text-[#6e7681]">Instead of static VITE_API_URL, use fly_app_url from auth state</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-sm text-[#e6edf3]">Add auth guard to App.tsx</div>
              <div className="text-xs text-[#6e7681]">Check session on load, redirect to login if needed</div>
            </div>
          </div>
        </div>
      </section>

      {/* What We DON'T Need - from multi-tenant */}
      <section className="bg-[#f85149]/10 rounded-xl p-6 border border-[#f85149]/30">
        <h2 className="text-lg font-semibold text-[#f85149] mb-4">What We Don&apos;t Need</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>Vercel proxy routes</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>Next.js API routes for app</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>user_id in VK database tables</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>Shared Postgres for app data</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>Complex multi-tenant middleware</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#8b949e]">
            <span className="text-[#f85149]">✕</span>
            <span>Three separate systems</span>
          </div>
        </div>
      </section>

      {/* Environment Variables */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#6e7681] mb-4 flex items-center gap-2">
          <ExternalLink className="w-5 h-5" />
          Environment Variables
        </h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono">
{`# .env (VK React app)
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...

# No need for:
# - VITE_API_URL (dynamic from auth)
# - Next.js specific vars
# - Proxy configuration`}
          </pre>
        </div>
      </section>
    </div>
  );
}
