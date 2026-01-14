"use client";

export default function ProductUseCases() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[#60a5fa] mb-2">Use Case Diagrams</h1>
        <p className="text-gray-400">Real problems we solve based on actual user data</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">The Core Problem We Solve</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#f87171] font-medium mb-2">Knowledge Work is Hard</h3>
            <p className="text-gray-400 text-sm">Research, synthesis, documentation require sustained mental effort</p>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#f0883e] font-medium mb-2">Time is Scarce</h3>
            <p className="text-gray-400 text-sm">Professionals lack time to create, document, and organize</p>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#a78bfa] font-medium mb-2">Repetition is Wasteful</h3>
            <p className="text-gray-400 text-sm">Same patterns: research → synthesize → document → apply</p>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Use Case Breakdown</h2>

        <div className="space-y-6">
          <div className="border-l-4 border-[#58a6ff] pl-4">
            <h3 className="text-lg font-medium text-[#58a6ff]">1. Deep Research & Synthesis</h3>
            <p className="text-gray-400 text-sm">1 user, 22 tickets | User: iddo</p>
            <p className="text-gray-300 mt-2">
              <strong>Problem:</strong> Information is scattered across dozens of sources. Manual synthesis takes hours.
            </p>
            <p className="text-gray-300 mt-1">
              <strong>Solution:</strong> Jarvis researches, synthesizes, and produces structured output documents.
            </p>
            <p className="text-gray-400 text-sm mt-2">Examples: Crypto market analysis, Geopolitical research, Book content → social media</p>
          </div>

          <div className="border-l-4 border-[#3fb950] pl-4">
            <h3 className="text-lg font-medium text-[#3fb950]">2. Business Operations Hub</h3>
            <p className="text-gray-400 text-sm">1 user, 79 docs | User: daniel-stern</p>
            <p className="text-gray-300 mt-2">
              <strong>Problem:</strong> Running a business requires juggling dozens of documents, templates, and processes.
            </p>
            <p className="text-gray-300 mt-1">
              <strong>Solution:</strong> Jarvis becomes the central brain for all business operations and documentation.
            </p>
            <p className="text-gray-400 text-sm mt-2">Examples: Brand bible, Pricing strategy, Customer service templates</p>
          </div>

          <div className="border-l-4 border-[#f778ba] pl-4">
            <h3 className="text-lg font-medium text-[#f778ba]">3. Content Creation Pipeline</h3>
            <p className="text-gray-400 text-sm">1 user, 9 tickets, 3 books chunked | User: liron (works for Dan Ariely)</p>
            <p className="text-gray-300 mt-2">
              <strong>Problem:</strong> Creating consistent, on-brand content across platforms is time-consuming.
            </p>
            <p className="text-gray-300 mt-1">
              <strong>Solution:</strong> Jarvis analyzes source material, maintains voice consistency, generates multi-format content.
            </p>
            <p className="text-gray-400 text-sm mt-2">Examples: Book → Instagram carousels, Voice analysis guides, AI image prompts</p>
          </div>

          <div className="border-l-4 border-[#f0883e] pl-4">
            <h3 className="text-lg font-medium text-[#f0883e]">4. Technical Documentation</h3>
            <p className="text-gray-400 text-sm">1 user, 7 tickets | User: elad</p>
            <p className="text-gray-300 mt-2">
              <strong>Problem:</strong> Industrial/technical knowledge is complex and poorly documented.
            </p>
            <p className="text-gray-300 mt-1">
              <strong>Solution:</strong> Jarvis learns domain specifics and creates comprehensive technical docs.
            </p>
            <p className="text-gray-400 text-sm mt-2">Examples: PLC programming, Dairy separator systems, Simulation test plans</p>
          </div>

          <div className="border-l-4 border-[#a78bfa] pl-4">
            <h3 className="text-lg font-medium text-[#a78bfa]">5. Knowledge Extraction & Learning</h3>
            <p className="text-gray-400 text-sm">1 user, 4 tickets | User: omer</p>
            <p className="text-gray-300 mt-2">
              <strong>Problem:</strong> Learning from experts requires watching hours of content and taking notes.
            </p>
            <p className="text-gray-300 mt-1">
              <strong>Solution:</strong> Jarvis extracts key insights from transcripts and creates personalized methodology.
            </p>
            <p className="text-gray-400 text-sm mt-2">Examples: Sales transcripts, Tonality from YouTube, Custom methodology</p>
          </div>

          <div className="border-l-4 border-[#fbbf24] pl-4">
            <h3 className="text-lg font-medium text-[#fbbf24]">6. Organizational Planning</h3>
            <p className="text-gray-400 text-sm">1 user, 5 tickets | User: tamar</p>
            <p className="text-gray-300 mt-2">
              <strong>Problem:</strong> HR and org planning requires structured thinking and consistent documentation.
            </p>
            <p className="text-gray-300 mt-1">
              <strong>Solution:</strong> Jarvis creates structured plans and actionable organizational documents.
            </p>
            <p className="text-gray-400 text-sm mt-2">Examples: Annual work plans, Job descriptions, Meeting systems</p>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">User Journey Patterns</h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#58a6ff] font-medium mb-2">Research Pattern</h3>
            <p className="text-gray-400 text-sm mb-2">Iddo, Liron</p>
            <div className="flex items-center gap-2 text-gray-300 text-sm flex-wrap">
              <span className="bg-[#252525] px-2 py-1 rounded">Multiple Sources</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#252525] px-2 py-1 rounded">Jarvis Analysis</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#252525] px-2 py-1 rounded">Refined Output</span>
            </div>
          </div>

          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#3fb950] font-medium mb-2">Operations Pattern</h3>
            <p className="text-gray-400 text-sm mb-2">Daniel</p>
            <div className="flex items-center gap-2 text-gray-300 text-sm flex-wrap">
              <span className="bg-[#252525] px-2 py-1 rounded">Business Need</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#252525] px-2 py-1 rounded">Template</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#252525] px-2 py-1 rounded">Daily Reference</span>
            </div>
          </div>

          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#a78bfa] font-medium mb-2">Learning Pattern</h3>
            <p className="text-gray-400 text-sm mb-2">Omer</p>
            <div className="flex items-center gap-2 text-gray-300 text-sm flex-wrap">
              <span className="bg-[#252525] px-2 py-1 rounded">Expert Content</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#252525] px-2 py-1 rounded">Framework</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#252525] px-2 py-1 rounded">Applied Practice</span>
            </div>
          </div>

          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#fbbf24] font-medium mb-2">Planning Pattern</h3>
            <p className="text-gray-400 text-sm mb-2">Tamar</p>
            <div className="flex items-center gap-2 text-gray-300 text-sm flex-wrap">
              <span className="bg-[#252525] px-2 py-1 rounded">Goal Definition</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#252525] px-2 py-1 rounded">Structure</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#252525] px-2 py-1 rounded">Action Items</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Common Success Factors</h2>
        <ol className="list-decimal list-inside text-gray-300 space-y-2">
          <li><strong>Persistent Context:</strong> Documents maintain knowledge across sessions</li>
          <li><strong>Structured Output:</strong> Jarvis enforces organization automatically</li>
          <li><strong>Domain Adaptation:</strong> Methodology adapts to each user&apos;s field</li>
          <li><strong>Time Compression:</strong> Hours of work become minutes</li>
        </ol>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Key Insight</h2>
        <p className="text-gray-300 mb-4">Every use case follows the same pattern:</p>
        <div className="flex items-center gap-4 text-gray-300 justify-center flex-wrap">
          <span className="bg-[#1a1a1a] px-4 py-2 rounded font-medium">Input</span>
          <span className="text-gray-500">(scattered information)</span>
          <span className="text-[#60a5fa]">→</span>
          <span className="bg-[#1a1a1a] px-4 py-2 rounded font-medium">Process</span>
          <span className="text-gray-500">(Jarvis synthesis)</span>
          <span className="text-[#60a5fa]">→</span>
          <span className="bg-[#1a1a1a] px-4 py-2 rounded font-medium">Output</span>
          <span className="text-gray-500">(structured documents)</span>
        </div>
        <p className="text-gray-400 italic mt-6 text-center">
          The magic is in the <strong className="text-[#3fb950]">persistence</strong> - each document builds on the last, creating compound value over time.
        </p>
      </section>
    </div>
  );
}
