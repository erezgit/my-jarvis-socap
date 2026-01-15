"use client";

import { keyTechnologies, stackLayers } from "./data";

export default function TechnologyTab() {
  return (
    <div className="space-y-6">
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Technologies</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Technology stack powering the Vibe Kanban system.
        </p>

        <div className="space-y-3">
          {keyTechnologies.map((tech) => (
            <div
              key={tech.category}
              className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4 border-l-4"
              style={{ borderColor: tech.color }}
            >
              <div className="w-32">
                <span
                  className="text-sm font-medium px-3 py-1 rounded"
                  style={{ backgroundColor: `${tech.color}20`, color: tech.color }}
                >
                  {tech.category}
                </span>
              </div>
              <div className="flex-1">
                <span className="text-sm text-[#e6edf3] font-mono">{tech.tech}</span>
              </div>
              <div className="text-sm text-[#6e7681]">{tech.description}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack Visual */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Stack Layers</h2>
        <div className="space-y-3">
          {stackLayers.map((layer, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-[#252525] rounded-lg p-4"
              style={{ borderLeft: `4px solid ${layer.color}` }}
            >
              <div className="w-32 text-sm font-medium" style={{ color: layer.color }}>
                {layer.layer}
              </div>
              <div className="text-sm text-[#8b949e]">{layer.tech}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
