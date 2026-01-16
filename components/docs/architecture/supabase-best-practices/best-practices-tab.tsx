"use client";

import { CheckCircle2 } from "lucide-react";

export default function BestPracticesTab() {
  return (
    <div className="space-y-6">
      {/* General Best Practices */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3ecf8e] mb-4">General Best Practices</h2>
        <div className="space-y-3">
          {[
            "Always use Row Level Security (RLS) for multi-tenant data",
            "Never expose service role key in client-side code",
            "Use UUID for primary keys instead of sequential integers",
            "Create indexes on foreign key columns and commonly queried fields",
            "Use migrations for all schema changes",
            "Keep RLS policies simple and performant",
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
              <CheckCircle2 className="w-4 h-4 text-[#3ecf8e] flex-shrink-0" />
              <span className="text-sm text-[#e6edf3]">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Security */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Security Best Practices</h2>
        <div className="space-y-3">
          {[
            "Enable RLS on all tables that contain user data",
            "Use service role only server-side, never expose to clients",
            "Validate all user inputs before database operations",
            "Use prepared statements to prevent SQL injection",
            "Implement rate limiting for public endpoints",
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
              <CheckCircle2 className="w-4 h-4 text-[#58a6ff] flex-shrink-0" />
              <span className="text-sm text-[#e6edf3]">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Performance */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Performance Best Practices</h2>
        <div className="space-y-3">
          {[
            "Index columns used in WHERE clauses and JOINs",
            "Use connection pooling (PgBouncer) for high concurrency",
            "Avoid N+1 queries by using proper JOINs",
            "Cache frequently accessed, rarely changing data",
            "Monitor query performance with pg_stat_statements",
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
              <CheckCircle2 className="w-4 h-4 text-[#f0883e] flex-shrink-0" />
              <span className="text-sm text-[#e6edf3]">{item}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
