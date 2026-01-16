"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { featureComparison, prosAndCons } from "./data";

export default function FeaturesTab() {
  return (
    <div className="space-y-6">
      {/* Feature Matrix */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Feature Comparison Matrix</h2>
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-4 text-sm font-medium text-[#6e7681] pb-2 border-b border-[#333]">
            <div>Feature</div>
            <div className="text-center text-[#a78bfa]">Vibe Kanban</div>
            <div className="text-center text-[#58a6ff]">Claude Flow</div>
          </div>
          {featureComparison.map((item) => (
            <div key={item.feature} className="grid grid-cols-3 gap-4 text-sm py-2 border-b border-[#252525]">
              <div className="text-[#e6edf3]">{item.feature}</div>
              <div className="text-center">
                {item.vibeKanban ? (
                  <CheckCircle2 className="w-5 h-5 text-[#3fb950] mx-auto" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#f85149] mx-auto" />
                )}
              </div>
              <div className="text-center">
                {item.claudeFlow ? (
                  <CheckCircle2 className="w-5 h-5 text-[#3fb950] mx-auto" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#f85149] mx-auto" />
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pros and Cons */}
      <div className="grid grid-cols-2 gap-6">
        {/* Vibe Kanban Pros/Cons */}
        <section className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#a78bfa]">
          <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Vibe Kanban</h2>

          <div className="mb-4">
            <h3 className="text-sm font-medium text-[#3fb950] mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Pros
            </h3>
            <ul className="space-y-1">
              {prosAndCons.vibeKanban.pros.map((pro, i) => (
                <li key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                  <span className="text-[#3fb950]">+</span> {pro}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium text-[#f85149] mb-2 flex items-center gap-2">
              <XCircle className="w-4 h-4" /> Cons
            </h3>
            <ul className="space-y-1">
              {prosAndCons.vibeKanban.cons.map((con, i) => (
                <li key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                  <span className="text-[#f85149]">-</span> {con}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Claude Flow Pros/Cons */}
        <section className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#58a6ff]">
          <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Claude Flow</h2>

          <div className="mb-4">
            <h3 className="text-sm font-medium text-[#3fb950] mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Pros
            </h3>
            <ul className="space-y-1">
              {prosAndCons.claudeFlow.pros.map((pro, i) => (
                <li key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                  <span className="text-[#3fb950]">+</span> {pro}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium text-[#f85149] mb-2 flex items-center gap-2">
              <XCircle className="w-4 h-4" /> Cons
            </h3>
            <ul className="space-y-1">
              {prosAndCons.claudeFlow.cons.map((con, i) => (
                <li key={i} className="text-xs text-[#8b949e] flex items-start gap-2">
                  <span className="text-[#f85149]">-</span> {con}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
