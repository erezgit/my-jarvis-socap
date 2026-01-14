"use client";

export default function Ticket199() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#60a5fa]">Ticket #199: Direct Mode Fix</h1>
          <span className="px-3 py-1 rounded-xl bg-[#3fb950]/20 text-[#3fb950] text-sm">Complete</span>
        </div>
        <p className="text-gray-400 mt-2">Fix for direct mode execution in Vibe Kanban</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Summary</h2>
        <p className="text-gray-300">
          Fixed an issue where direct mode wasn&apos;t properly executing tasks on the main branch.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Problem</h2>
        <p className="text-gray-300">
          Tasks started in direct mode were creating worktrees instead of working directly on main.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Solution</h2>
        <p className="text-gray-300">
          Updated the workspace creation logic to skip worktree creation when direct mode is enabled.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Status</h2>
        <p className="text-[#3fb950]">
          ✓ Complete - Direct mode now works as expected
        </p>
      </section>
    </div>
  );
}
