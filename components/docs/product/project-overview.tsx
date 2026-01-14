"use client";

export default function ProductProjectOverview() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[#60a5fa] mb-2">Project Overview</h1>
        <p className="text-gray-400">What is My Jarvis Desktop?</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">What Is My Jarvis Desktop?</h2>
        <p className="text-gray-300">
          My Jarvis Desktop is a revolutionary knowledge amplification tool that brings the power of AI collaboration
          directly to your desktop. It&apos;s not a code editor or developer tool - it&apos;s a new way for anyone to create,
          organize, and work with knowledge through natural conversation with an AI assistant.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">The Vision</h2>
        <p className="text-gray-300">
          Imagine having a brilliant assistant who not only understands your requests but can instantly create documents,
          visualizations, and interactive content right before your eyes. That&apos;s Jarvis - your personal AI that lives
          on your desktop and amplifies your capabilities.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Who Is This For?</h2>

        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium text-[#3fb950] mb-2">Primary Users</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li><strong>Knowledge Workers:</strong> Create reports, documentation, and presentations</li>
              <li><strong>Researchers:</strong> Organize findings, generate summaries, track progress</li>
              <li><strong>Project Managers:</strong> Build plans, track tasks, visualize workflows</li>
              <li><strong>Students:</strong> Take notes, create study guides, manage assignments</li>
              <li><strong>Entrepreneurs:</strong> Develop business plans, track ideas, create pitches</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium text-[#a78bfa] mb-2">Not Just for Developers</h3>
            <p className="text-gray-300">
              While built with powerful technology, My Jarvis Desktop is designed for everyone.
              No coding knowledge required - just speak or type naturally, and Jarvis handles the complexity.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Core Experience</h2>

        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium text-[#3fb950] mb-2">The Magic Moment</h3>
            <ol className="list-decimal list-inside text-gray-300 space-y-1">
              <li>You open My Jarvis Desktop</li>
              <li>Say &quot;Hi Jarvis&quot; in the terminal</li>
              <li>Jarvis responds with voice, creates your workspace structure</li>
              <li>Together, you create your first document through conversation</li>
              <li>Watch as files appear, organize themselves, and transform into rich content</li>
            </ol>
          </div>

          <div>
            <h3 className="text-lg font-medium text-[#58a6ff] mb-2">Three Simple Panels</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li><strong>Left:</strong> Your file tree - see all your documents organized</li>
              <li><strong>Center:</strong> Beautiful document preview with interactive elements</li>
              <li><strong>Right:</strong> Chat with Jarvis - your conversation space</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Key Features</h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#3fb950] font-medium mb-2">1. Conversational Document Creation</h3>
            <p className="text-gray-300 text-sm">Describe what you need to Jarvis - plans, summaries, presentations</p>
          </div>

          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#58a6ff] font-medium mb-2">2. Living Documents</h3>
            <p className="text-gray-300 text-sm">Dynamic progress bars, task lists, charts that update in real-time</p>
          </div>

          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#f0883e] font-medium mb-2">3. Intelligent Organization</h3>
            <p className="text-gray-300 text-sm">Auto folder structures, smart naming, linked documents, version history</p>
          </div>

          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#a78bfa] font-medium mb-2">4. Voice-First Interaction</h3>
            <p className="text-gray-300 text-sm">Speak naturally, receive voice responses, work hands-free</p>
          </div>

          <div className="bg-[#1a1a1a] rounded p-4 md:col-span-2">
            <h3 className="text-[#f778ba] font-medium mb-2">5. Visual Feedback</h3>
            <p className="text-gray-300 text-sm">Files appear as created, instant previews, highlighted changes, real-time progress</p>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">What Makes This Different?</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-2 text-gray-300">vs. Tool</th>
                <th className="text-left py-2 text-gray-300">The Difference</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-b border-[#333]">
                <td className="py-2">Notion/Obsidian</td>
                <td className="py-2">AI creates structure for you, voice-driven, dynamic content</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2">ChatGPT/Claude Web</td>
                <td className="py-2">Persistent workspace, organized files, visual interface, local control</td>
              </tr>
              <tr>
                <td className="py-2">VS Code/IDEs</td>
                <td className="py-2">Built for knowledge not code, no technical complexity, natural language</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">The Jarvis Advantage</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
          <div className="bg-[#1a1a1a] rounded p-3">
            <div className="text-[#3fb950] font-bold mb-1">Zero</div>
            <div className="text-gray-400 text-xs">Learning Curve</div>
          </div>
          <div className="bg-[#1a1a1a] rounded p-3">
            <div className="text-[#58a6ff] font-bold mb-1">Instant</div>
            <div className="text-gray-400 text-xs">Gratification</div>
          </div>
          <div className="bg-[#1a1a1a] rounded p-3">
            <div className="text-[#f0883e] font-bold mb-1">Beautiful</div>
            <div className="text-gray-400 text-xs">by Default</div>
          </div>
          <div className="bg-[#1a1a1a] rounded p-3">
            <div className="text-[#a78bfa] font-bold mb-1">Always</div>
            <div className="text-gray-400 text-xs">Improving</div>
          </div>
          <div className="bg-[#1a1a1a] rounded p-3 col-span-2 md:col-span-1">
            <div className="text-[#f778ba] font-bold mb-1">Local</div>
            <div className="text-gray-400 text-xs">Your Data</div>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Success Metrics</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium text-[#3fb950] mb-3">For Users</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>Create first document in &lt; 5 minutes</li>
              <li>Daily active use after first week</li>
              <li>10x faster document creation</li>
              <li>Zero technical frustration</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium text-[#58a6ff] mb-3">For Business</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>90% onboarding completion</li>
              <li>70% daily active users</li>
              <li>50% convert to premium</li>
              <li>NPS score &gt; 70</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Summary</h2>
        <p className="text-gray-300 mb-4">
          My Jarvis Desktop is more than software - it&apos;s a new paradigm for human-AI collaboration. By combining the
          intimacy of desktop software with the power of conversational AI, we&apos;re creating a tool that amplifies
          human capability without adding complexity.
        </p>
        <p className="text-gray-400 italic">
          &quot;Amplify your capability, not your complexity.&quot;
        </p>
      </section>
    </div>
  );
}
