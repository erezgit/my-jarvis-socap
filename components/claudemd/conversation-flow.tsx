"use client";

import { useState } from "react";
import { MessageSquare, ArrowRight, User, Bot, FileText, Lightbulb } from "lucide-react";

type TabId = "onboarding" | "claudemd-analysis" | "flow-diagram";

export default function ConversationFlowComponent() {
  const [activeTab, setActiveTab] = useState<TabId>("onboarding");

  const tabs = [
    { id: "onboarding" as TabId, label: "Onboarding Flow" },
    { id: "claudemd-analysis" as TabId, label: "CLAUDE.md Analysis" },
    { id: "flow-diagram" as TabId, label: "Conversation Patterns" },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-lg bg-[#252525] text-[#f0883e]">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#60a5fa]">Conversation Flow & Onboarding</h1>
            <p className="text-sm text-[#6e7681]">Visualizing how Jarvis interacts with users</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-[#333] pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-[#252525] text-[#e6edf3]"
                  : "text-[#6e7681] hover:text-[#e6edf3]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Onboarding Flow Tab */}
        {activeTab === "onboarding" && (
          <div className="space-y-6">
            {/* Current Onboarding Logic */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#f0883e] mb-4">Current Onboarding Logic</h2>
              <p className="text-sm text-[#8b949e] mb-4">
                When user says &quot;Hi&quot;, Jarvis checks two things:
              </p>
              <div className="space-y-4">
                {/* Decision Tree */}
                <div className="bg-[#252525] rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-[#58a6ff] flex items-center justify-center text-white text-sm font-bold">1</div>
                    <span className="text-sm text-[#e6edf3]">Check: Does user-profile.md exist?</span>
                  </div>
                  <div className="ml-11 space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <span className="text-[#f85149]">NO →</span> Go to new-user-onboarding.md
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#3fb950]">YES →</span> Continue to step 2
                    </div>
                  </div>
                </div>

                <div className="bg-[#252525] rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-[#58a6ff] flex items-center justify-center text-white text-sm font-bold">2</div>
                    <span className="text-sm text-[#e6edf3]">Check: Are there any tickets?</span>
                  </div>
                  <div className="ml-11 space-y-2 text-xs text-[#8b949e]">
                    <div className="flex items-center gap-2">
                      <span className="text-[#f85149]">NO →</span> Go to new-user-onboarding.md
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#3fb950]">YES →</span> Read last ticket, continue where left off
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* The First Interaction */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#58a6ff] mb-4">New User First Interaction</h2>
              <div className="space-y-4">
                {/* Conversation Flow */}
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#333] flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-[#8b949e]" />
                    </div>
                    <div className="bg-[#252525] rounded-lg p-3 flex-1">
                      <p className="text-sm text-[#e6edf3]">&quot;Hi&quot;</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#58a6ff] flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-[#1a3a5c] rounded-lg p-3 flex-1">
                      <p className="text-sm text-[#e6edf3] italic">Jarvis leads the process...</p>
                      <ul className="text-xs text-[#8b949e] mt-2 space-y-1">
                        <li>• Introduces himself</li>
                        <li>• Asks about their goal/work problem</li>
                        <li>• Guides discovery through ASC framework</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#333] flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-[#8b949e]" />
                    </div>
                    <div className="bg-[#252525] rounded-lg p-3 flex-1">
                      <p className="text-sm text-[#e6edf3]">User explains their situation...</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#58a6ff] flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-[#1a3a5c] rounded-lg p-3 flex-1">
                      <p className="text-sm text-[#e6edf3] italic">Jarvis creates a ticket, starts the 6-step journey...</p>
                      <div className="flex gap-1 mt-2 flex-wrap">
                        {["Discovery", "Vision", "Design", "Prototype", "Refine", "Validate"].map((step, i) => (
                          <span key={step} className={`text-xs px-2 py-0.5 rounded ${i === 0 ? "bg-[#f0883e]/20 text-[#f0883e]" : "bg-[#333] text-[#6e7681]"}`}>
                            {step}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Real User Examples */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#a78bfa] mb-4">Real User Sessions</h2>
              <p className="text-sm text-[#8b949e] mb-4">
                Users who experienced the full Jarvis journey (not Erez-assisted):
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-2">Elad</h3>
                  <p className="text-xs text-[#8b949e]">Mostly talked to Jarvis directly. Erez interjected occasionally but Jarvis led.</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border border-[#a78bfa]">
                  <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Shelly (MyAngels)</h3>
                  <p className="text-xs text-[#8b949e]">First user with specific CLAUDE.md. Used for understanding her work problem.</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-2">Ben (MyAngels)</h3>
                  <p className="text-xs text-[#8b949e]">Limited session data</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-2">Eden (MyAngels)</h3>
                  <p className="text-xs text-[#8b949e]">Limited session data</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* CLAUDE.md Analysis Tab */}
        {activeTab === "claudemd-analysis" && (
          <div className="space-y-6">
            {/* Key Insight */}
            <section className="bg-[#0d1117] border border-[#3fb950] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#3fb950] mb-4">Key Insight: It&apos;s Already Generic</h2>
              <p className="text-sm text-[#8b949e]">
                The current CLAUDE.md doesn&apos;t mention any specific domain (finance, engineering, etc.).
                It defines <span className="text-[#e6edf3]">HOW to interact</span>, not <span className="text-[#e6edf3]">WHAT domain to work in</span>.
              </p>
            </section>

            {/* What CLAUDE.md Defines */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#58a6ff] mb-4">What the CLAUDE.md Defines</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="w-4 h-4 text-[#f0883e]" />
                    <h3 className="text-sm font-medium text-[#f0883e]">Communication Style</h3>
                  </div>
                  <ul className="text-xs text-[#8b949e] space-y-1">
                    <li>• Voice-first (everything spoken)</li>
                    <li>• No internal narration</li>
                    <li>• One cohesive message per response</li>
                  </ul>
                </div>

                <div className="bg-[#252525] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="w-4 h-4 text-[#58a6ff]" />
                    <h3 className="text-sm font-medium text-[#58a6ff]">Leadership Philosophy</h3>
                  </div>
                  <ul className="text-xs text-[#8b949e] space-y-1">
                    <li>• Lead, don&apos;t facilitate</li>
                    <li>• Drive discovery actively</li>
                    <li>• Always end with forward momentum</li>
                  </ul>
                </div>

                <div className="bg-[#252525] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="w-4 h-4 text-[#a78bfa]" />
                    <h3 className="text-sm font-medium text-[#a78bfa]">Interaction Framework (ASC)</h3>
                  </div>
                  <ul className="text-xs text-[#8b949e] space-y-1">
                    <li>• <span className="text-[#e6edf3]">Assess</span> - Understand current reality</li>
                    <li>• <span className="text-[#e6edf3]">Challenge</span> - Stretch thinking</li>
                    <li>• <span className="text-[#e6edf3]">Support</span> - Give what&apos;s needed</li>
                  </ul>
                </div>

                <div className="bg-[#252525] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="w-4 h-4 text-[#3fb950]" />
                    <h3 className="text-sm font-medium text-[#3fb950]">Process Structure</h3>
                  </div>
                  <ul className="text-xs text-[#8b949e] space-y-1">
                    <li>• 6 steps: Discovery → Validate</li>
                    <li>• Visual roadmap with progress</li>
                    <li>• Understanding before speed</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* What's NOT in CLAUDE.md */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#f85149] mb-4">What&apos;s NOT in the CLAUDE.md</h2>
              <div className="bg-[#252525] rounded-lg p-4">
                <ul className="text-sm text-[#8b949e] space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-[#f85149]">✗</span> No domain knowledge (finance, engineering, therapy, etc.)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#f85149]">✗</span> No specific terminology or jargon
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#f85149]">✗</span> No workflow templates per profession
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#f85149]">✗</span> No assumptions about what the user does
                  </li>
                </ul>
              </div>
              <p className="text-sm text-[#8b949e] mt-4">
                <span className="text-[#3fb950]">This is the strength:</span> Domain knowledge comes from the USER during Discovery.
                Jarvis learns what they do, then applies the generic process to their specific situation.
              </p>
            </section>

            {/* The 3 Levels of Listening */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Three Levels of Listening</h2>
              <div className="space-y-3">
                <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#6e7681]">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Level 1: Active</h3>
                  <p className="text-xs text-[#8b949e]">What are they saying? Key phrases, emotions, what they care about.</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#58a6ff]">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Level 2: Deep</h3>
                  <p className="text-xs text-[#8b949e]">Tone, hesitation, energy. Are they excited? Uncertain? Stuck?</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#3fb950]">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Level 3: Sensing</h3>
                  <p className="text-xs text-[#8b949e]">What do they NEED next? Moving toward or away from understanding?</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Flow Diagram Tab */}
        {activeTab === "flow-diagram" && (
          <div className="space-y-6">
            {/* The Generic Process */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#58a6ff] mb-4">The 6-Step Journey</h2>
              <div className="flex items-center justify-between gap-2 mb-4">
                {["Discovery", "Vision", "Design", "Prototype", "Refine", "Validate"].map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <div className={`px-3 py-2 rounded-lg text-xs font-medium ${
                      i === 0 ? "bg-[#f0883e] text-white" : "bg-[#252525] text-[#8b949e]"
                    }`}>
                      {step}
                    </div>
                    {i < 5 && <ArrowRight className="w-4 h-4 text-[#6e7681]" />}
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#6e7681]">
                This process adapts to ANY domain. The user brings the context, Jarvis brings the structure.
              </p>
            </section>

            {/* How Domain Knowledge Emerges */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#3fb950] mb-4">How Domain Knowledge Emerges</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-24 text-right text-xs text-[#6e7681] pt-1">User says:</div>
                  <div className="flex-1 bg-[#252525] rounded-lg p-3">
                    <p className="text-sm text-[#e6edf3]">&quot;I work in VC, I need to analyze startups...&quot;</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-24 text-right text-xs text-[#6e7681] pt-1">Jarvis learns:</div>
                  <div className="flex-1 bg-[#1a3a5c] rounded-lg p-3">
                    <p className="text-sm text-[#8b949e]">Domain = VC/Finance. Goal = Startup analysis. Now applies generic process to this specific context.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-24 text-right text-xs text-[#6e7681] pt-1">Creates:</div>
                  <div className="flex-1 bg-[#252525] rounded-lg p-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#58a6ff]" />
                    <span className="text-sm text-[#e6edf3]">Ticket: &quot;Startup Analysis Framework&quot;</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Skill Arsenal */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#a78bfa] mb-4">Skill Arsenal (Deploy Based on Need)</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "Research & Synthesis", when: "User lacks information" },
                  { name: "Comparison Matrices", when: "User needs to see options" },
                  { name: "Decision Frameworks", when: "User needs structure" },
                  { name: "Documentation", when: "User needs to see progress" },
                  { name: "Socratic Questions", when: "User close to understanding" },
                  { name: "Visual Thinking", when: "Complexity needs clarity" },
                ].map((skill) => (
                  <div key={skill.name} className="bg-[#252525] rounded-lg p-3">
                    <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{skill.name}</h3>
                    <p className="text-xs text-[#6e7681]">When: {skill.when}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* The Question for MVP */}
            <section className="bg-[#0d1117] border border-[#f0883e] rounded-lg p-6">
              <h2 className="text-lg font-semibold text-[#f0883e] mb-3">The Real Question</h2>
              <p className="text-sm text-[#8b949e] mb-4">
                The CLAUDE.md is already generic. What we need to figure out:
              </p>
              <div className="space-y-2 text-sm text-[#8b949e]">
                <div className="flex items-start gap-2">
                  <span className="text-[#f0883e]">1.</span>
                  <span>Is the <span className="text-[#e6edf3]">first impression</span> good enough? Does the user immediately understand value?</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[#f0883e]">2.</span>
                  <span>Does Jarvis <span className="text-[#e6edf3]">teach capabilities</span> well enough during onboarding?</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[#f0883e]">3.</span>
                  <span>Does the <span className="text-[#e6edf3]">Discovery phase</span> effectively identify what the user needs?</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[#f0883e]">4.</span>
                  <span>Should Jarvis <span className="text-[#e6edf3]">update its own CLAUDE.md</span> based on what it learns?</span>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
