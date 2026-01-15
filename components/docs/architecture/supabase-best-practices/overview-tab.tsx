"use client";

import { Database, Shield, Users, Zap, CheckCircle2 } from "lucide-react";

export default function OverviewTab() {
  return (
    <div className="space-y-8">
      {/* What is Supabase */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Database className="w-5 h-5 text-[#3ecf8e]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">What is Supabase?</h2>
        </div>
        <p className="text-[#8b949e]">
          Supabase is an open-source Firebase alternative built on PostgreSQL. It provides:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-[#58a6ff]" />
              <span className="text-[#e6edf3] font-medium">PostgreSQL Database</span>
            </div>
            <p className="text-sm text-[#6e7681]">Full Postgres with extensions, migrations, and real-time subscriptions</p>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#3ecf8e]" />
              <span className="text-[#e6edf3] font-medium">Row Level Security</span>
            </div>
            <p className="text-sm text-[#6e7681]">Database-level policies that enforce access control automatically</p>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#a78bfa]" />
              <span className="text-[#e6edf3] font-medium">Authentication</span>
            </div>
            <p className="text-sm text-[#6e7681]">Built-in auth with social providers, magic links, and JWTs</p>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#f0883e]" />
              <span className="text-[#e6edf3] font-medium">Real-time</span>
            </div>
            <p className="text-sm text-[#6e7681]">WebSocket subscriptions for live data updates</p>
          </div>
        </div>
      </div>

      {/* Why Supabase for My Jarvis */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#e6edf3]">Why Supabase for My Jarvis?</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">User Isolation via RLS</span>
              <p className="text-sm text-[#6e7681]">Each user only sees their own data - enforced at database level, not application code</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">VK Local + Supabase Cloud</span>
              <p className="text-sm text-[#6e7681]">VK keeps SQLite for agent orchestration; Supabase handles user auth and cross-device data</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">Cost Effective</span>
              <p className="text-sm text-[#6e7681]">Free tier: 500MB database, 50K monthly active users, unlimited API requests</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">Instant APIs</span>
              <p className="text-sm text-[#6e7681]">Auto-generated REST and GraphQL APIs - no backend code needed for CRUD</p>
            </div>
          </div>
        </div>
      </div>

      {/* Architecture Decision */}
      <div className="bg-[#1a1a1a] border border-[#3ecf8e]/30 rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#3ecf8e]">My Jarvis Architecture Decision</h2>
        <div className="bg-[#252525] rounded-lg p-4 font-mono text-sm">
          <div className="text-[#6e7681]">// Two-database pattern</div>
          <div className="mt-2">
            <span className="text-[#a78bfa]">Local SQLite</span>
            <span className="text-[#8b949e]"> → Agent sessions, worktrees, task execution</span>
          </div>
          <div>
            <span className="text-[#3ecf8e]">Supabase</span>
            <span className="text-[#8b949e]"> → User auth, preferences, cross-device sync</span>
          </div>
        </div>
        <p className="text-sm text-[#6e7681]">
          This hybrid approach keeps VK&apos;s fast local operations while adding cloud-native user management.
          The local SQLite is the source of truth for agent work; Supabase is source of truth for user identity.
        </p>
      </div>
    </div>
  );
}
