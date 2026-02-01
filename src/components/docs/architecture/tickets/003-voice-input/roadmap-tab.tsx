"use client";

import { CheckCircle2, Circle } from "lucide-react";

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

export default function RoadmapTab() {
  return (
    <div className="space-y-6">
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
