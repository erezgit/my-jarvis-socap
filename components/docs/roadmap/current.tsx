"use client";

export default function RoadmapCurrent() {
  return (
    <div className="space-y-8">
      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Current State Features</h2>
        <p className="text-gray-400 mb-4">Features shipped and working in production</p>

        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium text-[#3fb950] mb-2">Core Chat</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                Chat interface with Claude
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                Streaming responses
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                Chat history persistence
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium text-[#3fb950] mb-2">File Management</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                File tree navigation
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                Document preview
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                File upload
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium text-[#3fb950] mb-2">Voice</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                Text-to-speech (ElevenLabs)
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                Voice input
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium text-[#3fb950] mb-2">Authentication</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                Supabase auth integration
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
                User workspaces
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
