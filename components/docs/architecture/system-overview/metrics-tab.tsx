"use client";

export default function MetricsTab() {
  return (
    <div className="space-y-6">
      {/* Performance Metrics */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Performance Characteristics</h2>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Response Time Optimization</h4>
            <div className="space-y-2">
              {[
                { metric: "Frontend Caching", value: "5-minute stale-time" },
                { metric: "Streaming Responses", value: "Real-time via NDJSON" },
                { metric: "Container Warmup", value: "Recently used stay warm" },
                { metric: "Edge Delivery", value: "Vercel global CDN" },
              ].map((item) => (
                <div key={item.metric} className="flex justify-between text-xs">
                  <span className="text-[#8b949e]">{item.metric}</span>
                  <span className="text-[#3fb950]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h4 className="text-sm font-medium text-[#e6edf3] mb-3">Cost Optimization (92% Reduction)</h4>
            <div className="space-y-2">
              {[
                { metric: "Auto-Stop Containers", value: "Pay for active time only" },
                { metric: "Cache-Optimized AI", value: "Reduced API costs" },
                { metric: "Single Storage Layer", value: "No duplicate charges" },
                { metric: "Resource Allocation", value: "2GB right-sized containers" },
              ].map((item) => (
                <div key={item.metric} className="flex justify-between text-xs">
                  <span className="text-[#8b949e]">{item.metric}</span>
                  <span className="text-[#a78bfa]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* System Health Indicators */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">System Health Indicators</h2>

        <div className="grid grid-cols-4 gap-4">
          {[
            { metric: "User Response Time", target: "< 2 seconds", desc: "File operations, instant cached", color: "#3fb950" },
            { metric: "AI Response Latency", target: "< 500ms first token", desc: "Real-time streaming", color: "#58a6ff" },
            { metric: "Container Reliability", target: "99.9% uptime", desc: "Active user sessions", color: "#a78bfa" },
            { metric: "Data Durability", target: "Zero data loss", desc: "Persistent volumes", color: "#f0883e" },
          ].map((item) => (
            <div
              key={item.metric}
              className="bg-[#1e1e1e] rounded-lg p-4 text-center border-t-2"
              style={{ borderColor: item.color }}
            >
              <div className="text-lg font-bold mb-1" style={{ color: item.color }}>{item.target}</div>
              <div className="text-sm text-[#e6edf3] mb-1">{item.metric}</div>
              <div className="text-xs text-[#6e7681]">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Economic Efficiency */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Economic Efficiency</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
            <div className="text-2xl font-bold text-[#3fb950] mb-1">$2-3</div>
            <div className="text-sm text-[#e6edf3]">Daily Cost Per User</div>
            <div className="text-xs text-[#6e7681]">Current usage patterns</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
            <div className="text-2xl font-bold text-[#58a6ff] mb-1">90%</div>
            <div className="text-sm text-[#e6edf3]">Cost Reduction</div>
            <div className="text-xs text-[#6e7681]">Auto-scaling architecture</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
            <div className="text-2xl font-bold text-[#a78bfa] mb-1">Linear</div>
            <div className="text-sm text-[#e6edf3]">Scaling Economics</div>
            <div className="text-xs text-[#6e7681]">Cost scales with user growth</div>
          </div>
        </div>
      </section>
    </div>
  );
}
