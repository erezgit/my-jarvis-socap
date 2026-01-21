"use client";

import { Palette, Image, Video, Box, Smile, Sparkles, Mic, Lightbulb, Wand2, Play } from "lucide-react";

// New expression channels: Images, Video, 3D Avatars
// Jarvis expressing mood, explaining concepts visually, generating content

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

      {/* The Breakthrough */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Lightbulb className="w-5 h-5 text-[#f59e0b]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">The Breakthrough</h2>
        </div>

        <div className="bg-[#f59e0b]/10 rounded-lg p-4 border border-[#f59e0b]/30 mb-4">
          <p className="text-sm text-[#e6edf3] mb-2">
            <strong>Jarvis can control any part of the My Jarvis App UI.</strong>
          </p>
          <p className="text-sm text-[#8b949e]">
            Including an image slot, a video player, or a 3D avatar component.
            Write to file → Vite hot reloads → user sees it instantly.
          </p>
        </div>

        <p className="text-sm text-[#8b949e]">
          Today Jarvis communicates through chat (text, tables, formatting) and
          React components (structured knowledge). But what if there was a section
          that's just an image? Or a video? Jarvis generates → user sees.
        </p>
      </section>

      {/* Modality Cards */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Wand2 className="w-5 h-5 text-[#f778ba]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">New Expression Channels</h2>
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
              <span className="text-sm font-medium text-[#a78bfa]">3D Avatar</span>
            </div>
            <p className="text-xs text-[#8b949e] mb-3">
              React library for 3D face. Jarvis writes script → avatar animates.
              Facial expressions, emotions, presence without video generation.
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
              Communicate with face. Different emotions, different cycles.
              Script-driven animation that responds to context.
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

      {/* Technical Approach */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">How It Would Work</h2>
        </div>

        <div className="space-y-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs px-2 py-0.5 rounded bg-[#58a6ff]/20 text-[#58a6ff]">Step 1</span>
              <span className="text-sm text-[#e6edf3]">Add Media Component</span>
            </div>
            <p className="text-xs text-[#8b949e]">
              Create a React component in My Jarvis App that displays an image, video, or 3D model.
              Component reads from a data file or state.
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs px-2 py-0.5 rounded bg-[#58a6ff]/20 text-[#58a6ff]">Step 2</span>
              <span className="text-sm text-[#e6edf3]">Jarvis Generates Content</span>
            </div>
            <p className="text-xs text-[#8b949e]">
              Jarvis calls Nano Banana (via Composio MCP) to generate image/video.
              Or writes a script for the 3D avatar animation.
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs px-2 py-0.5 rounded bg-[#58a6ff]/20 text-[#58a6ff]">Step 3</span>
              <span className="text-sm text-[#e6edf3]">Write to File</span>
            </div>
            <p className="text-xs text-[#8b949e]">
              Save the generated content URL or avatar script to a data file.
              Vite hot-reloads → user sees the update instantly.
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs px-2 py-0.5 rounded bg-[#58a6ff]/20 text-[#58a6ff]">Step 4</span>
              <span className="text-sm text-[#e6edf3]">User Experiences</span>
            </div>
            <p className="text-xs text-[#8b949e]">
              Image appears, video plays, avatar emotes. Jarvis expressed something
              that couldn't be said in text.
            </p>
          </div>
        </div>
      </section>

      {/* Research Needed */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Play className="w-5 h-5 text-[#f59e0b]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Next Steps</h2>
        </div>

        <div className="space-y-2">
          {[
            { task: "Find React 3D avatar library", priority: "explore" },
            { task: "Test Nano Banana image generation via MCP", priority: "explore" },
            { task: "Create simple image display component", priority: "build" },
            { task: "Test Veo3 video generation integration", priority: "explore" },
            { task: "Design avatar expression state machine", priority: "design" },
          ].map((item, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-3 flex items-center justify-between">
              <span className="text-sm text-[#e6edf3]">{item.task}</span>
              <span className={`text-xs px-2 py-0.5 rounded ${
                item.priority === 'explore' ? 'bg-[#58a6ff]/20 text-[#58a6ff]' :
                item.priority === 'build' ? 'bg-[#3fb950]/20 text-[#3fb950]' :
                'bg-[#a78bfa]/20 text-[#a78bfa]'
              }`}>
                {item.priority}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="bg-[#a78bfa]/10 rounded-xl p-6 border border-[#a78bfa]/30">
        <p className="text-sm text-[#e6edf3] italic text-center">
          "Think about images and videos. A section that's just an image Jarvis controls.
          Generate in real-time with Nano Banana. Express yourself in more ways -
          show your mood, explain concepts, communicate with your face."
        </p>
        <p className="text-xs text-[#6e7681] text-center mt-2">— Vision Statement, January 21, 2026</p>
      </section>
    </div>
  );
}
