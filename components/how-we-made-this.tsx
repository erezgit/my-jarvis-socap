"use client";

import { ChevronRight, Target, Search, Code, Mic, Lightbulb, RefreshCw, Rocket, Brain, Users, FileText, MessageSquare, TrendingUp, AlertCircle, CheckCircle2, Clock, Zap } from "lucide-react";

// How We Made This Page Component - Complete Journey
export function HowWeMadeThisPage({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  const tickets = [
    {
      number: "001",
      title: "Growth Advisory Opportunity",
      icon: <Target className="w-5 h-5" />,
      phase: "Foundation",
      status: "foundation",
      insights: [
        { icon: "💰", text: "Identified $20M+ value creation opportunity" },
        { icon: "🎯", text: "Multiple ventures at inflection points" },
        { icon: "🤝", text: "Weekly advisory with Asaf Frumerman established" },
        { icon: "🚀", text: "Core advice: 'Go and meet with people'" }
      ],
      outcome: "Strategic clarity on the opportunity landscape"
    },
    {
      number: "002",
      title: "Deep Advisor Research",
      icon: <Search className="w-5 h-5" />,
      phase: "Research",
      status: "research",
      insights: [
        { icon: "🏛️", text: "Partner at Brosh Capital - activist investor" },
        { icon: "💡", text: "Special situations expert - finds value in chaos" },
        { icon: "🔧", text: "Distressed corporate bonds & governance expert" }
      ],
      outcome: "Understanding Asaf's unique perspective and value"
    },
    {
      number: "003",
      title: "Initial Knowledge Base",
      icon: <Code className="w-5 h-5" />,
      phase: "Build",
      status: "build",
      insights: [
        { icon: "📱", text: "Mobile-first design requirement identified" },
        { icon: "⚡", text: "Next.js + Tailwind for rapid development" },
        { icon: "📝", text: "Content structure from tickets 001-002" },
        { icon: "🎨", text: "Purple OKLCH theme for visual identity" }
      ],
      outcome: "Basic website structure established"
    },
    {
      number: "004",
      title: "Strategic Deep Dive",
      icon: <Brain className="w-5 h-5" />,
      phase: "Breakthrough",
      status: "breakthrough",
      insights: [
        { icon: "🔮", text: "Discovered profound mission: Digital Liberation" },
        { icon: "👥", text: "Two types to meet: Premium clients & AI peers" },
        { icon: "🎯", text: "Real want: Democratize AI ownership for humanity" },
        { icon: "📊", text: "Created detailed expectations framework" }
      ],
      documents: [
        "what-erez-wants-profound.md",
        "conversation-insights.md",
        "deep-insights-summary.md",
        "expectations-from-asaf.md"
      ],
      outcome: "Uncovered the deeper mission beyond business"
    },
    {
      number: "005",
      title: "Voice-First Pivot",
      icon: <Mic className="w-5 h-5" />,
      phase: "Innovation",
      status: "innovation",
      insights: [
        { icon: "🎙️", text: "Pivoted to voice as primary interface" },
        { icon: "📱", text: "Optimized for Asaf's mobile viewing" },
        { icon: "🗣️", text: "Created 4 strategic voice messages" },
        { icon: "✨", text: "Meta-demonstration of Jarvis capabilities" }
      ],
      iterations: [
        "Initial scripts too formal",
        "Adjusted tone for conversational feel",
        "Removed redundancies",
        "Added personal touches"
      ],
      outcome: "Transformed static content into engaging experience"
    },
    {
      number: "006",
      title: "Implementation & Refinement",
      icon: <Rocket className="w-5 h-5" />,
      phase: "Deployment",
      status: "deployment",
      insights: [
        { icon: "🔊", text: "Audio players with seekable progress bars" },
        { icon: "📝", text: "Expandable transcripts for accessibility" },
        { icon: "🚀", text: "Vercel deployment configuration" },
        { icon: "🔄", text: "Multiple iterations based on feedback" }
      ],
      challenges: [
        { issue: "404 on Vercel deployment", solution: "Added vercel.json config" },
        { issue: "Audio not playing on deploy", solution: "Refactored to useRef pattern" },
        { issue: "First-person voice issues", solution: "Corrected to Jarvis perspective" }
      ],
      outcome: "Production-ready demonstration of collaborative intelligence"
    },
    {
      number: "007",
      title: "Strategic Consultant Page",
      icon: <Brain className="w-5 h-5" />,
      phase: "Enhancement",
      status: "enhancement",
      insights: [
        { icon: "🤝", text: "Emphasized co-intelligence over automation" },
        { icon: "📊", text: "Focused on measurable deliverables" },
        { icon: "⚡", text: "Real-time collaborative sessions" },
        { icon: "🎯", text: "Better decisions through partnership" }
      ],
      documents: [
        "essence_of_jarvis.md referenced",
        "strategic-consultant.tsx created"
      ],
      outcome: "Articulated the true value of collaborative intelligence"
    }
  ];

  const keyLearnings = [
    {
      icon: <Lightbulb className="w-5 h-5 text-yellow-500" />,
      title: "Strategic Evolution",
      description: "Started with surface goals, discovered profound mission through deep exploration"
    },
    {
      icon: <RefreshCw className="w-5 h-5 text-blue-500" />,
      title: "Iterative Refinement",
      description: "Each ticket built on previous insights, allowing natural evolution of understanding"
    },
    {
      icon: <Users className="w-5 h-5 text-green-500" />,
      title: "Collaborative Intelligence",
      description: "This wasn't Jarvis creating alone - it was true collaboration amplifying capabilities"
    },
    {
      icon: <Zap className="w-5 h-5 text-purple-500" />,
      title: "Single Session Power",
      description: "Accomplished everything in one focused collaborative session with Jarvis"
    }
  ];

  const processMetrics = {
    tickets: 7,
    documents: 12,
    voiceMessages: 4,
    iterations: 17,
    insights: 34,
    breakthroughs: 4
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2">How We Made This</h1>
        <p className="text-muted-foreground mb-8">One collaborative session - from strategic questions to deployed solution</p>

        {/* Process Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {Object.entries(processMetrics).map(([key, value]) => (
            <div key={key} className="text-center p-4 bg-muted/20 rounded-lg border">
              <div className="text-2xl font-bold text-primary">{value}</div>
              <div className="text-xs text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
            </div>
          ))}
        </div>

        {/* Journey Timeline */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-primary mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            The Journey Through Tickets
          </h2>
          
          <div className="space-y-6">
            {tickets.map((ticket, index) => (
              <div key={ticket.number} className="relative">
                {/* Connection Line */}
                {index < tickets.length - 1 && (
                  <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-border" />
                )}
                
                {/* Ticket Card */}
                <div className={`relative flex gap-4 p-6 rounded-lg border ${
                  ticket.status === 'breakthrough' ? 'bg-primary/5 border-primary/20' : 
                  ticket.status === 'deployment' ? 'bg-green-500/5 border-green-500/20' :
                  'bg-muted/10'
                }`}>
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center ${
                    ticket.status === 'breakthrough' ? 'bg-primary/10 text-primary' :
                    ticket.status === 'deployment' ? 'bg-green-500/10 text-green-500' :
                    'bg-muted/30 text-muted-foreground'
                  }`}>
                    {ticket.icon}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-muted-foreground">TICKET-{ticket.number}</span>
                          {ticket.status === 'breakthrough' && (
                            <span className="text-xs px-2 py-0.5 bg-primary/20 text-primary rounded-full">Breakthrough</span>
                          )}
                        </div>
                        <h3 className="font-semibold text-foreground mt-1">{ticket.title}</h3>
                      </div>
                      <div className="text-right">
                        <span className="text-xs px-2 py-1 bg-muted/50 rounded font-medium">{ticket.phase}</span>
                      </div>
                    </div>
                    
                    {/* Insights */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                      {ticket.insights.map((insight, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm">
                          <span className="flex-shrink-0">{insight.icon}</span>
                          <span className="text-muted-foreground">{insight.text}</span>
                        </div>
                      ))}
                    </div>
                    
                    {/* Documents */}
                    {ticket.documents && (
                      <div className="mb-3">
                        <div className="text-xs font-semibold text-muted-foreground mb-1">Key Documents Created:</div>
                        <div className="flex flex-wrap gap-1">
                          {ticket.documents.map((doc, i) => (
                            <span key={i} className="text-xs px-2 py-1 bg-muted/50 rounded">
                              {doc}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Iterations */}
                    {ticket.iterations && (
                      <div className="mb-3">
                        <div className="text-xs font-semibold text-muted-foreground mb-1">Iterations:</div>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {ticket.iterations.map((iteration, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <span>•</span>
                              <span>{iteration}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {/* Challenges */}
                    {ticket.challenges && (
                      <div className="mb-3">
                        <div className="text-xs font-semibold text-muted-foreground mb-1">Challenges Solved:</div>
                        <div className="space-y-2">
                          {ticket.challenges.map((challenge, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs">
                              <AlertCircle className="w-3 h-3 text-red-500 flex-shrink-0 mt-0.5" />
                              <div className="flex-1">
                                <span className="text-red-500">{challenge.issue}</span>
                                <CheckCircle2 className="w-3 h-3 text-green-500 inline mx-1" />
                                <span className="text-green-600">{challenge.solution}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Outcome */}
                    <div className="pt-3 border-t border-border/50">
                      <div className="flex items-start gap-2">
                        <TrendingUp className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="text-xs font-semibold text-primary">Outcome: </span>
                          <span className="text-sm text-foreground">{ticket.outcome}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Learnings */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-primary mb-6">Key Learnings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {keyLearnings.map((learning, index) => (
              <div key={index} className="flex gap-3 p-4 bg-muted/20 rounded-lg border">
                <div className="flex-shrink-0">{learning.icon}</div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{learning.title}</h3>
                  <p className="text-sm text-muted-foreground">{learning.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Jarvis Capabilities Demonstrated */}
        <div className="mb-12 p-6 bg-primary/5 rounded-lg border border-primary/20">
          <h2 className="text-xl font-semibold text-primary mb-4">Jarvis Capabilities Demonstrated</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              "Strategic analysis & synthesis",
              "Deep research & investigation",
              "Voice generation & audio processing",
              "Rapid web development",
              "Content iteration & refinement",
              "Mobile-first design",
              "Deployment configuration",
              "Real-time collaboration",
              "Document generation",
              "Problem-solving & debugging",
              "User experience design",
              "Meta-demonstration awareness"
            ].map((capability, index) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-foreground">{capability}</span>
              </div>
            ))}
          </div>
        </div>

        {/* The Meta Insight */}
        <div className="mb-12 p-6 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-lg border">
          <h2 className="text-xl font-semibold text-primary mb-3">The Meta Insight</h2>
          <p className="text-foreground mb-3">
            This page itself demonstrates collaborative intelligence. Every ticket, every insight, every iteration was captured and synthesized by Jarvis working with Erez in a single session. The ability to transform strategic questions into this comprehensive solution - that's the power of owning your collaborative intelligence.
          </p>
          <p className="text-sm text-muted-foreground italic">
            "We didn't just build a website. We demonstrated a new way of working where human creativity and AI capabilities amplify each other, creating outcomes neither could achieve alone."
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t">
          <button
            onClick={() => {
              onNavigate('about-jarvis');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            About Jarvis
          </button>
          <button
            onClick={() => {
              onNavigate('voice-home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            Back to Welcome
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}