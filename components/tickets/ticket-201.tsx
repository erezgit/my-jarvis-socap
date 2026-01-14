"use client";

export default function Ticket201() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#60a5fa]">Ticket #201: Direct Mode Research</h1>
          <span className="px-3 py-1 rounded-xl bg-[#3fb950]/20 text-[#3fb950] text-sm">Complete</span>
        </div>
        <p className="text-gray-400 mt-2">Research into direct mode implementation</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Summary</h2>
        <p className="text-gray-300">
          Research completed on how direct mode should work in Vibe Kanban for single-branch workflows.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Findings</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>Direct mode skips worktree creation</li>
          <li>Works directly on main/master branch</li>
          <li>Useful for small, quick changes</li>
          <li>Not recommended for complex multi-file changes</li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Recommendations</h2>
        <p className="text-gray-300">
          Use direct mode for documentation updates, config changes, and small fixes.
          Use worktree mode for feature development and complex changes.
        </p>
      </section>
    </div>
  );
}
