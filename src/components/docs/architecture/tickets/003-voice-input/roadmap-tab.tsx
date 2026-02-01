"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, Circle, Mic } from "lucide-react";

interface Task {
  name: string;
  done: boolean;
}

interface Phase {
  name: string;
  status: "complete" | "current" | "upcoming";
  tasks: Task[];
}

const phases: Phase[] = [
  {
    name: "Phase 1: Research",
    status: "complete",
    tasks: [
      { name: "Research OpenAI Whisper API pricing, latency, accuracy", done: true },
      { name: "Compare alternatives: Deepgram, Google, Azure, AssemblyAI", done: true },
      { name: "Evaluate browser-native Web Speech API", done: true },
      { name: "Research self-hosted options (faster-whisper)", done: true },
      { name: "Document architecture patterns (WebSocket streaming, MediaRecorder)", done: true },
      { name: "Create implementation roadmap", done: true },
    ],
  },
  {
    name: "Phase 2: MVP Implementation",
    status: "upcoming",
    tasks: [
      { name: "Add microphone button to chat input", done: false },
      { name: "Implement MediaRecorder API for audio capture", done: false },
      { name: "Handle microphone permissions gracefully", done: false },
      { name: "Integrate OpenAI Whisper API endpoint", done: false },
      { name: "Insert transcribed text into chat input", done: false },
      { name: "Add visual recording indicator", done: false },
    ],
  },
  {
    name: "Phase 3: UX Polish",
    status: "upcoming",
    tasks: [
      { name: "Add waveform visualization during recording", done: false },
      { name: "Implement loading state while transcribing", done: false },
      { name: "Add noise cancellation / echo suppression", done: false },
      { name: "Error handling and retry logic", done: false },
      { name: "Mobile testing (iOS/Android)", done: false },
    ],
  },
  {
    name: "Phase 4: Real-Time (If Needed)",
    status: "upcoming",
    tasks: [
      { name: "Evaluate user feedback on latency", done: false },
      { name: "Benchmark Deepgram vs OpenAI Realtime API", done: false },
      { name: "Implement WebSocket streaming (if users want real-time)", done: false },
      { name: "A/B test real-time vs batch", done: false },
    ],
  },
];

// Waveform component - fits inside the circle button
function Waveform({ isActive }: { isActive: boolean }) {
  const [bars, setBars] = useState<number[]>([0.5, 0.6, 0.7, 0.6, 0.5]);

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setBars(prev => prev.map((_, i) => {
        // Subtle variation - center bars slightly taller
        const base = i === 2 ? 0.55 : i === 1 || i === 3 ? 0.45 : 0.35;
        return base + Math.random() * 0.3;
      }));
    }, 150);
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="flex items-center justify-center gap-[1.5px] h-3.5">
      {bars.map((height, i) => (
        <div
          key={i}
          className="w-[2px] bg-[#e6edf3] rounded-full transition-all duration-150"
          style={{ height: isActive ? `${height * 100}%` : '30%' }}
        />
      ))}
    </div>
  );
}

// Interactive UX Simulation Component - Single button, waveform replaces mic
function VoiceButtonSimulation() {
  const [state, setState] = useState<"idle" | "recording" | "processing" | "done">("idle");
  const [transcribedText, setTranscribedText] = useState("");

  const handleClick = () => {
    if (state === "idle") {
      setState("recording");
      setTranscribedText("");
    } else if (state === "recording") {
      setState("processing");
      setTimeout(() => {
        setTranscribedText("Hey Jarvis, can you help me debug this component?");
        setState("done");
        setTimeout(() => setState("idle"), 3000);
      }, 1200);
    }
  };

  return (
    <section className="bg-[#1e1e1e] rounded-xl p-6">
      <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Interactive UX Simulation</h2>
      <p className="text-sm text-[#6e7681] mb-6">Click the microphone to try the voice input flow:</p>

      {/* Chat Input Simulation */}
      <div className="bg-[#0d1117] rounded-xl p-4 max-w-2xl mx-auto">
        {/* Simulated Chat Input */}
        <div className="flex items-center gap-3 bg-[#161616] rounded-lg p-3 border border-[#333]">
          {/* Text Input Area */}
          <div className="flex-1 min-h-[40px] flex items-center">
            {state === "done" ? (
              <span className="text-[#e6edf3] text-sm">{transcribedText}</span>
            ) : state === "processing" ? (
              <span className="text-[#6e7681] text-sm">Transcribing...</span>
            ) : (
              <span className="text-[#6e7681] text-sm">Message Jarvis...</span>
            )}
          </div>

          {/* Single Circle Button - mic or waveform */}
          <button
            onClick={handleClick}
            disabled={state === "processing" || state === "done"}
            className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-all ${
              state === "recording"
                ? "bg-[#252525] text-[#e6edf3]"
                : "bg-[#252525] hover:bg-[#333] text-[#6e7681] hover:text-[#e6edf3]"
            }`}
          >
            {/* Processing spinner - blue/purple gradient */}
            {state === "processing" && (
              <div
                className="absolute inset-0 rounded-full animate-spin"
                style={{
                  background: 'conic-gradient(from 0deg, transparent 0%, #58a6ff 25%, #a78bfa 50%, transparent 50%)',
                  mask: 'radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1.5px))',
                  WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1.5px))',
                }}
              />
            )}

            {/* Icon: waveform when recording, mic otherwise */}
            {state === "recording" ? (
              <Waveform isActive={true} />
            ) : (
              <Mic className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* State indicator - minimal */}
        <div className="flex justify-center mt-4">
          <div className="flex items-center gap-2 text-xs text-[#6e7681]">
            <div className={`w-1.5 h-1.5 rounded-full transition-colors ${
              state === "idle" ? "bg-[#6e7681]" :
              state === "recording" ? "bg-[#e6edf3]" :
              state === "processing" ? "bg-[#58a6ff]" :
              "bg-[#3fb950]"
            }`} />
            <span>
              {state === "idle" ? "Ready" :
               state === "recording" ? "Listening... (click to stop)" :
               state === "processing" ? "Processing" :
               "Done"}
            </span>
          </div>
        </div>
      </div>

      {/* Simplified Flow Diagram */}
      <div className="mt-6 bg-[#0d1117] rounded-lg p-4">
        <div className="flex items-center justify-center gap-6 text-xs">
          <div className={`text-center transition-opacity ${state === "idle" ? "opacity-100" : "opacity-40"}`}>
            <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-[#252525] flex items-center justify-center text-[#6e7681]">
              <Mic className="w-4 h-4" />
            </div>
            <div className="text-[#8b949e]">Click</div>
          </div>
          <div className="text-[#333]">→</div>
          <div className={`text-center transition-opacity ${state === "recording" ? "opacity-100" : "opacity-40"}`}>
            <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-[#252525] flex items-center justify-center text-[#e6edf3]">
              <Waveform isActive={state === "recording"} />
            </div>
            <div className="text-[#8b949e]">Speak</div>
          </div>
          <div className="text-[#333]">→</div>
          <div className={`text-center transition-opacity ${state === "processing" ? "opacity-100" : "opacity-40"}`}>
            <div className="relative w-10 h-10 mx-auto mb-2 rounded-full bg-[#252525] flex items-center justify-center text-[#6e7681]">
              {state === "processing" && (
                <div
                  className="absolute inset-0 rounded-full animate-spin"
                  style={{
                    background: 'conic-gradient(from 0deg, transparent 0%, #58a6ff 25%, #a78bfa 50%, transparent 50%)',
                    mask: 'radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1.5px))',
                    WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1.5px))',
                  }}
                />
              )}
              <Mic className="w-4 h-4" />
            </div>
            <div className="text-[#8b949e]">Process</div>
          </div>
          <div className="text-[#333]">→</div>
          <div className={`text-center transition-opacity ${state === "done" ? "opacity-100" : "opacity-40"}`}>
            <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-[#252525] flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
            </div>
            <div className="text-[#8b949e]">Done</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function RoadmapTab() {
  return (
    <div className="space-y-6">
      {/* Interactive UX Simulation */}
      <VoiceButtonSimulation />

      {/* Recommendation Banner */}
      <section className="bg-[#3fb950]/10 border-2 border-[#3fb950] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Recommendation: OpenAI Whisper API</h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-[#252525] rounded-lg p-3">
            <div className="text-xl font-bold text-[#e6edf3]">$180/mo</div>
            <div className="text-xs text-[#6e7681]">100 users, 10 min/day</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <div className="text-xl font-bold text-[#e6edf3]">1-2 days</div>
            <div className="text-xs text-[#6e7681]">Implementation time</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-3">
            <div className="text-xl font-bold text-[#e6edf3]">7.88% WER</div>
            <div className="text-xs text-[#6e7681]">Accuracy (excellent)</div>
          </div>
        </div>
      </section>

      {/* Phases */}
      {phases.map((phase, phaseIndex) => (
        <section
          key={phaseIndex}
          className={`rounded-xl p-6 ${
            phase.status === "complete"
              ? "bg-[#3fb950]/10 border border-[#3fb950]/30"
              : phase.status === "current"
              ? "bg-[#f0883e]/10 border-2 border-[#f0883e]"
              : "bg-[#1e1e1e]"
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <h3
              className={`text-lg font-semibold ${
                phase.status === "complete"
                  ? "text-[#3fb950]"
                  : phase.status === "current"
                  ? "text-[#f0883e]"
                  : "text-[#e6edf3]"
              }`}
            >
              {phase.name}
            </h3>
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                phase.status === "complete"
                  ? "bg-[#3fb950]/20 text-[#3fb950]"
                  : phase.status === "current"
                  ? "bg-[#f0883e]/20 text-[#f0883e]"
                  : "bg-[#6e7681]/20 text-[#6e7681]"
              }`}
            >
              {phase.status === "complete" ? "Complete" : phase.status === "current" ? "In Progress" : "Upcoming"}
            </span>
          </div>

          <div className="space-y-2">
            {phase.tasks.map((task, taskIndex) => (
              <div key={taskIndex} className="flex items-center gap-3 bg-[#252525] rounded-lg p-3">
                {task.done ? (
                  <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
                ) : (
                  <Circle className="w-5 h-5 text-[#6e7681]" />
                )}
                <span className={`text-sm ${task.done ? "text-[#6e7681] line-through" : "text-[#e6edf3]"}`}>
                  {task.name}
                </span>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* Decision Point */}
      <section className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-[#58a6ff] mb-3">Upgrade Path</h3>
        <div className="space-y-2 text-sm text-[#8b949e]">
          <p>
            <strong className="text-[#e6edf3]">If users want real-time:</strong> Upgrade to Deepgram (&lt;300ms latency, $231/mo)
          </p>
          <p>
            <strong className="text-[#e6edf3]">If we exceed 100k min/month:</strong> Consider self-hosted faster-whisper
          </p>
          <p>
            <strong className="text-[#e6edf3]">For now:</strong> Start simple with Whisper API, iterate based on feedback
          </p>
        </div>
      </section>
    </div>
  );
}
