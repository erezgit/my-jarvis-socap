"use client";

import { Wrench, AlertTriangle } from "lucide-react";
import { modificationPoints, implementationRoadmap } from "./data";

export default function ModificationsTab() {
  return (
    <div className="space-y-6">
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-4">Potential Modification Points</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Key areas for adding notification hooks and cross-session messaging capabilities.
        </p>

        <div className="space-y-4">
          {modificationPoints.map((point) => (
            <div
              key={point.area}
              className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
              style={{ borderColor: point.color }}
            >
              <div className="flex items-center gap-3 mb-3">
                <Wrench className="w-5 h-5" style={{ color: point.color }} />
                <h3 className="text-sm font-bold" style={{ color: point.color }}>
                  {point.area}
                </h3>
              </div>
              <div className="mb-3">
                <code className="text-xs font-mono bg-[#252525] px-2 py-1 rounded text-[#8b949e]">
                  {point.file}
                </code>
              </div>
              <p className="text-sm text-[#6e7681] mb-3">{point.description}</p>
              <div className="bg-[#252525] rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle className="w-3 h-3 text-[#f0883e]" />
                  <span className="text-xs font-medium text-[#f0883e]">Suggestion:</span>
                </div>
                <p className="text-xs text-[#8b949e]">{point.suggestion}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Implementation Roadmap */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Roadmap</h2>
        <div className="space-y-3">
          {implementationRoadmap.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-[#252525] rounded-lg p-4"
              style={{ borderLeft: `4px solid ${item.color}` }}
            >
              <span
                className="text-xs font-medium px-2 py-1 rounded"
                style={{ backgroundColor: `${item.color}20`, color: item.color }}
              >
                {item.phase}
              </span>
              <span className="text-sm text-[#e6edf3] flex-1">{item.task}</span>
              <span
                className={`text-xs px-2 py-1 rounded ${
                  item.status === "pending"
                    ? "bg-[#f0883e]/20 text-[#f0883e]"
                    : "bg-[#6e7681]/20 text-[#6e7681]"
                }`}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
