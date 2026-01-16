"use client";

import { CheckCircle2, ArrowRight } from "lucide-react";
import { vkInheritance, vkTables, vkFileRefs } from "./data/vk-foundation-data";

export default function VkFoundationTab() {
  return (
    <div className="space-y-6">
      {/* What We Keep */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">What We Keep Unchanged</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          VK&apos;s core architecture is battle-tested. We inherit these systems directly.
        </p>
        <div className="grid grid-cols-2 gap-3">
          {vkInheritance.keep.map((item) => (
            <div key={item.item} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
              <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
              <div>
                <span className="text-sm text-[#e6edf3]">{item.item}</span>
                <span className="text-xs text-[#6e7681] ml-2">({item.detail})</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What We Modify */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">What We Modify</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Minimal changes to transform VK into My Jarvis.
        </p>
        <div className="space-y-3">
          {vkInheritance.modify.map((item) => (
            <div key={item.item} className="flex items-center gap-4 bg-[#252525] rounded-lg p-4">
              <div className="w-32 text-sm font-medium text-[#f0883e]">{item.item}</div>
              <div className="flex-1 flex items-center gap-3">
                <span className="text-sm text-[#6e7681] bg-[#1e1e1e] px-3 py-1 rounded">{item.from}</span>
                <ArrowRight className="w-4 h-4 text-[#6e7681]" />
                <span className="text-sm text-[#e6edf3] bg-[#3fb950]/20 px-3 py-1 rounded">{item.to}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Database Tables */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">VK Database Schema</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          We use VK&apos;s existing tables, adding user_id for multi-tenant isolation.
        </p>
        <div className="flex items-center justify-center gap-2 mb-6">
          {vkTables.map((table, i) => (
            <div key={table.name} className="flex items-center gap-2">
              <div
                className="rounded-lg p-3 text-center"
                style={{ backgroundColor: `${table.color}10` }}
              >
                <span className="text-xs font-mono" style={{ color: table.color }}>{table.name}</span>
              </div>
              {i < vkTables.length - 1 && <ArrowRight className="w-4 h-4 text-[#6e7681]" />}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-5 gap-3">
          {vkTables.map((table) => (
            <div
              key={table.name}
              className="bg-[#252525] rounded-lg p-3 border-t-2"
              style={{ borderColor: table.color }}
            >
              <div className="text-xs font-mono font-bold mb-1" style={{ color: table.color }}>
                {table.name}
              </div>
              <div className="text-xs text-[#6e7681] mb-2">{table.purpose}</div>
              <div className="text-xs font-mono text-[#8b949e]">FK: {table.key}</div>
            </div>
          ))}
        </div>
      </section>

      {/* VK File References */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">VK Code Reference Map</h2>
        <div className="space-y-2">
          {vkFileRefs.map((ref) => (
            <div key={ref.feature} className="flex items-center gap-4 bg-[#252525] rounded-lg p-3">
              <div className="w-40 text-sm text-[#58a6ff]">{ref.feature}</div>
              <code className="flex-1 text-xs font-mono text-[#8b949e]">{ref.path}</code>
              <div className="text-xs text-[#6e7681]">{ref.funcs}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
