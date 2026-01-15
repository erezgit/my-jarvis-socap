"use client";

import { Shield, AlertTriangle, CheckCircle2, Code2 } from "lucide-react";

export default function RlsTab() {
  return (
    <div className="space-y-8">
      {/* What is RLS */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-[#3ecf8e]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">What is Row Level Security?</h2>
        </div>
        <p className="text-[#8b949e]">
          RLS is a PostgreSQL feature that adds access control at the database level. Instead of filtering
          data in your application code, the database itself enforces who can see what.
        </p>
        <div className="bg-[#1a1a1a] rounded-lg p-4">
          <div className="text-sm text-[#6e7681] mb-2">Without RLS (dangerous):</div>
          <pre className="text-xs text-[#f85149] font-mono">
{`-- App must remember to filter every query
SELECT * FROM projects WHERE user_id = $1;
-- Easy to forget, leading to data leaks`}</pre>
        </div>
        <div className="bg-[#1a1a1a] rounded-lg p-4">
          <div className="text-sm text-[#6e7681] mb-2">With RLS (secure):</div>
          <pre className="text-xs text-[#3fb950] font-mono">
{`-- Database enforces automatically
SELECT * FROM projects;
-- RLS policy: user can only see their own rows`}</pre>
        </div>
      </div>

      {/* Enabling RLS */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Code2 className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Enabling RLS</h2>
        </div>
        <div className="bg-[#1a1a1a] rounded-lg p-4">
          <pre className="text-xs text-[#e6edf3] font-mono">
{`-- Step 1: Enable RLS on the table
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Step 2: Create policies
CREATE POLICY "Users can view own projects"
  ON projects FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own projects"
  ON projects FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own projects"
  ON projects FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own projects"
  ON projects FOR DELETE
  USING (auth.uid() = user_id);`}</pre>
        </div>
        <div className="flex items-start gap-2 bg-[#f0883e]/10 p-3 rounded-lg">
          <AlertTriangle className="w-4 h-4 text-[#f0883e] mt-0.5" />
          <p className="text-sm text-[#f0883e]">
            Once RLS is enabled, ALL queries are filtered - including from your backend.
            Use service role key to bypass RLS when needed.
          </p>
        </div>
      </div>

      {/* The auth.uid() Function */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#e6edf3]">The auth.uid() Function</h2>
        <p className="text-[#8b949e]">
          <code className="bg-[#1a1a1a] px-2 py-1 rounded text-[#3ecf8e]">auth.uid()</code> returns the
          currently authenticated user&apos;s UUID. It&apos;s extracted from the JWT token automatically.
        </p>
        <div className="bg-[#1a1a1a] rounded-lg p-4">
          <pre className="text-xs text-[#e6edf3] font-mono">
{`-- How auth.uid() works internally
CREATE OR REPLACE FUNCTION auth.uid()
RETURNS uuid
LANGUAGE sql
STABLE
AS $$
  SELECT COALESCE(
    current_setting('request.jwt.claim.sub', true),
    (current_setting('request.jwt.claims', true)::jsonb ->> 'sub')
  )::uuid
$$;`}</pre>
        </div>
      </div>

      {/* Common RLS Patterns */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#e6edf3]">Common RLS Patterns</h2>

        <div className="space-y-4">
          <div className="bg-[#1a1a1a] rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
              <span className="text-[#e6edf3] font-medium">Owner-based Access</span>
            </div>
            <pre className="text-xs text-[#e6edf3] font-mono mt-2">
{`CREATE POLICY "owner_access" ON items
  USING (user_id = auth.uid());`}</pre>
          </div>

          <div className="bg-[#1a1a1a] rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
              <span className="text-[#e6edf3] font-medium">Public Read, Owner Write</span>
            </div>
            <pre className="text-xs text-[#e6edf3] font-mono mt-2">
{`CREATE POLICY "public_read" ON posts
  FOR SELECT USING (true);

CREATE POLICY "owner_write" ON posts
  FOR ALL USING (user_id = auth.uid());`}</pre>
          </div>

          <div className="bg-[#1a1a1a] rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
              <span className="text-[#e6edf3] font-medium">Team-based Access</span>
            </div>
            <pre className="text-xs text-[#e6edf3] font-mono mt-2">
{`CREATE POLICY "team_access" ON documents
  USING (
    team_id IN (
      SELECT team_id FROM team_members
      WHERE user_id = auth.uid()
    )
  );`}</pre>
          </div>
        </div>
      </div>

      {/* My Jarvis RLS Strategy */}
      <div className="bg-[#1a1a1a] border border-[#3ecf8e]/30 rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#3ecf8e]">My Jarvis RLS Strategy</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#e6edf3] font-mono">
{`-- Simple owner-based access for all user tables
CREATE POLICY "user_isolation" ON user_preferences
  FOR ALL USING (user_id = auth.uid());

CREATE POLICY "user_isolation" ON user_sessions
  FOR ALL USING (user_id = auth.uid());

-- Local SQLite tables (projects, tasks, sessions)
-- don't need RLS - they're per-machine already`}</pre>
        </div>
        <p className="text-sm text-[#6e7681]">
          We use simple owner-based RLS because My Jarvis is single-user per machine.
          No team sharing or complex permissions needed initially.
        </p>
      </div>
    </div>
  );
}
