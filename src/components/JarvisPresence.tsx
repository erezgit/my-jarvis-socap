"use client";

import { useState } from "react";
import { Orb, oceanDepthsPreset, galaxyPreset, emeraldPreset, goldenGlowPreset } from "react-ai-orb";

// Jarvis state types
type JarvisState = "idle" | "thinking" | "listening" | "talking";

// Map states to visual configurations
const stateConfigs: Record<JarvisState, { preset: typeof oceanDepthsPreset; speedMultiplier: number }> = {
  idle: { preset: oceanDepthsPreset, speedMultiplier: 0.5 },
  thinking: { preset: galaxyPreset, speedMultiplier: 2 },
  listening: { preset: emeraldPreset, speedMultiplier: 1 },
  talking: { preset: goldenGlowPreset, speedMultiplier: 1.5 },
};

interface JarvisPresenceProps {
  state?: JarvisState;
  size?: number;
  showControls?: boolean;
}

export default function JarvisPresence({
  state: externalState,
  size = 1.5,
  showControls = true
}: JarvisPresenceProps) {
  const [internalState, setInternalState] = useState<JarvisState>("idle");

  // Use external state if provided, otherwise use internal
  const currentState = externalState ?? internalState;
  const config = stateConfigs[currentState];

  return (
    <div className="flex flex-col items-center gap-6">
      {/* The Orb */}
      <div className="relative">
        <Orb
          {...config.preset}
          size={size}
          animationSpeedBase={config.speedMultiplier}
        />
        {/* State indicator */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#252525] text-xs text-[#8b949e]">
          {currentState}
        </div>
      </div>

      {/* Controls - only show if showControls is true and no external state */}
      {showControls && !externalState && (
        <div className="flex gap-2">
          {(["idle", "thinking", "listening", "talking"] as JarvisState[]).map((s) => (
            <button
              key={s}
              onClick={() => setInternalState(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                currentState === s
                  ? "bg-[#58a6ff] text-white"
                  : "bg-[#252525] text-[#8b949e] hover:bg-[#333] hover:text-white"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Info about current preset */}
      {showControls && (
        <div className="text-xs text-[#6e7681] text-center">
          <div>Preset: {currentState === "idle" ? "Ocean Depths" : currentState === "thinking" ? "Galaxy" : currentState === "listening" ? "Emerald" : "Golden Glow"}</div>
          <div>Speed: {config.speedMultiplier}x</div>
        </div>
      )}
    </div>
  );
}
