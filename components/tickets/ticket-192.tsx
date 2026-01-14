"use client";

export default function Ticket192() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#60a5fa]">Ticket #192: Claude Code Skills</h1>
          <span className="px-3 py-1 rounded-xl bg-blue-500/20 text-blue-400 text-sm">In Progress</span>
        </div>
        <p className="text-gray-400 mt-2">Implementing Claude Code skill system</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Summary</h2>
        <p className="text-gray-300">
          Develop a skill system for Claude Code that allows modular, reusable capabilities.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Skills Being Developed</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>File operations skill</li>
          <li>Code analysis skill</li>
          <li>Documentation skill</li>
          <li>Testing skill</li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Progress</h2>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
            <span className="text-gray-300">Skill architecture designed</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 bg-[#3fb950] rounded flex items-center justify-center text-white text-xs">✓</span>
            <span className="text-gray-300">Base skill class implemented</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 border border-gray-500 rounded"></span>
            <span className="text-gray-300">Individual skills implementation</span>
          </div>
        </div>
      </section>
    </div>
  );
}
