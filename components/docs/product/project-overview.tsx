"use client";

import { useState } from "react";
import {
  Monitor,
  Lightbulb,
  Users,
  Sparkles,
  Layers,
  Mic,
  Eye,
  FileText,
  RefreshCw,
  FolderTree,
  Calendar,
  ClipboardList,
  BookOpen,
  Search,
  Briefcase,
  GraduationCap,
  Rocket,
  CheckCircle,
  ArrowRight,
  Zap,
  Heart,
  Brain,
  Clock,
  Target,
  TrendingUp,
  Settings,
  Cpu,
  Globe,
  Star,
  Award,
  BarChart3,
  UserCheck,
  DollarSign,
  Play,
  Package,
  Compass,
} from "lucide-react";

type ViewId =
  | "overview"
  | "users"
  | "features"
  | "usecases"
  | "differentiation"
  | "onboarding"
  | "technical"
  | "future"
  | "getting-started"
  | "metrics";

// Primary user types
const primaryUsers = [
  {
    id: "knowledge-workers",
    title: "Knowledge Workers",
    icon: Briefcase,
    color: "#58a6ff",
    description: "Professionals who create, manage, and share information daily",
    needs: ["Quick document creation", "Information synthesis", "Task management"],
    painPoints: ["Context switching", "Information overload", "Tool fragmentation"],
  },
  {
    id: "researchers",
    title: "Researchers",
    icon: Search,
    color: "#a78bfa",
    description: "Academics and analysts who gather and organize knowledge",
    needs: ["Source organization", "Note synthesis", "Citation management"],
    painPoints: ["Information scattered", "Manual organization", "Lost insights"],
  },
  {
    id: "project-managers",
    title: "Project Managers",
    icon: ClipboardList,
    color: "#3fb950",
    description: "Leaders coordinating teams, timelines, and deliverables",
    needs: ["Status tracking", "Documentation", "Team communication"],
    painPoints: ["Update meetings", "Status reports", "Document maintenance"],
  },
  {
    id: "students",
    title: "Students",
    icon: GraduationCap,
    color: "#f0883e",
    description: "Learners organizing coursework, research, and study materials",
    needs: ["Note organization", "Study planning", "Research assistance"],
    painPoints: ["Information management", "Study efficiency", "Assignment tracking"],
  },
  {
    id: "entrepreneurs",
    title: "Entrepreneurs",
    icon: Rocket,
    color: "#f85149",
    description: "Founders and business owners wearing many hats",
    needs: ["Idea capture", "Business planning", "Pitch preparation"],
    painPoints: ["Time constraints", "Tool costs", "Learning curves"],
  },
];

// Key features
const keyFeatures = [
  {
    id: "conversational",
    title: "Conversational Document Creation",
    icon: FileText,
    color: "#58a6ff",
    tagline: "Talk, don't type",
    description:
      "Create documents through natural conversation. Describe what you need, and watch it materialize. No templates to learn, no formatting to master.",
    benefits: [
      "Natural language input",
      "Zero learning curve",
      "Instant results",
      "Iterative refinement",
    ],
  },
  {
    id: "living",
    title: "Living Documents",
    icon: RefreshCw,
    color: "#3fb950",
    tagline: "Documents that grow with you",
    description:
      "Your documents aren't static files - they're living artifacts that evolve. Add notes, make updates, and watch your content develop over time.",
    benefits: [
      "Continuous updates",
      "Version history",
      "Context preservation",
      "Collaborative growth",
    ],
  },
  {
    id: "organization",
    title: "Intelligent Organization",
    icon: FolderTree,
    color: "#a78bfa",
    tagline: "AI-powered structure",
    description:
      "Never lose a document again. Jarvis intelligently organizes your content, suggests connections, and surfaces relevant information when you need it.",
    benefits: [
      "Auto-categorization",
      "Smart search",
      "Related content",
      "Tag suggestions",
    ],
  },
  {
    id: "voice",
    title: "Voice-First Interaction",
    icon: Mic,
    color: "#f0883e",
    tagline: "Speak your mind",
    description:
      "Jarvis speaks back to you. Not just text-to-speech, but conversational responses designed for the ear. Like having a real assistant.",
    benefits: [
      "Natural responses",
      "Hands-free operation",
      "Accessibility",
      "Multitask friendly",
    ],
  },
  {
    id: "feedback",
    title: "Visual Feedback",
    icon: Eye,
    color: "#f85149",
    tagline: "See what's happening",
    description:
      "Watch Jarvis work. See documents being created, organization happening, and results appearing in real-time. No black box mystery.",
    benefits: [
      "Real-time preview",
      "Progress visibility",
      "Confidence building",
      "Error prevention",
    ],
  },
];

// Traditional tool comparisons
const toolComparisons = [
  {
    tool: "Notion / Obsidian",
    icon: Layers,
    color: "#58a6ff",
    whatTheyAre: "Manual organization tools with steep learning curves",
    jarvisDifference: "Jarvis organizes FOR you. No templates to set up, no databases to configure.",
    keyPoint: "You describe what you want, Jarvis builds the structure",
  },
  {
    tool: "ChatGPT / Claude Web",
    icon: Brain,
    color: "#a78bfa",
    whatTheyAre: "Chat interfaces that forget context and lose outputs",
    jarvisDifference: "Jarvis remembers everything. Your documents persist, your context carries forward.",
    keyPoint: "Conversation history + persistent documents + voice",
  },
  {
    tool: "VS Code / IDEs",
    icon: Settings,
    color: "#3fb950",
    whatTheyAre: "Developer tools with complex interfaces",
    jarvisDifference: "Jarvis is for everyone. No coding required, no technical knowledge needed.",
    keyPoint: "Natural language interface, not command interface",
  },
];

// The Jarvis Advantage
const jarvisAdvantages = [
  {
    title: "Conversational First",
    description: "Talk to create. No menus, no buttons, no learning curve.",
    icon: Mic,
  },
  {
    title: "Truly Persistent",
    description: "Your work stays organized. Context carries between sessions.",
    icon: RefreshCw,
  },
  {
    title: "Desktop Native",
    description: "Full power of your machine. Works offline. Data stays local.",
    icon: Monitor,
  },
  {
    title: "Visual & Audio",
    description: "See documents form. Hear responses. Multi-modal interaction.",
    icon: Eye,
  },
  {
    title: "Zero Configuration",
    description: "Works out of the box. No setup required. Just start talking.",
    icon: Zap,
  },
];

// Daily workflows
const dailyWorkflows = [
  {
    title: "Morning Planning",
    icon: Calendar,
    color: "#3fb950",
    scenario: "Start your day with Jarvis",
    steps: [
      "Good morning, what's on my plate today?",
      "Review yesterday's progress",
      "Set today's priorities",
      "Get personalized schedule suggestion",
    ],
    outcome: "Organized day plan in under 2 minutes",
  },
  {
    title: "Meeting Notes",
    icon: ClipboardList,
    color: "#58a6ff",
    scenario: "During or after a meeting",
    steps: [
      "Capture key points by voice",
      "Auto-extract action items",
      "Link to relevant projects",
      "Share formatted notes",
    ],
    outcome: "Structured notes with clear next steps",
  },
  {
    title: "Project Documentation",
    icon: BookOpen,
    color: "#a78bfa",
    scenario: "Document as you work",
    steps: [
      "Describe what you're building",
      "Capture decisions and rationale",
      "Generate status updates",
      "Create stakeholder summaries",
    ],
    outcome: "Always up-to-date project docs",
  },
];

// Advanced scenarios
const advancedScenarios = [
  {
    title: "Research Projects",
    icon: Search,
    color: "#f0883e",
    description: "Multi-source research synthesis",
    capabilities: [
      "Organize sources by theme",
      "Extract key insights",
      "Generate literature reviews",
      "Track citation trails",
      "Synthesize findings",
    ],
  },
  {
    title: "Business Planning",
    icon: Briefcase,
    color: "#3fb950",
    description: "From idea to execution plan",
    capabilities: [
      "Business model exploration",
      "Market analysis summaries",
      "Financial projection docs",
      "Pitch deck content",
      "Roadmap generation",
    ],
  },
  {
    title: "Learning & Education",
    icon: GraduationCap,
    color: "#a78bfa",
    description: "Personal learning assistant",
    capabilities: [
      "Study guide creation",
      "Concept explanation",
      "Practice question generation",
      "Progress tracking",
      "Knowledge gap identification",
    ],
  },
];

// Technical innovation details
const technicalInnovations = [
  {
    title: "MDX Documents",
    icon: FileText,
    color: "#58a6ff",
    description: "Not just markdown - interactive, programmable documents",
    details: [
      "React components embedded in content",
      "Dynamic data visualization",
      "Interactive code examples",
      "Real-time updates",
    ],
  },
  {
    title: "Agent Architecture",
    icon: Brain,
    color: "#a78bfa",
    description: "AI that acts, not just responds",
    details: [
      "Multi-step task execution",
      "Context-aware decisions",
      "Tool orchestration",
      "Self-verification protocols",
    ],
  },
  {
    title: "Desktop-Native Performance",
    icon: Cpu,
    color: "#3fb950",
    description: "Full power of your machine, not browser limitations",
    details: [
      "Local file system access",
      "Native OS integration",
      "Offline capabilities",
      "Privacy by default",
    ],
  },
];

// Future vision
const futureVision = {
  nearTerm: [
    "Enhanced voice recognition",
    "More document templates",
    "Collaboration features",
    "Mobile companion app",
  ],
  longTerm: [
    "Multi-agent workflows",
    "Cross-document intelligence",
    "Team workspaces",
    "Enterprise integrations",
  ],
  ultimateGoal:
    "Your personal AI assistant that knows you, grows with you, and makes knowledge work effortless.",
};

// Success metrics
const successMetrics = {
  forUsers: [
    { metric: "Time to First Document", target: "Under 5 minutes", icon: Clock },
    { metric: "Daily Active Usage", target: "30+ minutes", icon: TrendingUp },
    { metric: "Documents Created", target: "5+ per week", icon: FileText },
    { metric: "Voice Interaction Rate", target: "60%+ of sessions", icon: Mic },
  ],
  forBusiness: [
    { metric: "User Retention", target: "80%+ monthly", icon: UserCheck },
    { metric: "NPS Score", target: "50+", icon: Heart },
    { metric: "Conversion Rate", target: "15%+ trial to paid", icon: DollarSign },
    { metric: "Feature Adoption", target: "3+ features used", icon: Package },
  ],
};

export default function ProjectOverview() {
  const [activeView, setActiveView] = useState<ViewId>("overview");
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Monitor },
    { id: "users" as ViewId, label: "Users", icon: Users },
    { id: "features" as ViewId, label: "Features", icon: Sparkles },
    { id: "usecases" as ViewId, label: "Use Cases", icon: Target },
    { id: "differentiation" as ViewId, label: "Differentiation", icon: Star },
    { id: "onboarding" as ViewId, label: "Onboarding", icon: Play },
    { id: "technical" as ViewId, label: "Technical", icon: Cpu },
    { id: "future" as ViewId, label: "Future", icon: Compass },
    { id: "getting-started" as ViewId, label: "Start", icon: Rocket },
    { id: "metrics" as ViewId, label: "Metrics", icon: BarChart3 },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#58a6ff]/20 text-[#58a6ff]">
              <Monitor className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">My Jarvis Desktop</h1>
              <p className="text-sm text-[#6e7681]">Project Overview & Vision</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Product Documentation
          </div>
        </div>

        {/* Tagline Banner */}
        <div className="bg-gradient-to-r from-[#58a6ff]/10 via-[#a78bfa]/10 to-[#3fb950]/10 border border-[#58a6ff]/30 rounded-xl p-6 text-center">
          <p className="text-xl text-[#e6edf3] font-medium mb-2">
            Your Personal AI Document Assistant
          </p>
          <p className="text-sm text-[#8b949e]">
            Talk to create. Watch it organize. Let it remember.
          </p>
        </div>

        {/* View Selector */}
        <div className="flex flex-wrap gap-2 bg-[#0d1117] p-1 rounded-lg">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  activeView === view.id
                    ? "bg-[#252525] text-[#e6edf3]"
                    : "text-[#6e7681] hover:text-[#e6edf3]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {view.label}
              </button>
            );
          })}
        </div>

        {/* Overview View */}
        {activeView === "overview" && (
          <div className="space-y-6">
            {/* What Is My Jarvis Desktop */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#58a6ff]/20 flex items-center justify-center">
                  <Monitor className="w-5 h-5 text-[#58a6ff]" />
                </div>
                <h2 className="text-lg font-semibold text-[#e6edf3]">What Is My Jarvis Desktop?</h2>
              </div>
              <p className="text-[#8b949e] leading-relaxed mb-4">
                My Jarvis Desktop is a revolutionary desktop application that transforms how you interact with AI for document creation and knowledge management. Unlike web-based chatbots or complex productivity tools, Jarvis is a native desktop assistant that speaks, listens, and creates alongside you.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                  <Mic className="w-6 h-6 text-[#58a6ff] mx-auto mb-2" />
                  <p className="text-sm text-[#e6edf3]">Voice-First</p>
                  <p className="text-xs text-[#6e7681]">Speak naturally</p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                  <FileText className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                  <p className="text-sm text-[#e6edf3]">Document Native</p>
                  <p className="text-xs text-[#6e7681]">Creates real files</p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 text-center">
                  <Brain className="w-6 h-6 text-[#a78bfa] mx-auto mb-2" />
                  <p className="text-sm text-[#e6edf3]">Context Aware</p>
                  <p className="text-xs text-[#6e7681]">Remembers you</p>
                </div>
              </div>
            </section>

            {/* The Vision */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#a78bfa]/20 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-[#a78bfa]" />
                </div>
                <h2 className="text-lg font-semibold text-[#a78bfa]">The Vision</h2>
              </div>
              <div className="bg-[#a78bfa]/10 rounded-lg p-4 mb-4">
                <p className="text-[#e6edf3] italic text-center">
                  &quot;Imagine having a brilliant assistant who knows your work, anticipates your needs, and helps you think - not just execute.&quot;
                </p>
              </div>
              <p className="text-[#8b949e] leading-relaxed">
                We believe AI should feel like collaboration, not automation. Jarvis isn&apos;t about replacing human thought - it&apos;s about amplifying it. Every interaction should feel like working with a knowledgeable colleague who genuinely wants to help you succeed.
              </p>
            </section>

            {/* Core Experience: The Magic Moment */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#3fb950]/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#3fb950]" />
                </div>
                <h2 className="text-lg font-semibold text-[#3fb950]">Core Experience: The Magic Moment</h2>
              </div>
              <p className="text-[#8b949e] mb-6">
                The first time you use Jarvis, something clicks. You speak, it understands. You describe, it creates. You ask, it helps. This is the magic moment we optimize for.
              </p>

              <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Three Simple Panels</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-4 border-[#58a6ff]">
                  <h4 className="text-sm font-medium text-[#58a6ff] mb-2">Left: Conversation</h4>
                  <p className="text-xs text-[#8b949e]">
                    Your chat with Jarvis. Voice or text. Natural conversation that drives everything.
                  </p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-4 border-[#3fb950]">
                  <h4 className="text-sm font-medium text-[#3fb950] mb-2">Center: Workspace</h4>
                  <p className="text-xs text-[#8b949e]">
                    Your documents and files. Watch them form in real-time as you talk.
                  </p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-4 border-[#a78bfa]">
                  <h4 className="text-sm font-medium text-[#a78bfa] mb-2">Right: Organization</h4>
                  <p className="text-xs text-[#8b949e]">
                    Your project structure. Files, folders, and connections - automatically organized.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Users View */}
        {activeView === "users" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-[#58a6ff]" />
                <h2 className="text-lg font-semibold text-[#e6edf3]">Who Is This For?</h2>
              </div>
              <p className="text-sm text-[#6e7681] mb-6">
                Primary users who benefit most from Jarvis. Click to explore each persona.
              </p>

              <div className="space-y-4">
                {primaryUsers.map((user) => {
                  const Icon = user.icon;
                  const isSelected = selectedUser === user.id;
                  return (
                    <div
                      key={user.id}
                      onClick={() => setSelectedUser(isSelected ? null : user.id)}
                      className={`bg-[#1e1e1e] rounded-lg p-5 cursor-pointer transition-all border ${
                        isSelected ? `border-[${user.color}]` : "border-transparent hover:border-[#333]"
                      }`}
                      style={{ borderColor: isSelected ? user.color : undefined }}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="w-12 h-12 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${user.color}20` }}
                        >
                          <Icon className="w-6 h-6" style={{ color: user.color }} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base font-medium text-[#e6edf3]">{user.title}</h3>
                          <p className="text-sm text-[#6e7681]">{user.description}</p>
                        </div>
                        <ArrowRight
                          className={`w-5 h-5 transition-transform ${isSelected ? "rotate-90" : ""}`}
                          style={{ color: user.color }}
                        />
                      </div>

                      {isSelected && (
                        <div className="mt-4 pt-4 border-t border-[#333] grid grid-cols-2 gap-4">
                          <div>
                            <h4 className="text-xs font-medium text-[#3fb950] mb-2">What They Need</h4>
                            <div className="space-y-1">
                              {user.needs.map((need, i) => (
                                <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                                  <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                                  {need}
                                </div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-[#f85149] mb-2">Pain Points</h4>
                            <div className="space-y-1">
                              {user.painPoints.map((pain, i) => (
                                <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                                  <span className="text-[#f85149]">-</span>
                                  {pain}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Features View */}
        {activeView === "features" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <div className="flex items-center gap-3 mb-2">
                <Sparkles className="w-5 h-5 text-[#3fb950]" />
                <h2 className="text-lg font-semibold text-[#e6edf3]">Key Features</h2>
              </div>
              <p className="text-sm text-[#6e7681] mb-6">
                Five core capabilities that define the Jarvis experience.
              </p>

              <div className="space-y-4">
                {keyFeatures.map((feature) => {
                  const Icon = feature.icon;
                  const isSelected = selectedFeature === feature.id;
                  return (
                    <div
                      key={feature.id}
                      onClick={() => setSelectedFeature(isSelected ? null : feature.id)}
                      className={`bg-[#1e1e1e] rounded-lg p-5 cursor-pointer transition-all border-l-4`}
                      style={{ borderColor: feature.color }}
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${feature.color}20` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: feature.color }} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base font-medium text-[#e6edf3]">{feature.title}</h3>
                          <p className="text-xs text-[#6e7681] italic">{feature.tagline}</p>
                        </div>
                      </div>

                      <p className="text-sm text-[#8b949e] mb-3">{feature.description}</p>

                      {isSelected && (
                        <div className="pt-3 border-t border-[#333]">
                          <h4 className="text-xs font-medium text-[#6e7681] mb-2">Benefits:</h4>
                          <div className="flex flex-wrap gap-2">
                            {feature.benefits.map((benefit, i) => (
                              <span
                                key={i}
                                className="text-xs px-2 py-1 rounded"
                                style={{
                                  backgroundColor: `${feature.color}20`,
                                  color: feature.color,
                                }}
                              >
                                {benefit}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Use Cases View */}
        {activeView === "usecases" && (
          <div className="space-y-6">
            {/* Daily Workflows */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-5 h-5 text-[#58a6ff]" />
                <h2 className="text-lg font-semibold text-[#e6edf3]">Daily Workflows</h2>
              </div>
              <p className="text-sm text-[#6e7681] mb-6">
                Common scenarios where Jarvis shines every day.
              </p>

              <div className="grid grid-cols-3 gap-4">
                {dailyWorkflows.map((workflow) => {
                  const Icon = workflow.icon;
                  return (
                    <div
                      key={workflow.title}
                      className="bg-[#1e1e1e] rounded-lg p-5 border-t-2"
                      style={{ borderColor: workflow.color }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <Icon className="w-5 h-5" style={{ color: workflow.color }} />
                        <h3 className="text-sm font-medium text-[#e6edf3]">{workflow.title}</h3>
                      </div>
                      <p className="text-xs text-[#6e7681] italic mb-3">{workflow.scenario}</p>
                      <div className="space-y-2 mb-3">
                        {workflow.steps.map((step, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-[#8b949e]">
                            <span
                              className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                              style={{ backgroundColor: `${workflow.color}20`, color: workflow.color }}
                            >
                              {i + 1}
                            </span>
                            {step}
                          </div>
                        ))}
                      </div>
                      <div
                        className="rounded-lg p-2 text-xs text-center"
                        style={{ backgroundColor: `${workflow.color}10`, color: workflow.color }}
                      >
                        {workflow.outcome}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Advanced Scenarios */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <div className="flex items-center gap-3 mb-2">
                <Target className="w-5 h-5 text-[#a78bfa]" />
                <h2 className="text-lg font-semibold text-[#e6edf3]">Advanced Scenarios</h2>
              </div>
              <p className="text-sm text-[#6e7681] mb-6">
                Complex workflows where Jarvis truly differentiates.
              </p>

              <div className="grid grid-cols-3 gap-4">
                {advancedScenarios.map((scenario) => {
                  const Icon = scenario.icon;
                  return (
                    <div
                      key={scenario.title}
                      className="bg-[#1e1e1e] rounded-lg p-5 border"
                      style={{ borderColor: `${scenario.color}30` }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${scenario.color}20` }}
                        >
                          <Icon className="w-4 h-4" style={{ color: scenario.color }} />
                        </div>
                        <div>
                          <h3 className="text-sm font-medium text-[#e6edf3]">{scenario.title}</h3>
                          <p className="text-xs text-[#6e7681]">{scenario.description}</p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        {scenario.capabilities.map((cap, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                            <CheckCircle className="w-3 h-3" style={{ color: scenario.color }} />
                            {cap}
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

        {/* Differentiation View */}
        {activeView === "differentiation" && (
          <div className="space-y-6">
            {/* What Makes This Different */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <div className="flex items-center gap-3 mb-2">
                <Star className="w-5 h-5 text-[#f0883e]" />
                <h2 className="text-lg font-semibold text-[#e6edf3]">What Makes This Different?</h2>
              </div>
              <p className="text-sm text-[#6e7681] mb-6">
                How Jarvis compares to traditional tools.
              </p>

              <div className="space-y-4">
                {toolComparisons.map((comp) => {
                  const Icon = comp.icon;
                  return (
                    <div
                      key={comp.tool}
                      className="bg-[#1e1e1e] rounded-lg p-5"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${comp.color}20` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: comp.color }} />
                        </div>
                        <div>
                          <h3 className="text-base font-medium text-[#e6edf3]">vs {comp.tool}</h3>
                          <p className="text-xs text-[#6e7681]">{comp.whatTheyAre}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-[#f85149]/10 rounded-lg p-3">
                          <p className="text-xs text-[#f85149] font-medium mb-1">Traditional Approach</p>
                          <p className="text-xs text-[#8b949e]">{comp.whatTheyAre}</p>
                        </div>
                        <div className="bg-[#3fb950]/10 rounded-lg p-3">
                          <p className="text-xs text-[#3fb950] font-medium mb-1">Jarvis Difference</p>
                          <p className="text-xs text-[#8b949e]">{comp.jarvisDifference}</p>
                        </div>
                      </div>
                      <div
                        className="mt-3 rounded-lg p-2 text-center text-xs"
                        style={{ backgroundColor: `${comp.color}10`, color: comp.color }}
                      >
                        {comp.keyPoint}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* The Jarvis Advantage */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-5 h-5 text-[#3fb950]" />
                <h2 className="text-lg font-semibold text-[#3fb950]">The Jarvis Advantage</h2>
              </div>

              <div className="grid grid-cols-5 gap-3">
                {jarvisAdvantages.map((adv) => {
                  const Icon = adv.icon;
                  return (
                    <div
                      key={adv.title}
                      className="bg-[#1e1e1e] rounded-lg p-4 text-center"
                    >
                      <Icon className="w-6 h-6 text-[#3fb950] mx-auto mb-2" />
                      <h3 className="text-xs font-medium text-[#e6edf3] mb-1">{adv.title}</h3>
                      <p className="text-xs text-[#6e7681]">{adv.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Onboarding View */}
        {activeView === "onboarding" && (
          <div className="space-y-6">
            {/* First Launch */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#58a6ff]">
              <div className="flex items-center gap-3 mb-4">
                <Play className="w-5 h-5 text-[#58a6ff]" />
                <h2 className="text-lg font-semibold text-[#58a6ff]">The Onboarding Experience</h2>
              </div>

              <h3 className="text-sm font-medium text-[#e6edf3] mb-4">First Launch</h3>
              <div className="flex items-center justify-center gap-4 mb-6">
                {[
                  { step: 1, title: "Welcome", desc: "Jarvis introduces itself" },
                  { step: 2, title: "Voice Setup", desc: "Test microphone" },
                  { step: 3, title: "First Task", desc: "Create your first doc" },
                  { step: 4, title: "Explore", desc: "See the results" },
                  { step: 5, title: "Celebrate", desc: "You're ready!" },
                ].map((item, i, arr) => (
                  <div key={item.step} className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="w-10 h-10 rounded-full bg-[#58a6ff]/20 flex items-center justify-center mb-2">
                        <span className="text-sm font-bold text-[#58a6ff]">{item.step}</span>
                      </div>
                      <p className="text-xs font-medium text-[#e6edf3]">{item.title}</p>
                      <p className="text-xs text-[#6e7681]">{item.desc}</p>
                    </div>
                    {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-[#6e7681]" />}
                  </div>
                ))}
              </div>

              <div className="bg-[#1e1e1e] rounded-lg p-4">
                <p className="text-xs text-[#8b949e] italic text-center">
                  &quot;Hello! I&apos;m Jarvis, your personal document assistant. Let&apos;s create something together. What would you like to work on?&quot;
                </p>
              </div>
            </section>

            {/* Growing Together */}
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#a78bfa]">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-5 h-5 text-[#a78bfa]" />
                <h2 className="text-lg font-semibold text-[#a78bfa]">Growing Together</h2>
              </div>
              <p className="text-sm text-[#8b949e] mb-6">
                Jarvis learns your preferences and adapts to your workflow over time.
              </p>

              <div className="grid grid-cols-4 gap-4">
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#58a6ff]">
                  <h4 className="text-xs font-medium text-[#58a6ff] mb-2">Day 1</h4>
                  <p className="text-xs text-[#6e7681]">Basic document creation, learning your voice</p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#3fb950]">
                  <h4 className="text-xs font-medium text-[#3fb950] mb-2">Week 1</h4>
                  <p className="text-xs text-[#6e7681]">Understands your projects, suggests organization</p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#a78bfa]">
                  <h4 className="text-xs font-medium text-[#a78bfa] mb-2">Month 1</h4>
                  <p className="text-xs text-[#6e7681]">Anticipates needs, proactive suggestions</p>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-4 border-t-2 border-[#f0883e]">
                  <h4 className="text-xs font-medium text-[#f0883e] mb-2">Ongoing</h4>
                  <p className="text-xs text-[#6e7681]">Your personalized AI partner</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Technical View */}
        {activeView === "technical" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <div className="flex items-center gap-3 mb-2">
                <Cpu className="w-5 h-5 text-[#58a6ff]" />
                <h2 className="text-lg font-semibold text-[#e6edf3]">Technical Innovation</h2>
              </div>
              <p className="text-sm text-[#6e7681] mb-6">
                Hidden complexity that enables the simple experience.
              </p>

              <div className="space-y-4">
                {technicalInnovations.map((tech) => {
                  const Icon = tech.icon;
                  return (
                    <div
                      key={tech.title}
                      className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
                      style={{ borderColor: tech.color }}
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${tech.color}20` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: tech.color }} />
                        </div>
                        <div>
                          <h3 className="text-base font-medium text-[#e6edf3]">{tech.title}</h3>
                          <p className="text-xs text-[#6e7681]">{tech.description}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {tech.details.map((detail, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                            <CheckCircle className="w-3 h-3" style={{ color: tech.color }} />
                            {detail}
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

        {/* Future View */}
        {activeView === "future" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <div className="flex items-center gap-3 mb-4">
                <Compass className="w-5 h-5 text-[#a78bfa]" />
                <h2 className="text-lg font-semibold text-[#e6edf3]">Future Vision</h2>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="bg-[#1e1e1e] rounded-lg p-5">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-3">Near Term</h3>
                  <div className="space-y-2">
                    {futureVision.nearTerm.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                        <CheckCircle className="w-3 h-3 text-[#3fb950]" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-[#1e1e1e] rounded-lg p-5">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-3">Long Term</h3>
                  <div className="space-y-2">
                    {futureVision.longTerm.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#8b949e]">
                        <Target className="w-3 h-3 text-[#58a6ff]" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#a78bfa]/10 to-[#58a6ff]/10 rounded-lg p-6 text-center border border-[#a78bfa]/30">
                <Globe className="w-8 h-8 text-[#a78bfa] mx-auto mb-3" />
                <h3 className="text-sm font-medium text-[#a78bfa] mb-2">Ultimate Goal</h3>
                <p className="text-sm text-[#e6edf3] italic">{futureVision.ultimateGoal}</p>
              </div>
            </section>
          </div>
        )}

        {/* Getting Started View */}
        {activeView === "getting-started" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#3fb950]">
              <div className="flex items-center gap-3 mb-4">
                <Rocket className="w-5 h-5 text-[#3fb950]" />
                <h2 className="text-lg font-semibold text-[#3fb950]">Getting Started</h2>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-[#1e1e1e] rounded-lg p-5">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-4">Requirements</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Monitor className="w-5 h-5 text-[#58a6ff]" />
                      <div>
                        <p className="text-xs font-medium text-[#e6edf3]">Desktop Computer</p>
                        <p className="text-xs text-[#6e7681]">macOS, Windows, or Linux</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mic className="w-5 h-5 text-[#f0883e]" />
                      <div>
                        <p className="text-xs font-medium text-[#e6edf3]">Microphone</p>
                        <p className="text-xs text-[#6e7681]">For voice interaction</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-[#a78bfa]" />
                      <div>
                        <p className="text-xs font-medium text-[#e6edf3]">Internet Connection</p>
                        <p className="text-xs text-[#6e7681]">For AI capabilities</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#1e1e1e] rounded-lg p-5">
                  <h3 className="text-sm font-medium text-[#e6edf3] mb-4">First Steps</h3>
                  <div className="space-y-3">
                    {[
                      "Download and install Jarvis",
                      "Grant microphone permissions",
                      "Complete the welcome walkthrough",
                      "Create your first document",
                      "Explore voice commands",
                    ].map((step, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <span className="w-5 h-5 rounded-full bg-[#3fb950]/20 flex items-center justify-center text-xs font-bold text-[#3fb950]">
                          {i + 1}
                        </span>
                        <p className="text-xs text-[#8b949e]">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Metrics View */}
        {activeView === "metrics" && (
          <div className="space-y-6">
            <section className="bg-[#0d1117] rounded-xl p-6 border border-[#333]">
              <div className="flex items-center gap-3 mb-4">
                <BarChart3 className="w-5 h-5 text-[#58a6ff]" />
                <h2 className="text-lg font-semibold text-[#e6edf3]">Success Metrics</h2>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* For Users */}
                <div className="bg-[#1e1e1e] rounded-lg p-5">
                  <h3 className="text-sm font-medium text-[#3fb950] mb-4">For Users</h3>
                  <div className="space-y-3">
                    {successMetrics.forUsers.map((metric) => {
                      const Icon = metric.icon;
                      return (
                        <div key={metric.metric} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Icon className="w-4 h-4 text-[#3fb950]" />
                            <span className="text-xs text-[#e6edf3]">{metric.metric}</span>
                          </div>
                          <span className="text-xs text-[#3fb950] bg-[#3fb950]/10 px-2 py-1 rounded">
                            {metric.target}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* For Business */}
                <div className="bg-[#1e1e1e] rounded-lg p-5">
                  <h3 className="text-sm font-medium text-[#58a6ff] mb-4">For Business</h3>
                  <div className="space-y-3">
                    {successMetrics.forBusiness.map((metric) => {
                      const Icon = metric.icon;
                      return (
                        <div key={metric.metric} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Icon className="w-4 h-4 text-[#58a6ff]" />
                            <span className="text-xs text-[#e6edf3]">{metric.metric}</span>
                          </div>
                          <span className="text-xs text-[#58a6ff] bg-[#58a6ff]/10 px-2 py-1 rounded">
                            {metric.target}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
