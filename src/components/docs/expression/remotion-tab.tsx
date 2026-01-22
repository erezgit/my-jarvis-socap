export default function RemotionTab() {
  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#60a5fa] mb-2">Remotion Research</h1>
        <p className="text-[#8b949e]">
          Programmatic video creation with React - a potential modality for Jarvis expression
        </p>
      </div>

      {/* Pickle Rick 3D Demo - Featured */}
      <section className="mb-8 bg-gradient-to-br from-[#1a2e1a] to-[#252525] rounded-lg border border-[#4ade80]/30 p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="px-2 py-0.5 bg-[#4ade80]/20 text-[#4ade80] text-xs font-medium rounded">NEW</span>
          <h2 className="text-xl font-semibold text-[#4ade80]">Pickle Rick 3D - For Abba Bllay</h2>
        </div>
        <p className="text-[#8b949e] mb-4 text-sm">
          A 27-second 3D animated explainer with voice narration. Pickle Rick explains agent orchestration
          in My Jarvis App - rendered with Three.js + Remotion + OpenAI TTS voice.
        </p>
        <div className="rounded-lg overflow-hidden border border-[#4ade80]/30 shadow-lg shadow-[#4ade80]/10">
          <video
            src="/videos/pickle-rick-3d.mp4"
            controls
            autoPlay
            muted
            className="w-full"
            style={{ maxHeight: '500px', objectFit: 'contain', backgroundColor: '#000' }}
          />
        </div>
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="bg-[#1a1a1a] rounded px-3 py-2 text-center">
            <div className="text-[#4ade80] font-semibold">3D Scene</div>
            <div className="text-[#6e7681]">Three.js + R3F</div>
          </div>
          <div className="bg-[#1a1a1a] rounded px-3 py-2 text-center">
            <div className="text-[#60a5fa] font-semibold">Voice</div>
            <div className="text-[#6e7681]">OpenAI TTS</div>
          </div>
          <div className="bg-[#1a1a1a] rounded px-3 py-2 text-center">
            <div className="text-[#ec4899] font-semibold">27 seconds</div>
            <div className="text-[#6e7681]">810 frames @ 30fps</div>
          </div>
          <div className="bg-[#1a1a1a] rounded px-3 py-2 text-center">
            <div className="text-[#f59e0b] font-semibold">5.8 MB</div>
            <div className="text-[#6e7681]">H.264 encoded</div>
          </div>
        </div>
      </section>

      {/* Original Pickle Rick Demo */}
      <section className="mb-8 bg-[#252525] rounded-lg border border-[#333] p-6">
        <h2 className="text-xl font-semibold text-[#ec4899] mb-4">Pickle Rick v1 (2D SVG)</h2>
        <p className="text-[#8b949e] mb-4 text-sm">
          The original 20-second 2D version - SVG character animation without voice.
        </p>
        <div className="rounded-lg overflow-hidden border border-[#333]">
          <video
            src="/videos/pickle-rick.mp4"
            controls
            muted
            className="w-full"
            style={{ maxHeight: '400px', objectFit: 'contain', backgroundColor: '#000' }}
          />
        </div>
        <p className="text-[#6e7681] text-xs mt-3 italic">
          Features: SVG character animation, speech bubbles, talking mouth sync, bouncing physics
        </p>
      </section>

      {/* Jarvis Intro Demo */}
      <section className="mb-8 bg-[#252525] rounded-lg border border-[#333] p-6">
        <h2 className="text-xl font-semibold text-[#ec4899] mb-4">Demo: Jarvis Intro Animation</h2>
        <p className="text-[#8b949e] mb-4 text-sm">
          This 5-second video was generated entirely with React code - no video editor needed.
        </p>
        <div className="rounded-lg overflow-hidden border border-[#333]">
          <video
            src="/videos/jarvis-demo.mp4"
            controls
            muted
            className="w-full"
            style={{ maxHeight: '400px', objectFit: 'contain', backgroundColor: '#000' }}
          />
        </div>
        <p className="text-[#6e7681] text-xs mt-3 italic">
          Features: Spring animations, interpolated opacity, rotating orb, particle effects, gradient background
        </p>
      </section>

      {/* What is Remotion */}
      <section className="mb-8 bg-[#252525] rounded-lg border border-[#333] p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">What is Remotion?</h2>
        <p className="text-[#e0e0e0] mb-4">
          Remotion is a framework for creating videos programmatically using React. Instead of using
          traditional video editing software, you write code - React components that render frame by
          frame into a video file.
        </p>
        <div className="bg-[#1a1a1a] rounded-lg p-4 border border-[#333]">
          <code className="text-[#3fb950] text-sm">
            npm create video@latest
          </code>
        </div>
      </section>

      {/* Key Concepts */}
      <section className="mb-8 bg-[#252525] rounded-lg border border-[#333] p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Key Concepts</h2>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="w-2 h-2 rounded-full bg-[#3fb950] mt-2 flex-shrink-0" />
            <div>
              <h3 className="text-[#e0e0e0] font-medium">Composition</h3>
              <p className="text-[#8b949e] text-sm">
                A video definition with width, height, duration, and FPS. Like a video project.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-2 h-2 rounded-full bg-[#f59e0b] mt-2 flex-shrink-0" />
            <div>
              <h3 className="text-[#e0e0e0] font-medium">useCurrentFrame()</h3>
              <p className="text-[#8b949e] text-sm">
                Hook that returns the current frame number. Use it to animate based on time.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-2 h-2 rounded-full bg-[#a78bfa] mt-2 flex-shrink-0" />
            <div>
              <h3 className="text-[#e0e0e0] font-medium">interpolate()</h3>
              <p className="text-[#8b949e] text-sm">
                Maps frame numbers to values. Example: fade in from frame 0-30.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-2 h-2 rounded-full bg-[#58a6ff] mt-2 flex-shrink-0" />
            <div>
              <h3 className="text-[#e0e0e0] font-medium">spring()</h3>
              <p className="text-[#8b949e] text-sm">
                Physics-based spring animations for natural motion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skill Installed */}
      <section className="mb-8 bg-[#1a3b5c]/30 rounded-lg border border-[#58a6ff]/30 p-6">
        <h2 className="text-xl font-semibold text-[#58a6ff] mb-4">Skill Installed</h2>
        <p className="text-[#e0e0e0] mb-4">
          The <code className="bg-[#1e1e1e] px-2 py-0.5 rounded text-[#3fb950]">remotion-best-practices</code> skill
          is now available. It includes 29 rule files covering:
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
          {[
            "Animations", "3D / Three.js", "Audio", "Captions", "Charts",
            "Compositions", "Fonts", "GIFs", "Images", "Lottie",
            "Text animations", "Timing", "Transitions", "Videos", "Tailwind"
          ].map((topic) => (
            <div key={topic} className="flex items-center gap-2 text-[#8b949e]">
              <span className="text-[#3fb950]">&#10003;</span>
              {topic}
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases for Jarvis */}
      <section className="mb-8 bg-[#252525] rounded-lg border border-[#333] p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Potential Use Cases for Jarvis</h2>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="text-[#f59e0b]">1.</span>
            <div>
              <h3 className="text-[#e0e0e0] font-medium">Animated Explanations</h3>
              <p className="text-[#8b949e] text-sm">
                Generate videos explaining code, architecture, or concepts with animated diagrams.
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="text-[#f59e0b]">2.</span>
            <div>
              <h3 className="text-[#e0e0e0] font-medium">Status Reports</h3>
              <p className="text-[#8b949e] text-sm">
                Create video summaries of agent work, project progress, or daily updates.
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="text-[#f59e0b]">3.</span>
            <div>
              <h3 className="text-[#e0e0e0] font-medium">Branded Content</h3>
              <p className="text-[#8b949e] text-sm">
                Programmatically generate marketing videos, demos, or tutorials with consistent branding.
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="text-[#f59e0b]">4.</span>
            <div>
              <h3 className="text-[#e0e0e0] font-medium">Orb Animations</h3>
              <p className="text-[#8b949e] text-sm">
                Create high-quality animated versions of the Jarvis orb for different contexts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="bg-[#252525] rounded-lg border border-[#333] p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Quick Start</h2>
        <div className="space-y-4">
          <div className="bg-[#1a1a1a] rounded-lg p-4 border border-[#333]">
            <p className="text-[#8b949e] text-sm mb-2"># Create a new Remotion project</p>
            <code className="text-[#e0e0e0] text-sm">npm create video@latest</code>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 border border-[#333]">
            <p className="text-[#8b949e] text-sm mb-2"># Start the studio (preview in browser)</p>
            <code className="text-[#e0e0e0] text-sm">npm run start</code>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 border border-[#333]">
            <p className="text-[#8b949e] text-sm mb-2"># Render to MP4</p>
            <code className="text-[#e0e0e0] text-sm">npm run build</code>
          </div>
        </div>
        <p className="text-[#8b949e] text-sm mt-4 italic">
          Ask Claude Code about Remotion and the skill will automatically provide best practices.
        </p>
      </section>
    </div>
  );
}
