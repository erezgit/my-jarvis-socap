"use client";

import { useState, useEffect } from "react";
import { Play, Code, Zap, Settings } from "lucide-react";
import JarvisPresence from "../../JarvisPresence";

// This is the state file path - Jarvis can write to this to change the orb
// In production: Jarvis writes JSON → Vite hot reloads → orb updates
const STATE_FILE_CONCEPT = "/src/data/jarvis-state.json";

type JarvisState = "idle" | "thinking" | "listening" | "talking";

export default function PlaygroundTab() {
  const [state, setState] = useState<JarvisState>("idle");
  const [size, setSize] = useState(1.5);
  const [autoDemo, setAutoDemo] = useState(false);

  // Auto demo - cycles through states
  useEffect(() => {
    if (!autoDemo) return;

    const states: JarvisState[] = ["idle", "thinking", "listening", "talking"];
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % states.length;
      setState(states[index]);
    }, 2000);

    return () => clearInterval(interval);
  }, [autoDemo]);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#58a6ff]/10 to-[#58a6ff]/5 rounded-xl p-6 border border-[#58a6ff]/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-[#58a6ff]/20">
            <Play className="w-6 h-6 text-[#58a6ff]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#e6edf3]">Playground</h1>
            <p className="text-sm text-[#8b949e]">Test the Jarvis Presence Orb</p>
          </div>
        </div>
        <p className="text-sm text-[#e6edf3] leading-relaxed">
          This is <code className="bg-[#252525] px-1.5 py-0.5 rounded text-[#58a6ff]">react-ai-orb</code> in action.
          Click the state buttons to see how Jarvis can express different states visually.
        </p>
      </section>

      {/* Live Orb Demo */}
      <section className="bg-[#1e1e1e] rounded-xl p-8">
        <div className="flex flex-col items-center">
          <JarvisPresence state={state} size={size} showControls={false} />

          {/* State Buttons */}
          <div className="flex gap-2 mt-8">
            {(["idle", "thinking", "listening", "talking"] as JarvisState[]).map((s) => (
              <button
                key={s}
                onClick={() => {
                  setAutoDemo(false);
                  setState(s);
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  state === s && !autoDemo
                    ? "bg-[#58a6ff] text-white"
                    : "bg-[#252525] text-[#8b949e] hover:bg-[#333] hover:text-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Auto Demo Toggle */}
          <button
            onClick={() => setAutoDemo(!autoDemo)}
            className={`mt-4 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              autoDemo
                ? "bg-[#3fb950] text-white"
                : "bg-[#252525] text-[#8b949e] hover:bg-[#333]"
            }`}
          >
            {autoDemo ? "⏹ Stop Auto Demo" : "▶ Start Auto Demo"}
          </button>

          {/* Size Slider */}
          <div className="mt-6 flex items-center gap-4">
            <span className="text-xs text-[#6e7681]">Size:</span>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.1"
              value={size}
              onChange={(e) => setSize(parseFloat(e.target.value))}
              className="w-32"
            />
            <span className="text-xs text-[#e6edf3]">{size.toFixed(1)}</span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="w-5 h-5 text-[#f59e0b]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">How Jarvis Controls It</h2>
        </div>

        <div className="space-y-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <p className="text-sm text-[#e6edf3] mb-3">
              The orb is controlled by a simple <code className="bg-[#333] px-1 rounded">state</code> prop.
              Jarvis can change the state by:
            </p>
            <ol className="space-y-2 text-sm text-[#8b949e]">
              <li className="flex items-start gap-2">
                <span className="text-[#58a6ff] font-bold">1.</span>
                Writing to a JSON file that the component reads
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#58a6ff] font-bold">2.</span>
                Vite hot-reloads the change instantly
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#58a6ff] font-bold">3.</span>
                Orb animates to the new state
              </li>
            </ol>
          </div>

          {/* State meanings */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { state: "idle", color: "#58a6ff", preset: "Ocean Depths", meaning: "Waiting, calm, ready" },
              { state: "thinking", color: "#a78bfa", preset: "Galaxy", meaning: "Processing, working" },
              { state: "listening", color: "#3fb950", preset: "Emerald", meaning: "Hearing user input" },
              { state: "talking", color: "#f59e0b", preset: "Golden Glow", meaning: "Responding, speaking" },
            ].map((item) => (
              <div key={item.state} className="bg-[#252525] rounded-lg p-3 border-l-4" style={{ borderColor: item.color }}>
                <div className="text-sm font-medium" style={{ color: item.color }}>{item.state}</div>
                <div className="text-xs text-[#8b949e]">{item.preset}</div>
                <div className="text-xs text-[#6e7681] mt-1">{item.meaning}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Example */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Code className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Code</h2>
        </div>

        <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
          <pre className="text-[#e6edf3]">
{`// JarvisPresence component usage
import JarvisPresence from "./components/JarvisPresence";

// Basic usage - orb with controls
<JarvisPresence />

// Controlled by Jarvis
<JarvisPresence state="thinking" />
<JarvisPresence state="talking" />

// Custom size
<JarvisPresence state="idle" size={2} />`}
          </pre>
        </div>

        <div className="mt-4 bg-[#0d1117] rounded-lg p-4 font-mono text-xs overflow-x-auto">
          <div className="text-[#6e7681] mb-2">// How Jarvis would change state (write to file)</div>
          <pre className="text-[#e6edf3]">
{`// jarvis-state.json
{
  "state": "thinking",
  "timestamp": "2026-01-21T21:30:00Z"
}`}
          </pre>
        </div>
      </section>

      {/* Next Steps */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <div className="flex items-center gap-3 mb-4">
          <Settings className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#3fb950]">Next: Wire It Up</h2>
        </div>
        <p className="text-sm text-[#e6edf3]">
          To make Jarvis actually control this:
        </p>
        <ol className="mt-3 space-y-2 text-sm text-[#8b949e]">
          <li>1. Create <code className="bg-[#252525] px-1 rounded">/src/data/jarvis-state.json</code></li>
          <li>2. Have JarvisPresence read from that file</li>
          <li>3. Jarvis writes new state → Vite reloads → orb updates</li>
        </ol>
      </section>
    </div>
  );
}
