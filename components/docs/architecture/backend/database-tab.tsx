"use client";

import { Database, Activity } from "lucide-react";

const databaseClients = [
  {
    name: "Browser Client",
    location: "/lib/supabase/client.ts",
    pattern: "createBrowserClient<Database>()",
    useCase: "Frontend React components",
    color: "#58a6ff",
  },
  {
    name: "Server Client",
    location: "/lib/supabase/server.ts",
    pattern: "createServerClient<Database>()",
    useCase: "API routes with cookies",
    color: "#3fb950",
  },
  {
    name: "Database Service",
    location: "/app/lib/database/database-service.ts",
    pattern: "DatabaseService.withRetry()",
    useCase: "Backend operations with retry",
    color: "#a78bfa",
  },
];

const databaseCode = `// Three-Client Database Architecture
// Frontend Browser Client: /lib/supabase/client.ts
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

// Server-side Client: /lib/supabase/server.ts
export async function createClient() {
  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { /* cookie handling */ } }
  )
}

// Database Service: /app/lib/database/database-service.ts
class DatabaseService {
  async withRetry<T>(operation: () => Promise<T>, maxRetries = 3) {
    // Exponential backoff retry logic
  }
}`;

export default function DatabaseTab() {
  return (
    <div className="space-y-6">
      {/* Three-Client Architecture */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Three-Client Database Architecture</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Optimal authentication and connection handling with three specialized Supabase clients
        </p>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {databaseClients.map((client) => (
            <div
              key={client.name}
              className="bg-[#1e1e1e] rounded-lg p-4 border-t-2"
              style={{ borderColor: client.color }}
            >
              <h3 className="text-sm font-bold mb-2" style={{ color: client.color }}>
                {client.name}
              </h3>
              <p className="text-xs font-mono text-[#6e7681] mb-2">{client.location}</p>
              <code
                className="text-xs px-2 py-1 rounded block mb-2"
                style={{ backgroundColor: `${client.color}20`, color: client.color }}
              >
                {client.pattern}
              </code>
              <p className="text-xs text-[#8b949e]">{client.useCase}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Database Code */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Client Implementation</h2>
        <pre className="bg-[#252525] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
          {databaseCode}
        </pre>
      </section>

      {/* Core Tables */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Core Database Tables</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Database className="w-5 h-5 text-[#58a6ff]" />
              <h3 className="text-sm font-medium text-[#e6edf3]">user_instances</h3>
            </div>
            <div className="space-y-1 text-xs">
              <div className="flex gap-2">
                <span className="text-[#a78bfa] font-mono w-24">user_id</span>
                <span className="text-[#6e7681]">UUID (FK to auth.users)</span>
              </div>
              <div className="flex gap-2">
                <span className="text-[#a78bfa] font-mono w-24">app_name</span>
                <span className="text-[#6e7681]">Fly app name</span>
              </div>
              <div className="flex gap-2">
                <span className="text-[#a78bfa] font-mono w-24">fly_app_url</span>
                <span className="text-[#6e7681]">Agent URL</span>
              </div>
              <div className="flex gap-2">
                <span className="text-[#a78bfa] font-mono w-24">status</span>
                <span className="text-[#6e7681]">active/inactive</span>
              </div>
              <div className="flex gap-2">
                <span className="text-[#a78bfa] font-mono w-24">password</span>
                <span className="text-[#6e7681]">For admin access</span>
              </div>
            </div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="w-5 h-5 text-[#f85149]" />
              <h3 className="text-sm font-medium text-[#e6edf3]">token_usage</h3>
            </div>
            <div className="space-y-1 text-xs">
              <div className="flex gap-2">
                <span className="text-[#f85149] font-mono w-24">user_id</span>
                <span className="text-[#6e7681]">UUID</span>
              </div>
              <div className="flex gap-2">
                <span className="text-[#f85149] font-mono w-24">session_id</span>
                <span className="text-[#6e7681]">Chat session</span>
              </div>
              <div className="flex gap-2">
                <span className="text-[#f85149] font-mono w-24">input_tokens</span>
                <span className="text-[#6e7681]">Prompt size</span>
              </div>
              <div className="flex gap-2">
                <span className="text-[#f85149] font-mono w-24">output_tokens</span>
                <span className="text-[#6e7681]">Response size</span>
              </div>
              <div className="flex gap-2">
                <span className="text-[#f85149] font-mono w-24">cost</span>
                <span className="text-[#6e7681]">USD estimate</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
