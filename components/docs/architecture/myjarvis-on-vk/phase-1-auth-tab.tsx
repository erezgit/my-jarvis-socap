"use client";

import { ArrowRight, CheckCircle2, Copy, Database, Cloud, Zap, Shield } from "lucide-react";

// Phase 1: Add Auth to VK React App - COMPLETED
// Content sourced from: auth-backend-tab.tsx

export default function Phase1AuthTab() {
  return (
    <div className="space-y-6">
      {/* 1. HEADER SECTION */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-[#3fb950]">Phase 1: Add Auth to VK React App</h2>
          <span className="text-xs px-3 py-1 rounded-full bg-[#3fb950]/20 text-[#3fb950] font-medium">
            completed
          </span>
        </div>
        <p className="text-sm text-[#8b949e]">
          Copy authentication from my-jarvis-web into VK React app. Users log in via Supabase,
          get their fly_app_url, and connect directly to their Fly backend.
        </p>
      </section>

      {/* 2. WHAT section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">What We're Building</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          A login system that authenticates users and retrieves their personal Fly.io backend URL.
        </p>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
            Login/signup pages in VK React app
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
            Supabase client configured for Vite
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
            useAuth hook returning user + flyAppUrl
          </div>
          <div className="flex items-center gap-2 text-sm text-[#e6edf3]">
            <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
            Edge function for fly_app_url lookup
          </div>
        </div>
      </section>

      {/* 3. WHY section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Why This Phase Matters</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          <span className="text-[#3fb950] font-medium">After Phase 0</span> (local VK setup),
          we need authentication before users can connect to their personal Fly backend.
        </p>
        <p className="text-sm text-[#8b949e]">
          <span className="text-[#58a6ff] font-medium">Enables Phase 2:</span> Direct React-to-Fly connection
          using the fly_app_url retrieved during auth.
        </p>
      </section>

      {/* 4. HOW section - Architecture Overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Steps</h2>

        {/* Architecture Diagram */}
        <div className="bg-[#252525] rounded-lg p-4 mb-6">
          <div className="flex items-center justify-center gap-4">
            <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
              <Cloud className="w-5 h-5 text-[#58a6ff] mx-auto mb-1" />
              <div className="text-xs font-medium text-[#e6edf3]">VK React App</div>
              <div className="text-xs text-[#6e7681]">Login + Workspace</div>
            </div>
            <ArrowRight className="w-5 h-5 text-[#3fb950]" />
            <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
              <Database className="w-5 h-5 text-[#a78bfa] mx-auto mb-1" />
              <div className="text-xs font-medium text-[#e6edf3]">Supabase</div>
              <div className="text-xs text-[#6e7681]">Auth + user_instances</div>
            </div>
            <ArrowRight className="w-5 h-5 text-[#3fb950]" />
            <div className="bg-[#1e1e1e] rounded-lg p-3 text-center">
              <Zap className="w-5 h-5 text-[#f0883e] mx-auto mb-1" />
              <div className="text-xs font-medium text-[#e6edf3]">Fly.io Backend</div>
              <div className="text-xs text-[#6e7681]">Direct connection</div>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#58a6ff]/20 flex items-center justify-center text-[#58a6ff] font-bold text-xs flex-shrink-0">1</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Copy auth from my-jarvis-web</div>
              <div className="text-xs text-[#6e7681]">Login/signup pages, Supabase client, useAuth hook</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#3fb950]/20 flex items-center justify-center text-[#3fb950] font-bold text-xs flex-shrink-0">2</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Adapt for Vite environment</div>
              <div className="text-xs text-[#6e7681]">Use import.meta.env.VITE_* instead of process.env</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#a78bfa]/20 flex items-center justify-center text-[#a78bfa] font-bold text-xs flex-shrink-0">3</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Create edge function</div>
              <div className="text-xs text-[#6e7681]">Query user_instances table, return fly_app_url</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#f0883e]/20 flex items-center justify-center text-[#f0883e] font-bold text-xs flex-shrink-0">4</div>
            <div>
              <div className="text-sm font-medium text-[#e6edf3]">Add auth guard to App.tsx</div>
              <div className="text-xs text-[#6e7681]">Show login if no session, workspace if authenticated</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CODE EXAMPLES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Code Examples</h2>

        {/* Supabase Client */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-[#58a6ff] mb-2">lib/supabase.ts</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);`}</pre>
          </div>
        </div>

        {/* useAuth Hook */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-[#3fb950] mb-2">hooks/useAuth.ts</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [flyAppUrl, setFlyAppUrl] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        const url = await getUserFlyAppUrl(session.user.id);
        setFlyAppUrl(url);
      }
    });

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
}`}</pre>
          </div>
        </div>

        {/* Edge Function */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-[#a78bfa] mb-2">supabase/functions/get-instance/index.ts</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`Deno.serve(async (req) => {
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

  const { data: instance } = await supabase
    .from('user_instances')
    .select('fly_app_url, status')
    .eq('user_id', user.id)
    .eq('status', 'ready')
    .single();

  if (!instance) {
    return new Response(JSON.stringify({ error: 'No instance' }), { status: 404 });
  }

  return new Response(JSON.stringify({ fly_app_url: instance.fly_app_url }));
});`}</pre>
          </div>
        </div>

        {/* App.tsx Guard */}
        <div>
          <h3 className="text-sm font-medium text-[#f0883e] mb-2">App.tsx - Auth Guard</h3>
          <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
            <pre className="text-[#e6edf3]">{`function App() {
  const { user, flyAppUrl } = useAuth();

  // Not logged in → Login page
  if (!user) {
    return <LoginPage />;
  }

  // No instance yet → Loading
  if (!flyAppUrl) {
    return <LoadingSpinner />;
  }

  // Ready → Workspace with API provider
  return (
    <ApiProvider baseUrl={flyAppUrl}>
      <Workspace />
    </ApiProvider>
  );
}`}</pre>
          </div>
        </div>
      </section>

      {/* 6. KEY FILES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Files</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm text-[#58a6ff] mb-2 flex items-center gap-2">
              <Copy className="w-4 h-4" />
              Copy from my-jarvis-web
            </h3>
            <div className="space-y-1 text-xs text-[#8b949e] font-mono">
              <div>app/login/page.tsx</div>
              <div>app/signup/page.tsx</div>
              <div>components/auth/LoginForm.tsx</div>
              <div>lib/supabase.ts</div>
              <div>hooks/useAuth.ts</div>
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm text-[#3fb950] mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Create New
            </h3>
            <div className="space-y-1 text-xs text-[#8b949e] font-mono">
              <div>supabase/functions/get-instance/</div>
              <div>.env (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)</div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DEPENDENCIES section */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Dependencies</h2>
        <div className="flex items-center gap-3">
          <div className="bg-[#6e7681]/20 rounded-lg px-3 py-2 text-sm text-[#6e7681]">
            Phase 0: Local Development Setup
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#3fb950]/20 rounded-lg px-3 py-2 text-sm text-[#3fb950] font-medium">
            Phase 1: Add Auth (this phase)
          </div>
        </div>
      </section>
    </div>
  );
}
