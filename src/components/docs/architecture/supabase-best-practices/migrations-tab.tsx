"use client";

import { Database, FolderTree, Terminal, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function MigrationsTab() {
  return (
    <div className="space-y-8">
      {/* What are Migrations */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Database className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Database Migrations</h2>
        </div>
        <p className="text-[#8b949e]">
          Migrations are version-controlled SQL files that track changes to your database schema.
          Supabase CLI manages migrations locally and syncs them to your cloud project.
        </p>
      </div>

      {/* Setup */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Terminal className="w-5 h-5 text-[#3ecf8e]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Getting Started</h2>
        </div>
        <div className="bg-[#1a1a1a] rounded-lg p-4">
          <pre className="text-xs text-[#e6edf3] font-mono">
{`# Install Supabase CLI
npm install -g supabase

# Initialize in your project
supabase init

# Link to your cloud project
supabase link --project-ref YOUR_PROJECT_REF

# Pull existing schema (if any)
supabase db pull`}</pre>
        </div>
      </div>

      {/* File Structure */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <FolderTree className="w-5 h-5 text-[#f0883e]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Migration File Structure</h2>
        </div>
        <div className="bg-[#1a1a1a] rounded-lg p-4">
          <pre className="text-xs text-[#e6edf3] font-mono">
{`supabase/
├── config.toml              # Supabase configuration
├── seed.sql                 # Initial seed data
└── migrations/
    ├── 20240101000000_init.sql
    ├── 20240102000000_add_users.sql
    └── 20240103000000_add_rls.sql`}</pre>
        </div>
        <p className="text-sm text-[#6e7681]">
          Migration files are timestamped and run in order. Each file should contain
          idempotent SQL that can be safely re-run.
        </p>
      </div>

      {/* Creating Migrations */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#e6edf3]">Creating Migrations</h2>
        <div className="bg-[#1a1a1a] rounded-lg p-4">
          <pre className="text-xs text-[#e6edf3] font-mono">
{`# Create a new migration
supabase migration new add_projects_table

# This creates: supabase/migrations/20240115120000_add_projects_table.sql`}</pre>
        </div>
        <div className="bg-[#1a1a1a] rounded-lg p-4 mt-4">
          <div className="text-sm text-[#6e7681] mb-2">Example migration file:</div>
          <pre className="text-xs text-[#e6edf3] font-mono">
{`-- supabase/migrations/20240115120000_add_projects_table.sql

-- Create table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can manage own projects"
  ON projects FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Create index
CREATE INDEX IF NOT EXISTS idx_projects_user_id ON projects(user_id);

-- Add trigger for updated_at
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION moddatetime(updated_at);`}</pre>
        </div>
      </div>

      {/* Running Migrations */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#e6edf3]">Running Migrations</h2>
        <div className="bg-[#1a1a1a] rounded-lg p-4">
          <pre className="text-xs text-[#e6edf3] font-mono">
{`# Run locally (uses local Postgres via Docker)
supabase start
supabase db reset  # Runs all migrations fresh

# Push to cloud
supabase db push   # Applies new migrations to cloud

# Check status
supabase migration list`}</pre>
        </div>
        <div className="flex items-start gap-2 bg-[#f0883e]/10 p-3 rounded-lg">
          <AlertTriangle className="w-4 h-4 text-[#f0883e] mt-0.5" />
          <p className="text-sm text-[#f0883e]">
            <strong>Warning:</strong> <code>db push</code> can be destructive. Always backup production
            and test migrations locally first.
          </p>
        </div>
      </div>

      {/* Best Practices */}
      <div className="bg-[#252525] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#e6edf3]">Migration Best Practices</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">One change per migration</span>
              <p className="text-sm text-[#6e7681]">Makes rollbacks easier and changes traceable</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">Use IF NOT EXISTS / IF EXISTS</span>
              <p className="text-sm text-[#6e7681]">Makes migrations idempotent and re-runnable</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">Never modify old migrations</span>
              <p className="text-sm text-[#6e7681]">Create new migrations to fix issues</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">Include RLS in same migration</span>
              <p className="text-sm text-[#6e7681]">Table + RLS policy together prevents security gaps</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5" />
            <div>
              <span className="text-[#e6edf3] font-medium">Test locally first</span>
              <p className="text-sm text-[#6e7681]">Use <code>supabase start</code> to test before pushing to cloud</p>
            </div>
          </div>
        </div>
      </div>

      {/* My Jarvis Migration Strategy */}
      <div className="bg-[#1a1a1a] border border-[#58a6ff]/30 rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#58a6ff]">My Jarvis Migration Strategy</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#e6edf3] font-mono">
{`supabase/migrations/
├── 001_user_preferences.sql    # Themes, settings
├── 002_api_keys.sql            # Encrypted API keys
└── 003_session_history.sql     # Cross-device session sync

# Local SQLite (VK) - separate migration system
# Managed by SQLx in Rust, not Supabase`}</pre>
        </div>
        <p className="text-sm text-[#8b949e]">
          We maintain two migration systems: Supabase for cloud tables (auth, preferences),
          and SQLx for local SQLite (projects, tasks, sessions). They never overlap.
        </p>
      </div>
    </div>
  );
}
