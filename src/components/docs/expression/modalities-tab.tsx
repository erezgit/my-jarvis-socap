"use client";

import { Palette, Image, Video, Box, Smile, Sparkles, Mic, Lightbulb, Wand2, Play, ExternalLink, Star, Zap, Circle } from "lucide-react";

// New expression channels: Images, Video, 3D Avatars
// Jarvis expressing mood, explaining concepts visually, generating content
// RESEARCH COMPLETED: Jan 21, 2026

// Top library recommendations from research
const topLibraries = [
  {
    name: "react-ai-orb",
    category: "Abstract Orb",
    description: "Beautiful animated orb for AI interfaces. Customizable presets, simple API. Like Siri or ChatGPT's visual.",
    install: "npm i react-ai-orb",
    states: ["idle", "thinking", "listening", "talking"],
    pros: ["Dead simple", "No 3D knowledge needed", "Multiple color presets", "Lightweight"],
    cons: ["Abstract only - not a character"],
    url: "https://github.com/Steve0929/react-ai-orb",
    recommendation: "best-simple",
    color: "#58a6ff",
  },
  {
    name: "ElevenLabs Orb",
    category: "Agent State Orb",
    description: "WebGL 3D orb with agent states: thinking, listening, talking. Built with Three.js and React Three Fiber.",
    install: "npx shadcn@latest add https://ui.elevenlabs.io/r/orb.json",
    states: ["null", "thinking", "listening", "talking"],
    pros: ["Built-in agent states", "Audio reactive", "Production ready", "From ElevenLabs"],
    cons: ["Requires shadcn setup"],
    url: "https://ui.elevenlabs.io/docs/components/orb",
    recommendation: "best-states",
    color: "#a78bfa",
  },
  {
    name: "Rive",
    category: "2D Character Animation",
    description: "State machine for interactive characters. Duolingo uses it. Design in Rive editor, control from React.",
    install: "npm i @rive-app/react-canvas",
    states: ["Custom state machine - any states you design"],
    pros: ["Full character control", "State machines", "Used by Duolingo/Figma", "120fps"],
    cons: ["Need to design in Rive editor first"],
    url: "https://rive.app/",
    recommendation: "best-character",
    color: "#f59e0b",
  },
  {
    name: "Spline + react-spline",
    category: "3D Scene/Character",
    description: "Design 3D in browser, export to React. Full 3D scenes with interactions, no code needed for design.",
    install: "npm i @splinetool/react-spline",
    states: ["Control via findObjectByName, update properties"],
    pros: ["Visual 3D editor", "No Blender needed", "Full scenes", "Interactive"],
    cons: ["Heavier than orbs", "Design in separate tool"],
    url: "https://spline.design/",
    recommendation: "best-3d-design",
    color: "#3fb950",
  },
  {
    name: "React Three Fiber Blob",
    category: "Procedural Animation",
    description: "Custom animated blob using shaders and Perlin noise. Fully programmable, mood via uniforms.",
    install: "npm i @react-three/fiber three",
    states: ["Control intensity, speed, color via uniforms"],
    pros: ["Fully custom", "Can express any mood", "Lightweight when simple"],
    cons: ["Requires shader knowledge", "More code to write"],
    url: "https://blog.chetanverma.com/how-to-create-an-awesome-blob-with-react-three-fiber",
    recommendation: "best-custom",
    color: "#f778ba",
  },
  {
    name: "TalkingHead / Avatoon",
    category: "3D Avatar with Lip Sync",
    description: "Full 3D avatar with facial expressions, lip sync, head tracking. Ready Player Me compatible.",
    install: "npm i avatoon",
    states: ["smile", "sad", "angry", "surprised", "funnyFace", "default"],
    pros: ["Full facial expressions", "Lip sync support", "Head tracking"],
    cons: ["Heavier", "Needs 3D model", "More complex setup"],
    url: "https://github.com/khaledalam/avatoon",
    recommendation: "best-realistic",
    color: "#f85149",
  },
];

// Recommendation badges
const recommendationLabels: Record<string, string> = {
  "best-simple": "🏆 Simplest",
  "best-states": "⚡ Best Agent States",
  "best-character": "🎭 Best Character",
  "best-3d-design": "🎨 Best 3D Design",
  "best-custom": "🔧 Most Customizable",
  "best-realistic": "👤 Most Realistic",
};

export default function ModalitiesTab() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#a78bfa]/10 to-[#a78bfa]/5 rounded-xl p-6 border border-[#a78bfa]/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-[#a78bfa]/20">
            <Palette className="w-6 h-6 text-[#a78bfa]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#e6edf3]">Modalities</h1>
            <p className="text-sm text-[#8b949e]">Images, Video, 3D Avatars</p>
          </div>
        </div>
        <p className="text-sm text-[#e6edf3] leading-relaxed">
          Beyond text and React components - new ways for Jarvis to express.
          Images generated in real-time. Videos that show mood or explain concepts.
          3D avatars with facial expressions. Presence through visual media.
        </p>
      </section>

      {/* TOP RECOMMENDATION */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <div className="flex items-center gap-3 mb-4">
          <Star className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#3fb950]">Top Recommendation: Start with react-ai-orb</h2>
        </div>
        <p className="text-sm text-[#e6edf3] mb-4">
          For immediate implementation, <code className="bg-[#252525] px-1.5 py-0.5 rounded text-[#58a6ff]">react-ai-orb</code> is
          the fastest path. It's an animated orb like ChatGPT or Siri - abstract but expressive.
          One npm install, one component, multiple presets. Control it by changing props.
        </p>
        <div className="bg-[#252525] rounded-lg p-4 font-mono text-xs text-[#8b949e]">
          <div className="text-[#6e7681]">// Install</div>
          <div className="text-[#e6edf3]">npm i react-ai-orb</div>
          <div className="text-[#6e7681] mt-3">// Use</div>
          <div className="text-[#e6edf3]">{"import { Orb, oceanDepthsPreset } from 'react-ai-orb';"}</div>
          <div className="text-[#e6edf3]">{"<Orb {...oceanDepthsPreset} />"}</div>
        </div>
      </section>

      {/* Library Comparison */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="w-5 h-5 text-[#f59e0b]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">React Libraries for Visual Presence</h2>
        </div>
        <p className="text-xs text-[#6e7681] mb-4">Research completed Jan 21, 2026 • 20 web searches</p>

        <div className="space-y-4">
          {topLibraries.map((lib) => (
            <div key={lib.name} className="bg-[#252525] rounded-lg p-4 border" style={{ borderColor: `${lib.color}30` }}>
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium" style={{ color: lib.color }}>{lib.name}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-[#333] text-[#8b949e]">{lib.category}</span>
                  </div>
                  <p className="text-xs text-[#8b949e]">{lib.description}</p>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-[#333] text-[#e6edf3] whitespace-nowrap">
                  {recommendationLabels[lib.recommendation]}
                </span>
              </div>

              {/* Install command */}
              <div className="bg-[#1a1a1a] rounded p-2 mb-3 font-mono text-xs text-[#58a6ff]">
                {lib.install}
              </div>

              {/* States */}
              <div className="mb-3">
                <span className="text-xs text-[#6e7681]">States: </span>
                <span className="text-xs text-[#e6edf3]">
                  {Array.isArray(lib.states) && lib.states.length <= 5
                    ? lib.states.join(", ")
                    : lib.states}
                </span>
              </div>

              {/* Pros/Cons */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[#3fb950] block mb-1">Pros</span>
                  {lib.pros.map((pro, i) => (
                    <div key={i} className="flex items-center gap-1 text-[#8b949e]">
                      <span className="text-[#3fb950]">+</span> {pro}
                    </div>
                  ))}
                </div>
                <div>
                  <span className="text-[#f85149] block mb-1">Cons</span>
                  {lib.cons.map((con, i) => (
                    <div key={i} className="flex items-center gap-1 text-[#8b949e]">
                      <span className="text-[#f85149]">-</span> {con}
                    </div>
                  ))}
                </div>
              </div>

              {/* Link */}
              <a
                href={lib.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs mt-3 hover:underline"
                style={{ color: lib.color }}
              >
                View docs <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Decision Matrix */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Circle className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Which One to Choose?</h2>
        </div>

        <div className="space-y-3">
          {[
            { need: "Just want something NOW", answer: "react-ai-orb", reason: "5 min setup, looks good immediately" },
            { need: "Need thinking/listening/talking states", answer: "ElevenLabs Orb", reason: "Built-in AgentState type" },
            { need: "Want a real character/mascot", answer: "Rive", reason: "State machines for characters, Duolingo style" },
            { need: "Want full 3D without code", answer: "Spline", reason: "Visual editor, export to React" },
            { need: "Want total control with shaders", answer: "R3F Blob", reason: "Custom uniforms control everything" },
            { need: "Need facial expressions + lip sync", answer: "Avatoon/TalkingHead", reason: "Full humanoid avatar support" },
          ].map((item, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-3 flex items-center gap-4">
              <div className="flex-1">
                <span className="text-sm text-[#e6edf3]">{item.need}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium text-[#58a6ff]">{item.answer}</span>
                <span className="text-xs text-[#6e7681] block">{item.reason}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modality Cards - Original */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Wand2 className="w-5 h-5 text-[#f778ba]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">All Expression Channels</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Images */}
          <div className="bg-[#252525] rounded-lg p-4 border border-[#58a6ff]/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-lg bg-[#58a6ff]/20">
                <Image className="w-4 h-4 text-[#58a6ff]" />
              </div>
              <span className="text-sm font-medium text-[#58a6ff]">Images</span>
            </div>
            <p className="text-xs text-[#8b949e] mb-3">
              Generate images with Nano Banana. Display in a dedicated section.
              Diagrams, mood imagery, concept visualizations.
            </p>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#3fb950]">•</span>
                <span className="text-[#e6edf3]">Architecture diagrams</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#3fb950]">•</span>
                <span className="text-[#e6edf3]">Mood/status imagery</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#3fb950]">•</span>
                <span className="text-[#e6edf3]">Concept illustrations</span>
              </div>
            </div>
          </div>

          {/* Video */}
          <div className="bg-[#252525] rounded-lg p-4 border border-[#f59e0b]/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-lg bg-[#f59e0b]/20">
                <Video className="w-4 h-4 text-[#f59e0b]" />
              </div>
              <span className="text-sm font-medium text-[#f59e0b]">Video</span>
            </div>
            <p className="text-xs text-[#8b949e] mb-3">
              Short clips generated with Nano Banana / Veo3. Explain concepts,
              show progress, express where we are in a project.
            </p>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#3fb950]">•</span>
                <span className="text-[#e6edf3]">Concept explanations</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#3fb950]">•</span>
                <span className="text-[#e6edf3]">Progress summaries</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#3fb950]">•</span>
                <span className="text-[#e6edf3]">Mood/status expression</span>
              </div>
            </div>
          </div>

          {/* 3D Avatar */}
          <div className="bg-[#252525] rounded-lg p-4 border border-[#a78bfa]/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-lg bg-[#a78bfa]/20">
                <Box className="w-4 h-4 text-[#a78bfa]" />
              </div>
              <span className="text-sm font-medium text-[#a78bfa]">3D Avatar / Orb</span>
            </div>
            <p className="text-xs text-[#8b949e] mb-3">
              Abstract orb or full character. Control with state: idle, thinking,
              listening, talking. Libraries found: react-ai-orb, ElevenLabs Orb, Rive.
            </p>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#3fb950]">•</span>
                <span className="text-[#e6edf3]">Emotional expression</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#3fb950]">•</span>
                <span className="text-[#e6edf3]">Thinking/processing states</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#3fb950]">•</span>
                <span className="text-[#e6edf3]">Real-time reactions</span>
              </div>
            </div>
          </div>

          {/* Face Expressions */}
          <div className="bg-[#252525] rounded-lg p-4 border border-[#3fb950]/30">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-lg bg-[#3fb950]/20">
                <Smile className="w-4 h-4 text-[#3fb950]" />
              </div>
              <span className="text-sm font-medium text-[#3fb950]">Facial Expression</span>
            </div>
            <p className="text-xs text-[#8b949e] mb-3">
              For realistic avatars: Avatoon, TalkingHead. Support visemes,
              lip sync, head tracking. States: smile, sad, angry, surprised.
            </p>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#3fb950]">•</span>
                <span className="text-[#e6edf3]">Thinking, focused, excited</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#3fb950]">•</span>
                <span className="text-[#e6edf3]">Listening, understanding</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#3fb950]">•</span>
                <span className="text-[#e6edf3]">Celebrating success</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Voice (Already Have) */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Mic className="w-5 h-5 text-[#f0883e]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Voice (Already Have)</h2>
        </div>

        <div className="bg-[#3fb950]/10 rounded-lg p-4 border border-[#3fb950]/30">
          <p className="text-sm text-[#e6edf3] mb-2">
            Voice is Jarvis's primary communication mode.
          </p>
          <p className="text-sm text-[#8b949e]">
            Every response uses voice. This is the first modality beyond text.
            The foundation for richer expression.
          </p>
        </div>
      </section>

      {/* Implementation Plan */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Play className="w-5 h-5 text-[#f59e0b]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Implementation Plan</h2>
        </div>

        <div className="space-y-2">
          {[
            { task: "Install react-ai-orb in my-jarvis-app", priority: "now", status: "ready" },
            { task: "Create JarvisPresence component with orb", priority: "now", status: "ready" },
            { task: "Add state control: idle, thinking, talking", priority: "now", status: "ready" },
            { task: "Expose state file Jarvis can write to", priority: "next", status: "design" },
            { task: "Test state changes via Vite hot reload", priority: "next", status: "design" },
            { task: "Explore Rive for character upgrade later", priority: "future", status: "explore" },
          ].map((item, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-3 flex items-center justify-between">
              <span className="text-sm text-[#e6edf3]">{item.task}</span>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-0.5 rounded ${
                  item.priority === 'now' ? 'bg-[#3fb950]/20 text-[#3fb950]' :
                  item.priority === 'next' ? 'bg-[#f59e0b]/20 text-[#f59e0b]' :
                  'bg-[#6e7681]/20 text-[#6e7681]'
                }`}>
                  {item.priority}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="bg-[#a78bfa]/10 rounded-xl p-6 border border-[#a78bfa]/30">
        <p className="text-sm text-[#e6edf3] italic text-center">
          "What does Jarvis have? The cutest thing I imagined is a little character -
          a 3D object you can control by just changing values, which changes its animation pattern.
          A library that shows a 3D object. You can change its values to change the animation."
        </p>
        <p className="text-xs text-[#6e7681] text-center mt-2">— Vision Statement, January 21, 2026</p>
      </section>
    </div>
  );
}
