"use client";

import { useState } from "react";
import {
  Target,
  HardDrive,
  DollarSign,
  Lock,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

const designPrinciples = [
  {
    id: "single-responsibility",
    title: "Single Responsibility",
    icon: Target,
    color: "#3fb950",
    description: "Each component has one clear purpose",
    details: [
      "Single responsibility for each module",
      "Clear, predictable behavior",
      "Minimal dependencies between components",
    ],
  },
  {
    id: "persistent-storage",
    title: "Persistent Storage as Truth",
    icon: HardDrive,
    color: "#58a6ff",
    description: "Volumes are the single source of data integrity",
    details: [
      "No data duplication to database",
      "Files live only on persistent volumes",
      "Simplified consistency model",
    ],
  },
  {
    id: "cost-conscious",
    title: "Cost-Conscious Design",
    icon: DollarSign,
    color: "#a78bfa",
    description: "Architecture optimized for economic sustainability",
    details: [
      "Auto-stop containers after inactivity",
      "92% cost reduction achieved",
      "Pay only for active compute time",
    ],
  },
  {
    id: "user-isolation",
    title: "User Isolation",
    icon: Lock,
    color: "#f0883e",
    description: "Each user operates in completely isolated environment",
    details: [
      "Dedicated container per user",
      "Isolated volumes and workspaces",
      "No cross-user data access",
    ],
  },
  {
    id: "stateless-services",
    title: "Stateless Services",
    icon: RefreshCw,
    color: "#f85149",
    description: "Components can be destroyed and recreated without data loss",
    details: [
      "Horizontal scaling capability",
      "Easy recovery and updates",
      "State persisted to volumes",
    ],
  },
];

export default function PhilosophyTab() {
  const [selectedPrinciple, setSelectedPrinciple] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-2">Design Principles</h2>
        <p className="text-sm text-[#6e7681] mb-6">
          Five core principles guide every architectural decision in My Jarvis.
        </p>

        <div className="grid grid-cols-5 gap-4 mb-6">
          {designPrinciples.map((principle, index) => {
            const Icon = principle.icon;
            const isSelected = selectedPrinciple === principle.id;
            return (
              <div
                key={principle.id}
                onClick={() => setSelectedPrinciple(isSelected ? null : principle.id)}
                className={`relative bg-[#1e1e1e] rounded-xl p-4 cursor-pointer transition-all border-2 ${
                  isSelected ? `border-[${principle.color}]` : "border-transparent hover:border-[#333]"
                }`}
                style={{ borderColor: isSelected ? principle.color : undefined }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-3 mx-auto"
                  style={{ backgroundColor: `${principle.color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: principle.color }} />
                </div>
                <div className="text-center">
                  <div
                    className="text-2xl font-bold mb-1"
                    style={{ color: principle.color }}
                  >
                    {index + 1}
                  </div>
                  <h3 className="text-xs font-medium text-[#e6edf3]">{principle.title}</h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* Expanded principle details */}
        {selectedPrinciple && (
          <div
            className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
            style={{
              borderColor: designPrinciples.find((p) => p.id === selectedPrinciple)?.color,
            }}
          >
            {(() => {
              const principle = designPrinciples.find((p) => p.id === selectedPrinciple);
              if (!principle) return null;
              const Icon = principle.icon;
              return (
                <>
                  <div className="flex items-center gap-3 mb-3">
                    <Icon className="w-5 h-5" style={{ color: principle.color }} />
                    <h3 className="text-base font-medium text-[#e6edf3]">
                      {principle.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#8b949e] mb-4">{principle.description}</p>
                  <div className="space-y-2">
                    {principle.details.map((detail, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-[#6e7681]">
                        <CheckCircle2
                          className="w-4 h-4"
                          style={{ color: principle.color }}
                        />
                        {detail}
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </div>
        )}
      </section>

      {/* Philosophy Summary */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Why These Principles Matter</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#3fb950]">
            <h3 className="text-sm font-medium text-[#3fb950] mb-2">For Developers</h3>
            <p className="text-xs text-[#8b949e]">
              Clear patterns reduce cognitive load. Developers can focus on features, not infrastructure.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#58a6ff]">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-2">For Operations</h3>
            <p className="text-xs text-[#8b949e]">
              Observable, modular systems are easier to monitor, debug, and maintain in production.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#a78bfa]">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">For Scale</h3>
            <p className="text-xs text-[#8b949e]">
              Stateless services and clear boundaries enable horizontal scaling when needed.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4 border-t-2 border-[#f0883e]">
            <h3 className="text-sm font-medium text-[#f0883e] mb-2">For Users</h3>
            <p className="text-xs text-[#8b949e]">
              Reliable, fast systems provide consistent experiences and build trust.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
