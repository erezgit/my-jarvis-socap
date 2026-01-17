"use client";

import { Key, Mail, Github, Chrome, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function AuthTab() {
  return (
    <div className="space-y-8">
      {/* Auth Overview */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Key className="w-5 h-5 text-[#a78bfa]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Supabase Authentication</h2>
        </div>
        <p className="text-[#8b949e]">
          Supabase Auth provides a complete authentication system with multiple providers,
          session management, and JWT tokens that integrate directly with RLS policies.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="bg-[#1a1a1a] rounded-lg p-4 space-y-2 text-center">
            <Mail className="w-6 h-6 text-[#58a6ff] mx-auto" />
            <span className="text-[#e6edf3] font-medium block">Email/Password</span>
            <p className="text-xs text-[#6e7681]">Traditional signup with email verification</p>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 space-y-2 text-center">
            <Github className="w-6 h-6 text-[#e6edf3] mx-auto" />
            <span className="text-[#e6edf3] font-medium block">OAuth Providers</span>
            <p className="text-xs text-[#6e7681]">GitHub, Google, Discord, and more</p>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 space-y-2 text-center">
            <Chrome className="w-6 h-6 text-[#f0883e] mx-auto" />
            <span className="text-[#e6edf3] font-medium block">Magic Links</span>
            <p className="text-xs text-[#6e7681]">Passwordless email authentication</p>
          </div>
        </div>
      </div>

      {/* Client-Side Setup */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#e6edf3]">Client-Side Setup (React)</h2>
        <div className="bg-[#1a1a1a] rounded-lg p-4">
          <pre className="text-xs text-[#e6edf3] font-mono">
{`// lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Using Auth
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'secure-password'
});

// Get current user
const { data: { user } } = await supabase.auth.getUser();

// OAuth login
await supabase.auth.signInWithOAuth({
  provider: 'github',
  options: { redirectTo: window.location.origin }
});`}</pre>
        </div>
      </div>

      {/* Session Management */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#e6edf3]">Session Management</h2>
        <div className="bg-[#1a1a1a] rounded-lg p-4">
          <pre className="text-xs text-[#e6edf3] font-mono">
{`// Listen for auth changes
supabase.auth.onAuthStateChange((event, session) => {
  if (event === 'SIGNED_IN') {
    console.log('User signed in:', session?.user.id);
  }
  if (event === 'SIGNED_OUT') {
    console.log('User signed out');
  }
  if (event === 'TOKEN_REFRESHED') {
    console.log('Token was refreshed');
  }
});

// Sign out
await supabase.auth.signOut();`}</pre>
        </div>
        <div className="flex items-start gap-2 bg-[#58a6ff]/10 p-3 rounded-lg">
          <CheckCircle2 className="w-4 h-4 text-[#58a6ff] mt-0.5" />
          <p className="text-sm text-[#58a6ff]">
            Supabase automatically handles token refresh and session persistence in localStorage.
          </p>
        </div>
      </div>

      {/* Server-Side Auth */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#e6edf3]">Server-Side Auth (Next.js)</h2>
        <div className="bg-[#1a1a1a] rounded-lg p-4">
          <pre className="text-xs text-[#e6edf3] font-mono">
{`// middleware.ts - Protect routes
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { NextResponse } from 'next/server';

export async function middleware(req) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });

  const { data: { session } } = await supabase.auth.getSession();

  // Redirect unauthenticated users
  if (!session && req.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return res;
}`}</pre>
        </div>
      </div>

      {/* Security Best Practices */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-[#f0883e]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Security Best Practices</h2>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">Use anon key in frontend</span>
              <p className="text-sm text-[#6e7681]">The anon key is safe to expose - RLS protects your data</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">Never expose service role key</span>
              <p className="text-sm text-[#6e7681]">Service role bypasses RLS - server-only, never in client code</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">Validate JWT on backend</span>
              <p className="text-sm text-[#6e7681]">For custom APIs, always verify the JWT signature</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">Enable email verification</span>
              <p className="text-sm text-[#6e7681]">Prevent fake signups by requiring email confirmation</p>
            </div>
          </div>
        </div>
      </div>

      {/* My Jarvis Auth Strategy */}
      <div className="bg-[#1a1a1a] border border-[#a78bfa]/30 rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#a78bfa]">My Jarvis Auth Strategy</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <span className="text-[#e6edf3]">GitHub OAuth as primary (developers)</span>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <span className="text-[#e6edf3]">Email/password as fallback</span>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <span className="text-[#e6edf3]">Frontend handles auth UI (Supabase Auth UI component)</span>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <span className="text-[#e6edf3]">Rust backend validates JWT for API calls</span>
          </div>
        </div>
      </div>
    </div>
  );
}
