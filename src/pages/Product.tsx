"use client";

import { useState } from "react";
import {
  Network,
  Target,
  Users,
  Sparkles,
  Lightbulb,
  TrendingUp,
  Calendar,
  Shield,
  Link2,
  Award,
  MessageSquare,
  Smartphone,
  Linkedin,
  Facebook,
  Mail,
  Database,
  Tag,
  Zap,
  BarChart3,
  Trophy,
  Share2,
  Bitcoin,
  MapPin,
  Ticket,
  UsersRound,
  Handshake,
  Rocket,
  Briefcase,
  Search,
  Building2,
  PiggyBank,
  Globe,
  CheckCircle2,
  ArrowRight,
  Eye,
  EyeOff,
  Trash2,
  Scale,
  Lock,
} from "lucide-react";

type ViewId =
  | "overview"
  | "problem"
  | "solution"
  | "how-it-works"
  | "features"
  | "use-cases"
  | "integrations"
  | "privacy";

// Problem cards
const problemCards = [
  {
    id: "fragmented",
    title: "Fragmented Networks",
    icon: Network,
    color: "#f85149",
    description: "Professionals have thousands of contacts scattered across phone, LinkedIn, WhatsApp, and email, with no unified view of their complete network.",
  },
  {
    id: "collection",
    title: "Collection vs. Activation",
    icon: Database,
    color: "#f0883e",
    description: "Current platforms focus on collecting contacts rather than activating them, resulting in dormant relationships with untapped potential.",
  },
  {
    id: "missed",
    title: "Missed Opportunities",
    icon: TrendingUp,
    color: "#a78bfa",
    description: "Opportunities are lost because people don't know who in their network can help them reach specific goals, leaving valuable connections unused.",
  },
];

// Solution features
const solutionFeatures = [
  {
    id: "mapping",
    title: "Unified Network Mapping",
    icon: Network,
    color: "#7c3aed",
    description: "Connects your phone, LinkedIn, WhatsApp, and more to create a complete view of your professional relationships.",
  },
  {
    id: "goals",
    title: "Goal-Oriented Intelligence",
    icon: Target,
    color: "#7c3aed",
    description: "Align your network with specific professional goals, from fundraising to hiring to finding clients.",
  },
  {
    id: "ai",
    title: "AI-Powered Recommendations",
    icon: Sparkles,
    color: "#7c3aed",
    description: "Surfaces the hidden potential in your network with smart suggestions and warm introduction paths.",
  },
  {
    id: "outcomes",
    title: "Measurable Outcomes",
    icon: BarChart3,
    color: "#7c3aed",
    description: "Track your networking success with tangible metrics and celebrate when connections lead to opportunities.",
  },
];

// The SoCap Flow steps
const flowSteps = [
  {
    step: 1,
    title: "Import & Map",
    icon: Link2,
    description: "Connect your contacts from phone, LinkedIn, and other sources to build your network map",
  },
  {
    step: 2,
    title: "Tag People",
    icon: Tag,
    description: "Rate relationship strength and categorize your meaningful connections",
  },
  {
    step: 3,
    title: "Set Goals",
    icon: Target,
    description: "Define what you want to achieve - fundraising, hiring, finding clients, and more",
  },
  {
    step: 4,
    title: "AI Suggestions",
    icon: Sparkles,
    description: "Receive smart recommendations for people, intros, and events aligned with your goals",
  },
  {
    step: 5,
    title: "Track Success",
    icon: TrendingUp,
    description: "Monitor your progress, celebrate milestones, and continuously grow your network value",
  },
];

// Main features
const mainFeatures = [
  {
    id: "network-mapping",
    title: "Network Mapping",
    subtitle: "Multi-Source Data Import",
    icon: Network,
    color: "#7c3aed",
    dataSources: [
      { name: "Phone Contacts", icon: Smartphone },
      { name: "LinkedIn CSV", icon: Linkedin },
      { name: "Facebook JSON", icon: Facebook },
      { name: "WhatsApp Groups", icon: MessageSquare },
      { name: "Calendar & Email", icon: Calendar },
    ],
    enrichment: [
      { title: "Domain Lookup", description: "Automatically identifies professional context from email domains (e.g., @stripe.com → Fintech)." },
      { title: "User Tagging", description: "Tag contacts by industry, role, and connection depth for smarter organization." },
      { title: "API Enrichment", description: "Optional integrations with professional databases for deeper insights." },
    ],
    highlight: "Interactive Relationship Map",
    highlightDesc: "Visualize your network as an interactive graph showing connection strengths, overlapping circles, and potential introduction paths.",
    privacy: "100% Privacy-First: You own your data. Full control over what's imported and shared. No message reading or scraping.",
  },
  {
    id: "goal-dashboard",
    title: "Multi-Goal Dashboard",
    subtitle: "Goal Flexibility & Progress Tracking",
    icon: Target,
    color: "#7c3aed",
    capabilities: [
      "Create and manage multiple professional goals simultaneously",
      "Visual milestone indicators with clear path to achievement",
      "Dedicated AI feed per goal with personalized recommendations",
      "Pause and resume goals as priorities shift",
      "Reprioritize goals with drag-and-drop simplicity",
    ],
    exampleGoals: ["Raise funding", "Hire developers", "Find partners", "Find new clients"],
    milestones: ["Prep materials", "Identify investors", "First meetings", "Due diligence", "Close round"],
  },
  {
    id: "opportunity-engine",
    title: "Opportunity Engine",
    subtitle: "AI-powered recommendations",
    icon: Zap,
    color: "#06b6d4",
    capabilities: [
      { title: "Goal-Driven Matching", description: "Intelligently matches your specific goals with the right people in your extended network." },
      { title: "Intelligent Network Pathing", description: "Analyzes second-degree connections to identify optimal introduction paths through trusted intermediaries." },
      { title: "Event & Community Suggestions", description: "Curates personalized recommendations for events and communities aligned with your goals." },
      { title: "Ready-to-Send Messages", description: "Generates personalized outreach templates with relevant context and shared interests." },
    ],
    techTags: ["Neural Embeddings", "Semantic Matching", "Behavioral Analytics"],
  },
  {
    id: "events",
    title: "Events Integration",
    subtitle: "Smart Event Networking",
    icon: Calendar,
    color: "#7c3aed",
    capabilities: [
      { title: "Personalized Event Recommendations", icon: MapPin, description: "Identifies the most relevant events based on your goals, industries, and past networking success." },
      { title: "Seamless Ticket Purchase", icon: Ticket, description: "Buy tickets directly through SoCap, earning Social Capital Points with each booking." },
      { title: "Event Mode", icon: UsersRound, description: "Activates at events to highlight valuable potential connections and prepare talking points." },
      { title: "Organizer Integration", icon: Handshake, description: "Event organizers can adopt SoCap as their official networking tool." },
    ],
  },
  {
    id: "gamification",
    title: "Gamification & Success Tracking",
    subtitle: "Making networking meaningful and motivating",
    icon: Trophy,
    color: "#7c3aed",
    elements: [
      { title: "Celebrate Every Step", icon: Award, description: "Recognition for every networking milestone: first introduction, successful meeting, and goal achievement." },
      { title: "Social Capital Points", icon: Sparkles, description: "Earn points for building meaningful relationships and helping others connect." },
      { title: "Digital Badges", icon: Award, description: "Collect achievement badges for different networking styles and outcomes." },
      { title: "Shareable Wins", icon: Share2, description: "Share your networking milestones with your community." },
      { title: "Future: SoCap Token", icon: Bitcoin, description: "Earn crypto tokens for positive introductions and valuable networking contributions." },
    ],
    progressSteps: ["First Connection", "Initial Meeting", "Follow-up", "Relationship", "Goal Achieved"],
  },
];

// Use cases
const useCases = [
  {
    persona: "Founders & Entrepreneurs",
    icon: Rocket,
    color: "#7c3aed",
    goals: ["Raise capital", "Find advisors & mentors", "Hire key talent"],
    value: ["AI-matched introductions to investors", "Goal progress tracking with milestones", "Warm paths to expert talent"],
  },
  {
    persona: "Freelancers & Consultants",
    icon: Briefcase,
    color: "#7c3aed",
    goals: ["Find new clients", "Build partner network", "Access industry communities"],
    value: ["Suggests warm leads from extended network", "Identifies relevant events and opportunities", "Creates value-based outreach templates"],
  },
  {
    persona: "Recruiters & HR Leaders",
    icon: Users,
    color: "#7c3aed",
    goals: ["Source candidates faster", "Build talent pipeline", "Reduce time-to-hire"],
    value: ["Unlocks warm introductions through shared networks", "Identifies high-probability candidates", "Tracks relationship progress with prospects"],
  },
  {
    persona: "Investors & VCs",
    icon: PiggyBank,
    color: "#7c3aed",
    goals: ["Discover promising startups", "Strengthen portfolio support", "Expand LP relationships"],
    value: ["Matches portfolios with relevant founders", "Creates cross-portfolio connection opportunities", "Surfaces warm paths to new investment leads"],
  },
  {
    persona: "Accelerators & Ecosystems",
    icon: Building2,
    color: "#7c3aed",
    goals: ["Build stronger alumni networks", "Create more founder connections", "Demonstrate network value"],
    value: ["Cohort-wide networking insights", "Success tracking metrics for programs", "Value proof for prospective members"],
  },
  {
    persona: "Business Owners & C-Level",
    icon: Search,
    color: "#7c3aed",
    goals: ["Find trusted experts & partners", "Secure strategic relationships", "Access decision-makers"],
    value: ["AI finds vetted professionals through network", "Uncovers hidden relationship paths", "Creates credibility through shared connections"],
  },
  {
    persona: "Community Builders",
    icon: Globe,
    color: "#7c3aed",
    goals: ["Enhance member engagement", "Create valuable connections", "Measure community ROI"],
    value: ["Smart member matching algorithms", "Event attendance optimization", "Tracks introduction success rates"],
  },
];

// Integrations
const integrations = {
  contacts: [
    { name: "Phone Contacts", icon: Smartphone },
    { name: "LinkedIn CSV Import", icon: Linkedin },
    { name: "Facebook JSON Export", icon: Facebook },
    { name: "WhatsApp Group CSV", icon: MessageSquare },
  ],
  communication: [
    { name: "Email Metadata (Optional)", icon: Mail },
    { name: "Calendar Sync (Optional)", icon: Calendar },
    { name: "Meeting Notes", icon: Database },
  ],
  events: [
    { name: "Eventbrite", icon: Calendar },
    { name: "Meetup", icon: Users },
    { name: "Hopin", icon: Globe },
    { name: "Conference Apps", icon: Smartphone },
  ],
  future: [
    { name: "OpenAI / BGE-M3 Embeddings", icon: Sparkles },
    { name: "HubSpot CRM (Coming Soon)", icon: Database },
    { name: "Notion (Coming Soon)", icon: Database },
    { name: "Salesforce (Future)", icon: Building2 },
  ],
};

// Privacy features
const privacyFeatures = [
  { title: "Full Transparency", icon: Eye, description: "Users control every data source connected to SoCap. Clear visibility into what data is used." },
  { title: "No Message Reading", icon: EyeOff, description: "We never read or scrape your messages. Data is processed via explicit user uploads only." },
  { title: "User Data Control", icon: Shield, description: "You decide what to import, share, or keep private. Granular privacy settings." },
  { title: "Delete & Review Options", icon: Trash2, description: "\"Delete my data\" and \"Review imported data\" options built in from the start." },
  { title: "GDPR & CCPA Compliant", icon: Scale, description: "Built to meet the highest global data protection standards." },
  { title: "Enterprise-Grade Security", icon: Lock, description: "End-to-end encryption, secure data storage, and regular security audits." },
];

export default function ProductPage() {
  const [activeView, setActiveView] = useState<ViewId>("overview");
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);

  const views = [
    { id: "overview" as ViewId, label: "Overview", icon: Lightbulb },
    { id: "problem" as ViewId, label: "Problem", icon: Network },
    { id: "solution" as ViewId, label: "Solution", icon: Sparkles },
    { id: "how-it-works" as ViewId, label: "How It Works", icon: ArrowRight },
    { id: "features" as ViewId, label: "Features", icon: Zap },
    { id: "use-cases" as ViewId, label: "Use Cases", icon: Users },
    { id: "integrations" as ViewId, label: "Integrations", icon: Link2 },
    { id: "privacy" as ViewId, label: "Privacy", icon: Shield },
  ];

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#7c3aed]/20 text-[#7c3aed]">
              <Network className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">SoCap</h1>
              <p className="text-sm text-[#6e7681]">From Network to Net Worth</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Product Requirements
          </div>
        </div>

        {/* Tagline Banner */}
        <div className="bg-gradient-to-r from-[#7c3aed]/20 via-[#06b6d4]/10 to-[#7c3aed]/20 rounded-xl p-6 text-center border border-[#7c3aed]/30">
          <p className="text-xl text-[#e6edf3] font-medium mb-2">
            The World's First Social Capital Intelligence App
          </p>
          <p className="text-sm text-[#8b949e]">
            Transform your connections into opportunities • Intelligent Relationship Mapping
          </p>
          <p className="text-xs text-[#7c3aed] mt-2 italic">
            Like a personal networking coach, powered by AI
          </p>
        </div>

        {/* View Selector */}
        <div className="flex flex-wrap gap-2 bg-[#1a1a1a] p-1 rounded-lg">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  activeView === view.id
                    ? "bg-[#7c3aed]/20 text-[#7c3aed]"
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
            {/* What Is SoCap */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#7c3aed]/20 flex items-center justify-center">
                  <Network className="w-5 h-5 text-[#7c3aed]" />
                </div>
                <h2 className="text-lg font-semibold text-[#e6edf3]">What Is SoCap?</h2>
              </div>
              <p className="text-[#8b949e] leading-relaxed mb-4">
                SoCap is the world's first Social Capital Intelligence App that maps your existing network across multiple platforms, helps define and pursue goals, and turns dormant connections into real opportunities.
              </p>
              <div className="grid grid-cols-4 gap-4">
                {solutionFeatures.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div key={feature.id} className="bg-[#161616] rounded-lg p-4 text-center">
                      <Icon className="w-6 h-6 text-[#7c3aed] mx-auto mb-2" />
                      <p className="text-sm text-[#e6edf3] font-medium">{feature.title}</p>
                      <p className="text-xs text-[#6e7681] mt-1">{feature.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Quick Stats */}
            <section className="grid grid-cols-3 gap-4">
              <div className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#f85149]">
                <h3 className="text-sm font-medium text-[#f85149] mb-2">The Problem</h3>
                <p className="text-2xl font-bold text-[#e6edf3]">Fragmented Networks</p>
                <p className="text-xs text-[#6e7681] mt-1">Contacts scattered across platforms</p>
              </div>
              <div className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#7c3aed]">
                <h3 className="text-sm font-medium text-[#7c3aed] mb-2">The Solution</h3>
                <p className="text-2xl font-bold text-[#e6edf3]">Unified Intelligence</p>
                <p className="text-xs text-[#6e7681] mt-1">One view of your entire network</p>
              </div>
              <div className="bg-[#1e1e1e] rounded-xl p-6 border-l-4 border-[#3fb950]">
                <h3 className="text-sm font-medium text-[#3fb950] mb-2">The Outcome</h3>
                <p className="text-2xl font-bold text-[#e6edf3]">Real Opportunities</p>
                <p className="text-xs text-[#6e7681] mt-1">Connections become achievements</p>
              </div>
            </section>

            {/* The Flow */}
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#7c3aed]/20 flex items-center justify-center">
                  <ArrowRight className="w-5 h-5 text-[#7c3aed]" />
                </div>
                <h2 className="text-lg font-semibold text-[#e6edf3]">The SoCap Flow</h2>
              </div>
              <div className="flex items-center justify-between">
                {flowSteps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.step} className="flex items-center">
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full bg-[#7c3aed] flex items-center justify-center mb-2 mx-auto">
                          <span className="text-lg font-bold text-white">{step.step}</span>
                        </div>
                        <Icon className="w-5 h-5 text-[#7c3aed] mx-auto mb-1" />
                        <p className="text-sm font-medium text-[#e6edf3]">{step.title}</p>
                        <p className="text-xs text-[#6e7681] max-w-[120px]">{step.description}</p>
                      </div>
                      {i < flowSteps.length - 1 && (
                        <ArrowRight className="w-6 h-6 text-[#6e7681] mx-4" />
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Problem View */}
        {activeView === "problem" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <Network className="w-5 h-5 text-[#f85149]" />
                <h2 className="text-lg font-semibold text-[#e6edf3]">The Networking Gap</h2>
              </div>
              <p className="text-sm text-[#6e7681] mb-6">
                Why professionals struggle to leverage their networks effectively
              </p>

              <div className="grid grid-cols-3 gap-6">
                {problemCards.map((problem) => {
                  const Icon = problem.icon;
                  return (
                    <div
                      key={problem.id}
                      className="bg-[#161616] rounded-lg p-6 border-t-4"
                      style={{ borderColor: problem.color }}
                    >
                      <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${problem.color}20` }}>
                        <Icon className="w-6 h-6" style={{ color: problem.color }} />
                      </div>
                      <h3 className="text-base font-medium text-[#e6edf3] mb-2">{problem.title}</h3>
                      <p className="text-sm text-[#8b949e]">{problem.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Impact */}
            <section className="bg-gradient-to-r from-[#f85149]/10 to-[#f0883e]/10 rounded-xl p-6 border border-[#f85149]/30">
              <div className="text-center">
                <h3 className="text-lg font-medium text-[#f85149] mb-2">The Result?</h3>
                <p className="text-[#e6edf3]">
                  Valuable relationships go dormant. Opportunities pass by unnoticed.
                  Your network's true potential remains untapped.
                </p>
              </div>
            </section>
          </div>
        )}

        {/* Solution View */}
        {activeView === "solution" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-5 h-5 text-[#7c3aed]" />
                <h2 className="text-lg font-semibold text-[#e6edf3]">What Is SoCap</h2>
              </div>

              <div className="bg-[#7c3aed]/10 border border-[#7c3aed]/30 rounded-lg p-4 mb-6">
                <span className="text-xs bg-[#7c3aed] text-white px-2 py-1 rounded-full">World's First</span>
                <p className="text-[#e6edf3] mt-2">
                  Social Capital Intelligence App that maps your existing network across multiple platforms,
                  helps define and pursue goals, and turns dormant connections into real opportunities.
                </p>
              </div>

              <p className="text-[#7c3aed] italic mb-6 text-center">Like a personal networking coach, powered by AI</p>

              <div className="grid grid-cols-2 gap-4">
                {solutionFeatures.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div key={feature.id} className="bg-[#161616] rounded-lg p-5 border-l-4 border-[#7c3aed]">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-[#7c3aed]/20 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-[#7c3aed]" />
                        </div>
                        <h3 className="text-base font-medium text-[#e6edf3]">{feature.title}</h3>
                      </div>
                      <p className="text-sm text-[#8b949e]">{feature.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* How It Works View */}
        {activeView === "how-it-works" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <ArrowRight className="w-5 h-5 text-[#7c3aed]" />
                <h2 className="text-lg font-semibold text-[#e6edf3]">The SoCap Flow</h2>
              </div>
              <p className="text-sm text-[#6e7681] mb-8">
                A simple 5-step process that transforms your network into opportunities
              </p>

              <div className="space-y-6">
                {flowSteps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.step} className="flex items-start gap-6">
                      <div className="w-14 h-14 rounded-full bg-[#7c3aed] flex items-center justify-center flex-shrink-0">
                        <span className="text-xl font-bold text-white">{step.step}</span>
                      </div>
                      <div className="flex-1 bg-[#161616] rounded-lg p-5">
                        <div className="flex items-center gap-3 mb-2">
                          <Icon className="w-5 h-5 text-[#7c3aed]" />
                          <h3 className="text-base font-medium text-[#e6edf3]">{step.title}</h3>
                        </div>
                        <p className="text-sm text-[#8b949e]">{step.description}</p>
                      </div>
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
            {/* Feature Selector */}
            <div className="flex gap-2">
              {mainFeatures.map((feature) => {
                const Icon = feature.icon;
                const isSelected = selectedFeature === feature.id || (!selectedFeature && feature.id === "network-mapping");
                return (
                  <button
                    key={feature.id}
                    onClick={() => setSelectedFeature(feature.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
                      isSelected
                        ? "bg-[#7c3aed]/20 text-[#7c3aed] border border-[#7c3aed]/50"
                        : "bg-[#1e1e1e] text-[#6e7681] hover:text-[#e6edf3]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {feature.title}
                  </button>
                );
              })}
            </div>

            {/* Feature #1: Network Mapping */}
            {(selectedFeature === "network-mapping" || !selectedFeature) && (
              <section className="bg-[#1e1e1e] rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Network className="w-5 h-5 text-[#7c3aed]" />
                  <div>
                    <h2 className="text-lg font-semibold text-[#e6edf3]">Feature #1 – Network Mapping</h2>
                    <p className="text-xs text-[#6e7681]">Multi-Source Data Import</p>
                  </div>
                </div>

                {/* Data Sources */}
                <div className="grid grid-cols-5 gap-3 mb-6">
                  {mainFeatures[0].dataSources.map((source) => {
                    const Icon = source.icon;
                    return (
                      <div key={source.name} className="bg-[#161616] rounded-lg p-4 text-center">
                        <div className="w-12 h-12 rounded-full bg-[#7c3aed]/10 flex items-center justify-center mx-auto mb-2">
                          <Icon className="w-6 h-6 text-[#7c3aed]" />
                        </div>
                        <p className="text-xs text-[#8b949e]">{source.name}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Enrichment */}
                <h3 className="text-sm font-medium text-[#e6edf3] mb-3">Intelligent Data Enrichment</h3>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {mainFeatures[0].enrichment.map((item) => (
                    <div key={item.title} className="bg-[#161616] rounded-lg p-4 border-l-4 border-[#7c3aed]">
                      <h4 className="text-sm font-medium text-[#7c3aed] mb-1">{item.title}</h4>
                      <p className="text-xs text-[#8b949e]">{item.description}</p>
                    </div>
                  ))}
                </div>

                {/* Highlight */}
                <div className="bg-[#7c3aed]/10 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Network className="w-5 h-5 text-[#7c3aed]" />
                    <h4 className="text-base font-medium text-[#7c3aed]">{mainFeatures[0].highlight}</h4>
                  </div>
                  <p className="text-sm text-[#8b949e]">{mainFeatures[0].highlightDesc}</p>
                </div>

                {/* Privacy */}
                <div className="bg-[#1a1a3e] rounded-lg p-4 flex items-center gap-3">
                  <Shield className="w-6 h-6 text-[#7c3aed]" />
                  <p className="text-sm text-[#8b949e]">{mainFeatures[0].privacy}</p>
                </div>
              </section>
            )}

            {/* Feature #2: Goal Dashboard */}
            {selectedFeature === "goal-dashboard" && (
              <section className="bg-[#1e1e1e] rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-5 h-5 text-[#7c3aed]" />
                  <div>
                    <h2 className="text-lg font-semibold text-[#e6edf3]">Feature #2 – Multi-Goal Dashboard</h2>
                    <p className="text-xs text-[#6e7681]">Goal Flexibility & Progress Tracking</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="text-sm font-medium text-[#e6edf3] mb-3">Capabilities</h3>
                    <div className="space-y-2">
                      {mainFeatures[1].capabilities.map((cap, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-[#8b949e]">
                          <CheckCircle2 className="w-4 h-4 text-[#7c3aed]" />
                          {cap}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-[#161616] rounded-lg p-4">
                    <h3 className="text-sm font-medium text-[#e6edf3] mb-3">My Goals</h3>
                    <div className="space-y-2">
                      {mainFeatures[1].exampleGoals.map((goal, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-[#8b949e] bg-[#1e1e1e] rounded px-3 py-2">
                          <Target className="w-4 h-4 text-[#7c3aed]" />
                          {goal}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Progress milestones */}
                <div className="bg-[#7c3aed]/10 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#7c3aed] mb-3">Progress to Goal</h3>
                  <div className="flex justify-between">
                    {mainFeatures[1].milestones.map((milestone, i) => (
                      <div key={i} className="text-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 ${i < 2 ? 'bg-[#7c3aed]' : 'bg-[#333]'}`}>
                          {i < 2 ? <CheckCircle2 className="w-4 h-4 text-white" /> : <span className="text-xs text-[#6e7681]">{i + 1}</span>}
                        </div>
                        <p className="text-xs text-[#8b949e]">{milestone}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Feature #3: Opportunity Engine */}
            {selectedFeature === "opportunity-engine" && (
              <section className="bg-[#1e1e1e] rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="w-5 h-5 text-[#06b6d4]" />
                  <div>
                    <h2 className="text-lg font-semibold text-[#e6edf3]">Feature #3 – Opportunity Engine</h2>
                    <p className="text-xs text-[#6e7681]">AI-powered recommendations that transform connections into opportunities</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {mainFeatures[2].capabilities.map((cap) => (
                    <div key={cap.title} className="bg-[#161616] rounded-lg p-5 border-l-4 border-[#06b6d4]">
                      <h4 className="text-sm font-medium text-[#06b6d4] mb-2">{cap.title}</h4>
                      <p className="text-xs text-[#8b949e]">{cap.description}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-[#06b6d4]/10 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#06b6d4] mb-2">Context-Aware AI Technology</h4>
                  <p className="text-xs text-[#8b949e] mb-3">
                    Our proprietary algorithm combines embeddings and behavioral data to understand the true context of relationships.
                  </p>
                  <div className="flex gap-2">
                    {mainFeatures[2].techTags.map((tag) => (
                      <span key={tag} className="text-xs bg-[#06b6d4]/20 text-[#06b6d4] px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Feature #4: Events */}
            {selectedFeature === "events" && (
              <section className="bg-[#1e1e1e] rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-5 h-5 text-[#7c3aed]" />
                  <div>
                    <h2 className="text-lg font-semibold text-[#e6edf3]">Feature #4 – Events Integration</h2>
                    <p className="text-xs text-[#6e7681]">Smart event networking</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {mainFeatures[3].capabilities.map((cap) => {
                    const Icon = cap.icon;
                    return (
                      <div key={cap.title} className="bg-[#161616] rounded-lg p-5">
                        <div className="w-10 h-10 rounded-lg bg-[#7c3aed]/20 flex items-center justify-center mb-3">
                          <Icon className="w-5 h-5 text-[#7c3aed]" />
                        </div>
                        <h4 className="text-sm font-medium text-[#e6edf3] mb-2">{cap.title}</h4>
                        <p className="text-xs text-[#8b949e]">{cap.description}</p>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Feature #5: Gamification */}
            {selectedFeature === "gamification" && (
              <section className="bg-[#1e1e1e] rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Trophy className="w-5 h-5 text-[#7c3aed]" />
                  <div>
                    <h2 className="text-lg font-semibold text-[#e6edf3]">Feature #5 – Gamification & Success Tracking</h2>
                    <p className="text-xs text-[#6e7681]">Making networking meaningful, measurable, and motivating</p>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-3 mb-6">
                  {mainFeatures[4].elements.map((el) => {
                    const Icon = el.icon;
                    return (
                      <div key={el.title} className="bg-[#161616] rounded-lg p-4 text-center">
                        <Icon className="w-6 h-6 text-[#7c3aed] mx-auto mb-2" />
                        <h4 className="text-xs font-medium text-[#e6edf3] mb-1">{el.title}</h4>
                        <p className="text-xs text-[#6e7681]">{el.description}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-[#7c3aed]/10 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-[#7c3aed] mb-3 text-center">Visual Progress Journey</h4>
                  <div className="flex justify-between items-center">
                    {mainFeatures[4].progressSteps.map((step, i) => (
                      <div key={i} className="text-center flex-1">
                        <div className="w-10 h-10 rounded-full bg-[#7c3aed] flex items-center justify-center mx-auto mb-1">
                          {i === 0 && <Network className="w-4 h-4 text-white" />}
                          {i === 1 && <Calendar className="w-4 h-4 text-white" />}
                          {i === 2 && <MessageSquare className="w-4 h-4 text-white" />}
                          {i === 3 && <Users className="w-4 h-4 text-white" />}
                          {i === 4 && <Trophy className="w-4 h-4 text-white" />}
                        </div>
                        <p className="text-xs text-[#8b949e]">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </div>
        )}

        {/* Use Cases View */}
        {activeView === "use-cases" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-[#7c3aed]" />
                <h2 className="text-lg font-semibold text-[#e6edf3]">Use Cases (Expanded)</h2>
              </div>
              <p className="text-sm text-[#6e7681] mb-6">
                SoCap empowers professionals and organizations across all levels with personalized networking intelligence.
              </p>

              <div className="space-y-4">
                {useCases.map((useCase) => {
                  const Icon = useCase.icon;
                  return (
                    <div key={useCase.persona} className="bg-[#161616] rounded-lg p-5">
                      <div className="grid grid-cols-3 gap-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-[#7c3aed]/20 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-[#7c3aed]" />
                          </div>
                          <span className="text-sm font-medium text-[#7c3aed]">{useCase.persona}</span>
                        </div>
                        <div>
                          <p className="text-xs text-[#6e7681] mb-2">Goals</p>
                          <div className="space-y-1">
                            {useCase.goals.map((goal, i) => (
                              <p key={i} className="text-xs text-[#8b949e]">• {goal}</p>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-[#6e7681] mb-2">SoCap Value</p>
                          <div className="space-y-1">
                            {useCase.value.map((v, i) => (
                              <div key={i} className="flex items-center gap-1 text-xs text-[#8b949e]">
                                <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                                {v}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Integrations View */}
        {activeView === "integrations" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <Link2 className="w-5 h-5 text-[#7c3aed]" />
                <h2 className="text-lg font-semibold text-[#e6edf3]">Integrations</h2>
              </div>
              <p className="text-sm text-[#6e7681] mb-6">
                Seamlessly connect your data sources and platforms
              </p>

              <div className="space-y-6">
                {/* Contact Sources */}
                <div className="bg-[#161616] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#7c3aed] mb-3">Contact Sources</h3>
                  <div className="flex gap-3">
                    {integrations.contacts.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.name} className="bg-[#1e1e1e] rounded-lg px-3 py-2 flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#7c3aed]" />
                          <span className="text-xs text-[#8b949e]">{item.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Communication */}
                <div className="bg-[#161616] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#7c3aed] mb-3">Communication & Calendar</h3>
                  <div className="flex gap-3">
                    {integrations.communication.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.name} className="bg-[#1e1e1e] rounded-lg px-3 py-2 flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#7c3aed]" />
                          <span className="text-xs text-[#8b949e]">{item.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Events */}
                <div className="bg-[#161616] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#7c3aed] mb-3">Event Platforms</h3>
                  <div className="flex gap-3">
                    {integrations.events.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.name} className="bg-[#1e1e1e] rounded-lg px-3 py-2 flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#7c3aed]" />
                          <span className="text-xs text-[#8b949e]">{item.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Future */}
                <div className="bg-[#161616] rounded-lg p-4">
                  <h3 className="text-sm font-medium text-[#06b6d4] mb-3">AI & Future Integrations</h3>
                  <div className="flex gap-3">
                    {integrations.future.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.name} className="bg-[#1e1e1e] rounded-lg px-3 py-2 flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#06b6d4]" />
                          <span className="text-xs text-[#8b949e]">{item.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="bg-[#7c3aed]/10 rounded-lg p-4 mt-6 flex items-center gap-3">
                <Lock className="w-5 h-5 text-[#7c3aed]" />
                <p className="text-sm text-[#8b949e]">
                  <strong className="text-[#7c3aed]">Privacy-First Integration:</strong> All data sources connect with user permission and control. No unauthorized data access or scraping.
                </p>
              </div>
            </section>
          </div>
        )}

        {/* Privacy View */}
        {activeView === "privacy" && (
          <div className="space-y-6">
            <section className="bg-[#1e1e1e] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-5 h-5 text-[#7c3aed]" />
                <div>
                  <h2 className="text-lg font-semibold text-[#e6edf3]">Privacy & Security</h2>
                  <p className="text-xs text-[#6e7681]">Your data privacy is our foundation, not an afterthought</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                {privacyFeatures.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div key={feature.title} className="bg-[#161616] rounded-lg p-5">
                      <div className="w-10 h-10 rounded-lg bg-[#7c3aed]/20 flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5 text-[#7c3aed]" />
                      </div>
                      <h4 className="text-sm font-medium text-[#e6edf3] mb-2">{feature.title}</h4>
                      <p className="text-xs text-[#8b949e]">{feature.description}</p>
                    </div>
                  );
                })}
              </div>

              <div className="bg-gradient-to-r from-[#7c3aed]/20 to-[#06b6d4]/20 rounded-lg p-6 text-center border border-[#7c3aed]/30">
                <Shield className="w-8 h-8 text-[#7c3aed] mx-auto mb-3" />
                <p className="text-lg font-medium text-[#7c3aed]">Your network stays yours.</p>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
