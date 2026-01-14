"use client";

import { BookOpen, Map, Brain, FileText, Lightbulb, Atom } from "lucide-react";

export default function ProductPage() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-lg bg-[#252525] text-[#58a6ff]">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#60a5fa]">Product Documentation</h1>
            <p className="text-sm text-[#6e7681]">Vision, strategy & methodology</p>
          </div>
        </div>

        {/* ==================== PROJECT OVERVIEW ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <FileText className="w-5 h-5 text-[#58a6ff]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">Project Overview</h2>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">What Is My Jarvis Desktop?</h3>
            <p className="text-gray-300">
              My Jarvis Desktop is a revolutionary knowledge amplification tool that brings the power of AI collaboration
              directly to your desktop. It&apos;s not a code editor or developer tool - it&apos;s a new way for anyone to create,
              organize, and work with knowledge through natural conversation with an AI assistant.
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">The Vision</h3>
            <p className="text-gray-300">
              Imagine having a brilliant assistant who not only understands your requests but can instantly create documents,
              visualizations, and interactive content right before your eyes. That&apos;s Jarvis - your personal AI that lives
              on your desktop and amplifies your capabilities.
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Who Is This For?</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#3fb950] font-medium mb-2">Primary Users</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li><strong>Knowledge Workers:</strong> Reports, documentation, presentations</li>
                  <li><strong>Researchers:</strong> Findings, summaries, progress tracking</li>
                  <li><strong>Project Managers:</strong> Plans, tasks, workflow visualization</li>
                  <li><strong>Students:</strong> Notes, study guides, assignments</li>
                  <li><strong>Entrepreneurs:</strong> Business plans, ideas, pitches</li>
                </ul>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#a78bfa] font-medium mb-2">Not Just for Developers</h4>
                <p className="text-gray-400 text-sm">
                  While built with powerful technology, My Jarvis Desktop is designed for everyone.
                  No coding knowledge required - just speak or type naturally.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Key Features</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#3fb950] font-medium mb-2">1. Conversational Document Creation</h4>
                <p className="text-gray-400 text-sm">Describe what you need - plans, summaries, presentations</p>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#58a6ff] font-medium mb-2">2. Living Documents</h4>
                <p className="text-gray-400 text-sm">Dynamic progress bars, task lists, charts that update</p>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#f0883e] font-medium mb-2">3. Intelligent Organization</h4>
                <p className="text-gray-400 text-sm">Auto folder structures, smart naming, linked documents</p>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#a78bfa] font-medium mb-2">4. Voice-First Interaction</h4>
                <p className="text-gray-400 text-sm">Speak naturally, receive voice responses, work hands-free</p>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">The Jarvis Advantage</h3>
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
          </div>
        </section>

        {/* ==================== USE CASES ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <Lightbulb className="w-5 h-5 text-[#fbbf24]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">Use Cases</h2>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">The Core Problem We Solve</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#f87171] font-medium mb-2">Knowledge Work is Hard</h4>
                <p className="text-gray-400 text-sm">Research, synthesis, documentation require sustained mental effort</p>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#f0883e] font-medium mb-2">Time is Scarce</h4>
                <p className="text-gray-400 text-sm">Professionals lack time to create, document, and organize</p>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#a78bfa] font-medium mb-2">Repetition is Wasteful</h4>
                <p className="text-gray-400 text-sm">Same patterns: research → synthesize → document → apply</p>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Use Case Breakdown</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-[#58a6ff] pl-4">
                <h4 className="text-[#58a6ff] font-medium">1. Deep Research & Synthesis</h4>
                <p className="text-gray-400 text-sm">1 user, 22 tickets | User: iddo</p>
                <p className="text-gray-300 mt-1">Jarvis researches, synthesizes, and produces structured output documents.</p>
              </div>
              <div className="border-l-4 border-[#3fb950] pl-4">
                <h4 className="text-[#3fb950] font-medium">2. Business Operations Hub</h4>
                <p className="text-gray-400 text-sm">1 user, 79 docs | User: daniel-stern</p>
                <p className="text-gray-300 mt-1">Jarvis becomes the central brain for all business operations.</p>
              </div>
              <div className="border-l-4 border-[#f778ba] pl-4">
                <h4 className="text-[#f778ba] font-medium">3. Content Creation Pipeline</h4>
                <p className="text-gray-400 text-sm">1 user, 9 tickets | User: liron (Dan Ariely)</p>
                <p className="text-gray-300 mt-1">Jarvis analyzes source material, maintains voice consistency.</p>
              </div>
              <div className="border-l-4 border-[#f0883e] pl-4">
                <h4 className="text-[#f0883e] font-medium">4. Technical Documentation</h4>
                <p className="text-gray-400 text-sm">1 user, 7 tickets | User: elad</p>
                <p className="text-gray-300 mt-1">Jarvis learns domain specifics and creates comprehensive technical docs.</p>
              </div>
              <div className="border-l-4 border-[#a78bfa] pl-4">
                <h4 className="text-[#a78bfa] font-medium">5. Knowledge Extraction & Learning</h4>
                <p className="text-gray-400 text-sm">1 user, 4 tickets | User: omer</p>
                <p className="text-gray-300 mt-1">Jarvis extracts key insights from transcripts and creates methodology.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== CO-INTELLIGENCE ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <Brain className="w-5 h-5 text-[#a78bfa]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">Co-Intelligence Framework</h2>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">1. Voice-First Philosophy</h3>
            <p className="text-gray-300 mb-4"><strong>Core Tenet:</strong> &quot;Talk to Jarvis, don&apos;t type to Jarvis&quot;</p>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li><strong>Natural Conversation:</strong> Like talking to someone on Zoom</li>
              <li><strong>Reduced Friction:</strong> Speaking is faster than typing</li>
              <li><strong>Better Context:</strong> Voice conveys emotion and nuance</li>
            </ul>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">2. No-Buttons Design Philosophy</h3>
            <p className="text-gray-300 mb-4"><strong>Current UI Elements</strong> (intentionally minimal):</p>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>Chat interface</li>
              <li>History/New chat buttons</li>
              <li>File tree</li>
              <li>Send button, Upload file button</li>
              <li><strong className="text-[#f87171]">NO EDITING</strong> of documents (intentional)</li>
            </ul>
            <p className="text-gray-400 mt-4 text-sm">
              <strong>Rationale:</strong> Forces conversation-driven workflow, prevents &quot;button clicking&quot; mentality
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">3. Structured Methodology</h3>
            <div className="flex items-center gap-4 text-gray-300 mb-4">
              <span className="bg-[#1a1a1a] px-4 py-2 rounded">Discovery</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#1a1a1a] px-4 py-2 rounded">Planning</span>
              <span className="text-[#60a5fa]">→</span>
              <span className="bg-[#1a1a1a] px-4 py-2 rounded">Execution</span>
            </div>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>Adapted to each user&apos;s domain</li>
              <li>Jarvis leads the process</li>
              <li>Clear phase transitions</li>
              <li>Progress visibility</li>
            </ul>
          </div>
        </section>

        {/* ==================== METHODOLOGY ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <BookOpen className="w-5 h-5 text-[#3fb950]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">Jarvis Methodology Framework</h2>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">The Three Phases</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-[#3fb950] pl-4">
                <h4 className="text-[#3fb950] font-medium">Phase 1: Discovery</h4>
                <p className="text-gray-300">Understanding the problem space, gathering requirements, exploring context</p>
              </div>
              <div className="border-l-4 border-[#58a6ff] pl-4">
                <h4 className="text-[#58a6ff] font-medium">Phase 2: Planning</h4>
                <p className="text-gray-300">Structuring the approach, defining deliverables, setting milestones</p>
              </div>
              <div className="border-l-4 border-[#a78bfa] pl-4">
                <h4 className="text-[#a78bfa] font-medium">Phase 3: Execution</h4>
                <p className="text-gray-300">Creating artifacts, iterating on feedback, delivering results</p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== ROADMAP ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <Map className="w-5 h-5 text-[#f0883e]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">Product Roadmap</h2>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Development Priorities</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#3fb950] font-medium mb-2">Now</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>Core chat + streaming</li>
                  <li>File management</li>
                  <li>Voice integration</li>
                  <li>Authentication</li>
                </ul>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#58a6ff] font-medium mb-2">Next</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>Methodology framework</li>
                  <li>Ticket system</li>
                  <li>Enhanced documents</li>
                  <li>Onboarding flow</li>
                </ul>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4">
                <h4 className="text-[#a78bfa] font-medium mb-2">Future</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>Multi-agent orchestration</li>
                  <li>Custom tool creation</li>
                  <li>Team collaboration</li>
                  <li>Plugin ecosystem</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== QUANTUM MACHINE ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <Atom className="w-5 h-5 text-[#f778ba]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">Quantum Machine Opportunity</h2>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Strategic Advantages</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-[#1a1a1a] rounded p-4 text-center">
                <div className="text-2xl font-bold text-[#3fb950] mb-2">×</div>
                <h4 className="text-gray-300 font-medium">Resource Multiplication</h4>
                <p className="text-gray-400 text-sm mt-1">Achieve more with existing team size</p>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4 text-center">
                <div className="text-2xl font-bold text-[#58a6ff] mb-2">⚡</div>
                <h4 className="text-gray-300 font-medium">Faster Development</h4>
                <p className="text-gray-400 text-sm mt-1">Reduced setup and context-switching time</p>
              </div>
              <div className="bg-[#1a1a1a] rounded p-4 text-center">
                <div className="text-2xl font-bold text-[#a78bfa] mb-2">📄</div>
                <h4 className="text-gray-300 font-medium">Better Documentation</h4>
                <p className="text-gray-400 text-sm mt-1">Persistent, accessible project knowledge</p>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Success Metrics</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <h4 className="text-[#3fb950] font-medium mb-2">Productivity</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li><span className="text-[#3fb950] font-bold">50%</span> less documentation time</li>
                  <li><span className="text-[#3fb950] font-bold">30%</span> faster onboarding</li>
                  <li><span className="text-[#3fb950] font-bold">40%</span> less context switching</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[#58a6ff] font-medium mb-2">Quality</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>Improved consistency</li>
                  <li>Better knowledge retention</li>
                  <li>Reduced knowledge loss</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[#a78bfa] font-medium mb-2">Innovation</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>More creative time</li>
                  <li>Better idea capture</li>
                  <li>Faster prototyping</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="bg-[#252525] rounded-lg p-6">
          <p className="text-gray-300 text-center">
            My Jarvis Desktop is more than software - it&apos;s a new paradigm for human-AI collaboration.
          </p>
          <p className="text-gray-400 italic text-center mt-4">
            &quot;Amplify your capability, not your complexity.&quot;
          </p>
        </section>
      </div>
    </div>
  );
}
