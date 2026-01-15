"use client";

import { Users } from "lucide-react";

export default function MultiTenantTab() {
  return (
    <div className="space-y-6">
      {/* User Isolation */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">User Isolation Model</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Add user_id only to top-level tables (projects, repos). Everything else inherits isolation via foreign keys. One shared Supabase Postgres for all users.
        </p>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono">
{`-- Add user_id to projects
ALTER TABLE projects ADD COLUMN user_id UUID REFERENCES users(id);

-- Add index for fast filtering
CREATE INDEX idx_projects_user_id ON projects(user_id);

-- All queries filter by user_id
SELECT * FROM projects WHERE user_id = $1;
SELECT t.* FROM tasks t
  JOIN projects p ON t.project_id = p.id
  WHERE p.user_id = $1;`}
          </pre>
        </div>
      </section>

      {/* Isolation Diagram */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Per-User Data Structure</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-sm text-[#3fb950] mb-3 flex items-center gap-2">
              <Users className="w-4 h-4" />
              User A
            </div>
            <div className="space-y-2 text-xs font-mono">
              <div className="text-[#58a6ff]">Project (user_id=A)</div>
              <div className="ml-4 text-[#6e7681]">├── Task 1</div>
              <div className="ml-8 text-[#6e7681]">└── Workspace → Session</div>
              <div className="ml-4 text-[#6e7681]">└── Task 2</div>
              <div className="ml-8 text-[#6e7681]">└── Workspace → Session</div>
            </div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-sm text-[#a78bfa] mb-3 flex items-center gap-2">
              <Users className="w-4 h-4" />
              User B
            </div>
            <div className="space-y-2 text-xs font-mono">
              <div className="text-[#58a6ff]">Project (user_id=B)</div>
              <div className="ml-4 text-[#6e7681]">├── Task 1</div>
              <div className="ml-8 text-[#6e7681]">└── Workspace → Session</div>
              <div className="ml-4 text-[#6e7681]">└── Task 2</div>
              <div className="ml-8 text-[#6e7681]">└── Workspace → Session</div>
            </div>
          </div>
        </div>
      </section>

      {/* New Users Table */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">New Users Table</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono">
{`CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  supabase_id TEXT UNIQUE,  -- Link to Supabase auth
  name TEXT,
  avatar_url TEXT,
  plan TEXT DEFAULT 'free',  -- 'free', 'pro', 'enterprise'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`}
          </pre>
        </div>
      </section>
    </div>
  );
}
