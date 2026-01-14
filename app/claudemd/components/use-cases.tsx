"use client";

import { useState } from "react";
import { Target, Users, Code, Heart, Store, Compass, Wrench, FileText, Terminal, Globe, Volume2, Plug } from "lucide-react";

type TabId = "overview" | "capabilities" | "generic" | "specific";

interface UserProfile {
  name: string;
  icon: typeof Users;
  iconColor: string;
  type: "generic" | "specific";
  domains: {
    name: string;
    description: string;
  }[];
}

const userProfiles: UserProfile[] = [
  {
    name: "Guy (Multi-Domain)",
    icon: Compass,
    iconColor: "text-[#58a6ff]",
    type: "generic",
    domains: [
      { name: "Work - People Management", description: "Evaluation procedures, performance reviews" },
      { name: "Side Project - Business Analysis", description: "Forecasting, planning, analysis" },
      { name: "Personal - Trip Planning", description: "Research destinations, plan itineraries" },
      { name: "Hobby - Surfboards", description: "Product research, content creation" },
    ],
  },
  {
    name: "Engineer",
    icon: Code,
    iconColor: "text-[#3fb950]",
    type: "specific",
    domains: [
      { name: "Discovery", description: "Understand requirements, explore problem space" },
      { name: "Product", description: "Define features, user stories" },
      { name: "Architecture", description: "System design, technical decisions" },
      { name: "Implementation Plan", description: "Break down into tasks, estimate" },
      { name: "Code Execution", description: "Write and review code" },
      { name: "Testing", description: "Verify, iterate, cycle back" },
    ],
  },
  {
    name: "Therapist",
    icon: Heart,
    iconColor: "text-[#f778ba]",
    type: "specific",
    domains: [
      { name: "Session Notes", description: "Summarize patient conversations" },
      { name: "Action Items", description: "Create follow-ups for next meetings" },
      { name: "Research", description: "Study materials, new techniques" },
      { name: "Content Creation", description: "Marketing, teaching materials, images" },
    ],
  },
  {
    name: "Store Manager",
    icon: Store,
    iconColor: "text-[#a78bfa]",
    type: "specific",
    domains: [
      { name: "Operations", description: "Daily management tasks" },
      { name: "Inventory", description: "Stock management, ordering" },
      { name: "Staff", description: "Scheduling, training" },
      { name: "Reporting", description: "Sales analysis, forecasting" },
    ],
  },
];

export default function UseCasesComponent() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  const tabs = [
    { id: "overview" as TabId, label: "Overview" },
    { id: "capabilities" as TabId, label: "Capabilities Today" },
    { id: "generic" as TabId, label: "Generic CLAUDE.md" },
    { id: "specific" as TabId, label: "Specific CLAUDE.md" },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-lg bg-[#252525] text-[#58a6ff]">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#60a5fa]">Use Cases & CLAUDE.md Definition</h1>
            <p className="text-sm text-[#6e7681]">Defining what generic vs specific means for our product</p>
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

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* The Problem */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#f85149] mb-4">The Problem</h2>
              <p className="text-sm text-[#8b949e]">
                Our product is too general. We need to define what CLAUDE.md (the brain) should be for MVP.
                Skills are easier - we can have many and users pick what they need. But CLAUDE.md is ONE thing
                that defines how Jarvis thinks and operates.
              </p>
            </section>

            {/* The Question */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#58a6ff] mb-4">The Question</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-base font-medium text-[#e6edf3] mb-2">Generic CLAUDE.md</h3>
                  <p className="text-sm text-[#8b949e]">
                    One brain that adapts to any domain. Helps user define and achieve goals through
                    consultation, using all available skills.
                  </p>
                </div>
                <div className="bg-[#252525] rounded-lg p-4">
                  <h3 className="text-base font-medium text-[#e6edf3] mb-2">Specific CLAUDE.md</h3>
                  <p className="text-sm text-[#8b949e]">
                    Specialized brain per profession/use case. Deep understanding of workflows,
                    terminology, and patterns for that domain.
                  </p>
                </div>
              </div>
            </section>

            {/* User Types Diagram */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Our Users</h2>
              <div className="grid grid-cols-2 gap-4">
                {userProfiles.map((profile) => {
                  const Icon = profile.icon;
                  return (
                    <div
                      key={profile.name}
                      className={`bg-[#252525] rounded-lg p-4 border-l-4 ${
                        profile.type === "generic" ? "border-[#58a6ff]" : "border-[#a78bfa]"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <Icon className={`w-5 h-5 ${profile.iconColor}`} />
                        <h3 className="text-base font-medium text-[#e6edf3]">{profile.name}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          profile.type === "generic"
                            ? "bg-[#58a6ff]/20 text-[#58a6ff]"
                            : "bg-[#a78bfa]/20 text-[#a78bfa]"
                        }`}>
                          {profile.type}
                        </span>
                      </div>
                      <div className="space-y-1">
                        {profile.domains.map((domain) => (
                          <div key={domain.name} className="text-xs text-[#8b949e]">
                            <span className="text-[#6e7681]">→</span> {domain.name}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Capabilities Tab */}
        {activeTab === "capabilities" && (
          <div className="space-y-6">
            {/* Intro */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#3fb950] mb-4">What Jarvis Can Do Today</h2>
              <p className="text-sm text-[#8b949e]">
                These are the core capabilities available right now. Understanding these helps define what&apos;s possible for any CLAUDE.md we create.
              </p>
            </section>

            {/* File Operations */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-5 h-5 text-[#58a6ff]" />
                <h2 className="text-lg font-semibold text-[#58a6ff]">File Operations</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#252525] rounded-lg p-3">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Files</h3>
                  <p className="text-xs text-[#8b949e]">Read, write, update, rename, delete</p>
                </div>
                <div className="bg-[#252525] rounded-lg p-3">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-1">Folders</h3>
                  <p className="text-xs text-[#8b949e]">Create, navigate, rename, organize</p>
                </div>
              </div>
            </section>

            {/* Web & Search */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Globe className="w-5 h-5 text-[#f778ba]" />
                <h2 className="text-lg font-semibold text-[#f778ba]">Web & Search</h2>
              </div>
              <div className="bg-[#252525] rounded-lg p-3">
                <p className="text-sm text-[#8b949e]">Search the web for information, research topics, find documentation</p>
              </div>
            </section>

            {/* Bash / Terminal */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Terminal className="w-5 h-5 text-[#3fb950]" />
                <h2 className="text-lg font-semibold text-[#3fb950]">Bash / Terminal</h2>
              </div>
              <p className="text-sm text-[#8b949e] mb-3">
                Full terminal access opens endless possibilities:
              </p>
              <div className="grid grid-cols-3 gap-2">
                {["Run Python scripts", "Read file system", "Git operations", "npm/yarn commands", "Docker", "System commands"].map((item) => (
                  <div key={item} className="bg-[#252525] rounded px-3 py-2 text-xs text-[#8b949e]">
                    {item}
                  </div>
                ))}
              </div>
            </section>

            {/* Voice */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Volume2 className="w-5 h-5 text-[#a78bfa]" />
                <h2 className="text-lg font-semibold text-[#a78bfa]">Voice (TTS)</h2>
              </div>
              <div className="bg-[#252525] rounded-lg p-3">
                <p className="text-sm text-[#8b949e]">Jarvis can speak responses using text-to-speech. Voice-first interaction.</p>
              </div>
            </section>

            {/* Composio Integrations */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Plug className="w-5 h-5 text-[#f0883e]" />
                <h2 className="text-lg font-semibold text-[#f0883e]">Composio - Hundreds of Apps</h2>
              </div>
              <p className="text-sm text-[#8b949e] mb-4">
                Composio integration opens access to hundreds of applications. Already connected:
              </p>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  "Gmail",
                  "Google Calendar",
                  "Google Drive",
                  "Google Sheets",
                  "Google Analytics",
                  "Google Meet (transcripts)",
                ].map((app) => (
                  <div key={app} className="bg-[#252525] rounded px-3 py-2 text-xs text-[#e6edf3] flex items-center gap-2">
                    <span className="text-[#3fb950]">✓</span> {app}
                  </div>
                ))}
              </div>
              <p className="text-sm text-[#8b949e] mb-2">Available to connect:</p>
              <div className="grid grid-cols-4 gap-2">
                {[
                  "CRM systems",
                  "Slack",
                  "Notion",
                  "GitHub",
                  "Jira",
                  "Trello",
                  "Salesforce",
                  "And 100s more...",
                ].map((app) => (
                  <div key={app} className="bg-[#0d1117] rounded px-3 py-2 text-xs text-[#6e7681]">
                    {app}
                  </div>
                ))}
              </div>
            </section>

            {/* Summary */}
            <section className="bg-[#0d1117] border border-[#333] rounded-lg p-6">
              <h2 className="text-lg font-semibold text-[#e6edf3] mb-3">The Power</h2>
              <p className="text-sm text-[#8b949e]">
                With file ops + bash + web search + voice + Composio, Jarvis can theoretically do almost anything.
                The question isn&apos;t capability - it&apos;s how we <span className="text-[#58a6ff]">guide</span> and <span className="text-[#58a6ff]">focus</span> these capabilities through CLAUDE.md.
              </p>
            </section>
          </div>
        )}

        {/* Generic Tab */}
        {activeTab === "generic" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#58a6ff] mb-4">What is Generic?</h2>
              <p className="text-sm text-[#8b949e] mb-4">
                Two ways to think about a generic CLAUDE.md:
              </p>

              {/* Approach 1 */}
              <div className="bg-[#252525] rounded-lg p-4 mb-4">
                <h3 className="text-base font-medium text-[#e6edf3] mb-2">Approach 1: Multi-Domain User</h3>
                <p className="text-sm text-[#8b949e] mb-3">
                  User like Guy who operates across 4+ completely different domains. Jarvis adapts to each context.
                </p>
                <div className="flex gap-2 flex-wrap">
                  {userProfiles[0].domains.map((d) => (
                    <span key={d.name} className="text-xs bg-[#1e1e1e] px-2 py-1 rounded text-[#8b949e]">
                      {d.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Approach 2 */}
              <div className="bg-[#252525] rounded-lg p-4">
                <h3 className="text-base font-medium text-[#e6edf3] mb-2">Approach 2: Goal-Oriented Assistant</h3>
                <p className="text-sm text-[#8b949e] mb-3">
                  Focus on the process, not the domain:
                </p>
                <div className="space-y-2 text-sm text-[#8b949e]">
                  <div className="flex items-center gap-2">
                    <span className="text-[#3fb950]">1.</span> Help user define their goal
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#3fb950]">2.</span> Consult continuously to clarify
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#3fb950]">3.</span> Use all available skills to achieve it
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#3fb950]">4.</span> Adapt approach based on feedback
                  </div>
                </div>
              </div>
            </section>

            {/* Example User */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Example: Guy</h2>
              <div className="grid grid-cols-2 gap-4">
                {userProfiles[0].domains.map((domain) => (
                  <div key={domain.name} className="bg-[#252525] rounded-lg p-4">
                    <h3 className="text-sm font-medium text-[#58a6ff] mb-1">{domain.name}</h3>
                    <p className="text-xs text-[#8b949e]">{domain.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Specific Tab */}
        {activeTab === "specific" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <h2 className="text-xl font-semibold text-[#a78bfa] mb-4">What is Specific?</h2>
              <p className="text-sm text-[#8b949e]">
                A CLAUDE.md tailored to a profession or workflow. Deep understanding of the domain&apos;s
                terminology, patterns, and best practices.
              </p>
            </section>

            {/* Engineer */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Code className="w-5 h-5 text-[#3fb950]" />
                <h2 className="text-xl font-semibold text-[#3fb950]">Engineer</h2>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {userProfiles[1].domains.map((domain, i) => (
                  <div key={domain.name} className="flex items-center gap-2">
                    <div className="bg-[#252525] rounded-lg px-3 py-2">
                      <span className="text-sm text-[#e6edf3]">{domain.name}</span>
                    </div>
                    {i < userProfiles[1].domains.length - 1 && (
                      <span className="text-[#3fb950]">→</span>
                    )}
                  </div>
                ))}
                <span className="text-[#3fb950]">↩</span>
              </div>
              <p className="text-xs text-[#6e7681] mt-2">Cyclical workflow - iterate back through phases</p>
            </section>

            {/* Therapist */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-5 h-5 text-[#f778ba]" />
                <h2 className="text-xl font-semibold text-[#f778ba]">Therapist</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {userProfiles[2].domains.map((domain) => (
                  <div key={domain.name} className="bg-[#252525] rounded-lg p-3">
                    <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{domain.name}</h3>
                    <p className="text-xs text-[#8b949e]">{domain.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Store Manager */}
            <section className="bg-[#1e1e1e] rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Store className="w-5 h-5 text-[#a78bfa]" />
                <h2 className="text-xl font-semibold text-[#a78bfa]">Store Manager</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {userProfiles[3].domains.map((domain) => (
                  <div key={domain.name} className="bg-[#252525] rounded-lg p-3">
                    <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{domain.name}</h3>
                    <p className="text-xs text-[#8b949e]">{domain.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Key Insight */}
        <section className="bg-[#0d1117] border border-[#3fb950] rounded-lg p-6">
          <h2 className="text-lg font-semibold text-[#3fb950] mb-3">Key Insight</h2>
          <p className="text-sm text-[#8b949e] mb-4">
            It&apos;s not just about CLAUDE.md - it&apos;s about <span className="text-[#e6edf3]">what we want Jarvis to DO and BE</span>.
          </p>
          <div className="bg-[#1e1e1e] rounded-lg p-4 mb-4">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-2">The Dynamic Approach</h3>
            <p className="text-xs text-[#8b949e] mb-3">
              Multiple CLAUDE.md templates. The <span className="text-[#e6edf3]">first CLAUDE.md</span> focuses on:
            </p>
            <div className="space-y-2 text-xs text-[#8b949e]">
              <div className="flex items-center gap-2">
                <span className="text-[#3fb950]">1.</span> Give user a good first impression immediately
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#3fb950]">2.</span> Teach them what Jarvis can do
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#3fb950]">3.</span> Understand what the user needs
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#3fb950]">4.</span> Switch to the right CLAUDE.md template based on identified needs
              </div>
            </div>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Self-Updating CLAUDE.md</h3>
            <p className="text-xs text-[#8b949e]">
              Jarvis can update its own CLAUDE.md as it learns more about the user.
              Start with identification → switch to template → personalize over time.
            </p>
          </div>
        </section>

        {/* CLAUDE.md Templates */}
        <section className="bg-[#0d1117] border border-[#333] rounded-lg p-6">
          <h2 className="text-lg font-semibold text-[#e6edf3] mb-3">CLAUDE.md Templates</h2>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#f0883e]">
              <h3 className="text-sm font-medium text-[#f0883e] mb-2">Onboarding</h3>
              <p className="text-xs text-[#8b949e]">
                First contact. Identify user, teach capabilities, understand needs, route to right template.
              </p>
            </div>
            <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#58a6ff]">
              <h3 className="text-sm font-medium text-[#58a6ff] mb-2">Generic Multi-Domain</h3>
              <p className="text-xs text-[#8b949e]">
                For users like Guy with multiple unrelated domains. Goal-oriented, adaptable.
              </p>
            </div>
            <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#a78bfa]">
              <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Specific Workflows</h3>
              <p className="text-xs text-[#8b949e]">
                Engineer, Therapist, Store Manager, etc. Deep domain knowledge.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
