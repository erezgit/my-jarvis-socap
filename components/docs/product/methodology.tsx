"use client";

export default function ProductMethodology() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[#60a5fa] mb-2">Jarvis Methodology Framework</h1>
        <p className="text-gray-400">Structured approach for knowledge work with AI</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Overview</h2>
        <p className="text-gray-300">
          The Jarvis Methodology is a structured approach to human-AI collaboration that adapts to each user&apos;s domain and working style.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Core Phases</h2>
        <div className="flex items-center gap-4 text-gray-300 mb-6">
          <span className="bg-[#1a1a1a] px-4 py-2 rounded">Discovery</span>
          <span className="text-[#60a5fa]">→</span>
          <span className="bg-[#1a1a1a] px-4 py-2 rounded">Planning</span>
          <span className="text-[#60a5fa]">→</span>
          <span className="bg-[#1a1a1a] px-4 py-2 rounded">Execution</span>
        </div>
        <div className="space-y-4">
          <div className="border-l-4 border-[#3fb950] pl-4">
            <h3 className="text-lg font-medium text-[#3fb950]">1. Discovery Phase</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1 mt-2">
              <li>Understand user&apos;s goals and context</li>
              <li>Gather requirements through conversation</li>
              <li>Identify constraints and preferences</li>
            </ul>
          </div>
          <div className="border-l-4 border-[#58a6ff] pl-4">
            <h3 className="text-lg font-medium text-[#58a6ff]">2. Planning Phase</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1 mt-2">
              <li>Structure the approach</li>
              <li>Break down complex tasks</li>
              <li>Set milestones and checkpoints</li>
            </ul>
          </div>
          <div className="border-l-4 border-[#a78bfa] pl-4">
            <h3 className="text-lg font-medium text-[#a78bfa]">3. Execution Phase</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1 mt-2">
              <li>Create deliverables</li>
              <li>Iterate based on feedback</li>
              <li>Document and organize outputs</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Domain Adaptation</h2>
        <p className="text-gray-300 mb-4">
          The methodology adapts to different professional domains:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#3fb950] font-medium mb-2">Research & Analysis</h3>
            <p className="text-gray-400 text-sm">Deep research, synthesis, structured documentation</p>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#f778ba] font-medium mb-2">Content Creation</h3>
            <p className="text-gray-400 text-sm">Voice consistency, multi-format output, brand alignment</p>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#f0883e] font-medium mb-2">Technical Documentation</h3>
            <p className="text-gray-400 text-sm">Domain expertise, precision, comprehensive coverage</p>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#58a6ff] font-medium mb-2">Business Operations</h3>
            <p className="text-gray-400 text-sm">Templates, processes, organizational structure</p>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Key Principles</h2>
        <ol className="list-decimal list-inside text-gray-300 space-y-2">
          <li><strong>Persistent Context:</strong> Knowledge builds across sessions</li>
          <li><strong>Structured Output:</strong> Organization is automatic</li>
          <li><strong>Adaptive Process:</strong> Methodology fits the user</li>
          <li><strong>Clear Progress:</strong> Visibility at every step</li>
        </ol>
      </section>
    </div>
  );
}
