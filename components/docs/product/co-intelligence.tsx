"use client";

export default function ProductCoIntelligence() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[#60a5fa] mb-2">Co-Intelligence Framework</h1>
        <p className="text-gray-400">Design philosophy and voice-first principles</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">1. Voice-First Philosophy</h2>
        <p className="text-gray-300 mb-4"><strong>Core Tenet:</strong> &quot;Talk to Jarvis, don&apos;t type to Jarvis&quot;</p>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li><strong>Natural Conversation:</strong> Like talking to someone on Zoom</li>
          <li><strong>Reduced Friction:</strong> Speaking is faster than typing for most people</li>
          <li><strong>Better Context:</strong> Voice conveys emotion and nuance</li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">2. No-Buttons Design Philosophy</h2>
        <p className="text-gray-300 mb-4"><strong>Current UI Elements</strong> (intentionally minimal):</p>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li>Chat interface</li>
          <li>History/New chat buttons</li>
          <li>File tree</li>
          <li>Send button</li>
          <li>Upload file button</li>
          <li><strong className="text-[#f87171]">NO EDITING</strong> of documents (intentional)</li>
        </ul>
        <p className="text-gray-400 mt-4 text-sm">
          <strong>Rationale:</strong> Forces conversation-driven workflow, prevents &quot;button clicking&quot; mentality, maintains focus on Co-Intelligence collaboration
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">3. Structured Methodology</h2>
        <div className="flex items-center gap-4 text-gray-300">
          <span className="bg-[#1a1a1a] px-4 py-2 rounded">Discovery</span>
          <span className="text-[#60a5fa]">→</span>
          <span className="bg-[#1a1a1a] px-4 py-2 rounded">Planning</span>
          <span className="text-[#60a5fa]">→</span>
          <span className="bg-[#1a1a1a] px-4 py-2 rounded">Execution</span>
        </div>
        <ul className="list-disc list-inside text-gray-300 mt-4 space-y-1">
          <li>Adapted to each user&apos;s domain</li>
          <li>Jarvis leads the process</li>
          <li>Clear phase transitions</li>
          <li>Progress visibility</li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">User Personas & Methodology Adaptation</h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#3fb950] font-medium mb-2">Max User (Erez)</h3>
            <p className="text-gray-400 text-sm">Methodology: Full engineering cycle</p>
            <p className="text-gray-300">CRM Needs: Complex project tracking, multiple stakeholders</p>
          </div>

          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#f778ba] font-medium mb-2">Therapists (Lilah, Daniel)</h3>
            <p className="text-gray-400 text-sm">Methodology: Discovery → requirements → content creation</p>
            <p className="text-gray-300">CRM Needs: Client session tracking, progress notes</p>
          </div>

          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#f0883e] font-medium mb-2">Engineers (Elad)</h3>
            <p className="text-gray-400 text-sm">Methodology: Similar to max user but domain-specific</p>
            <p className="text-gray-300">CRM Needs: Client specifications, project deliverables</p>
          </div>

          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#a78bfa] font-medium mb-2">Managers (Guy, Tamar)</h3>
            <p className="text-gray-400 text-sm">Methodology: Discovery → strategic planning → execution</p>
            <p className="text-gray-300">CRM Needs: Client relationships, pipeline management</p>
          </div>

          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#58a6ff] font-medium mb-2">Researchers (Iddo)</h3>
            <p className="text-gray-400 text-sm">Methodology: Research → synthesis → insights → documentation</p>
            <p className="text-gray-300">CRM Needs: Source tracking, research organization</p>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <p className="text-gray-400 italic">
          &quot;The future of knowledge work isn&apos;t about learning new tools - it&apos;s about having an intelligent partner who understands your intent and brings it to life.&quot;
        </p>
      </section>
    </div>
  );
}
