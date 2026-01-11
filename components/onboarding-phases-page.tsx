"use client";

import { useState } from "react";
import { ChevronRight, Mic, Brain, Sparkles, Users, Target, Zap, BookOpen, Trophy, Rocket } from "lucide-react";

const phases = [
  {
    id: "phase1",
    number: "I",
    title: "Personal Connection",
    subtitle: "Getting to Know You",
    icon: Mic,
    color: "from-blue-500 to-purple-500",
    duration: "5-7 minutes",
    status: "designed",
    steps: [
      {
        title: "Voice Introduction",
        description: "Jarvis introduces itself with warm, conversational voice",
        icon: "👋"
      },
      {
        title: "Personal Discovery",
        description: "Learn your name, work, and passions through natural conversation",
        icon: "💬"
      },
      {
        title: "Personality Insights",
        description: "Analyze responses using Big Five personality model",
        icon: "🧠"
      },
      {
        title: "First Achievement",
        description: "Create your first file or complete first task together",
        icon: "✨"
      },
      {
        title: "Implementation Plan",
        description: "Self-guided checklist that teaches Jarvis methodology",
        icon: "📋"
      }
    ]
  },
  {
    id: "phase2",
    number: "II",
    title: "Capability Discovery",
    subtitle: "Learning Your Superpowers",
    icon: Sparkles,
    color: "from-purple-500 to-pink-500",
    duration: "First week",
    status: "planned",
    steps: [
      {
        title: "Tool Mastery",
        description: "Progressively unlock voice, image, document generation tools",
        icon: "🛠️"
      },
      {
        title: "Memory Building",
        description: "Start creating your personal knowledge graph with Jarvis",
        icon: "📚"
      },
      {
        title: "Agent Introduction",
        description: "Meet specialized agents (CTO, CPO, Designer) for different tasks",
        icon: "🤖"
      },
      {
        title: "Workflow Patterns",
        description: "Learn efficient patterns for common tasks and projects",
        icon: "🔄"
      },
      {
        title: "First Project",
        description: "Complete a meaningful project showcasing collaborative intelligence",
        icon: "🎯"
      }
    ]
  },
  {
    id: "phase3",
    number: "III",
    title: "Intelligence Amplification",
    subtitle: "Becoming a Power User",
    icon: Rocket,
    color: "from-pink-500 to-orange-500",
    duration: "First month",
    status: "conceptual",
    steps: [
      {
        title: "Custom Agents",
        description: "Create your own specialized agents for unique workflows",
        icon: "🧬"
      },
      {
        title: "Knowledge Synthesis",
        description: "Connect insights across projects and domains",
        icon: "🔗"
      },
      {
        title: "Team Collaboration",
        description: "Share knowledge and collaborate with other Jarvis users",
        icon: "👥"
      },
      {
        title: "Advanced Orchestration",
        description: "Chain multiple tools and agents for complex tasks",
        icon: "⚡"
      },
      {
        title: "IP Ownership",
        description: "Export and own all your accumulated intelligence",
        icon: "🏆"
      }
    ]
  }
];

export function OnboardingPhasesPage() {
  const [selectedPhase, setSelectedPhase] = useState(phases[0]);
  const [expandedStep, setExpandedStep] = useState<string | null>(null);

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Onboarding Journey</h1>
          <p className="text-lg text-muted-foreground">
            Progressive phases to master collaborative intelligence with Jarvis
          </p>
        </div>

        {/* Phase Timeline */}
        <div className="mb-12">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 opacity-20" />
            
            {/* Phase Cards */}
            <div className="relative grid grid-cols-3 gap-4">
              {phases.map((phase, index) => {
                const Icon = phase.icon;
                const isSelected = selectedPhase.id === phase.id;
                
                return (
                  <button
                    key={phase.id}
                    onClick={() => setSelectedPhase(phase)}
                    className={`relative p-6 rounded-xl border transition-all duration-300 ${
                      isSelected 
                        ? 'bg-gradient-to-br border-primary shadow-lg scale-105' 
                        : 'bg-card hover:bg-accent/50 border-border hover:border-primary/50'
                    }`}
                  >
                    {/* Phase Number */}
                    <div className={`absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      isSelected 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {phase.number}
                    </div>

                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${phase.color} p-2.5 mb-4`}>
                      <Icon className="w-full h-full text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="font-semibold text-foreground mb-1 text-left">{phase.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 text-left">{phase.subtitle}</p>
                    
                    {/* Metadata */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">{phase.duration}</span>
                      <span className={`px-2 py-1 rounded-full ${
                        phase.status === 'designed' 
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : phase.status === 'planned'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                      }`}>
                        {phase.status}
                      </span>
                    </div>

                    {/* Selection Indicator */}
                    {isSelected && (
                      <div className="absolute inset-0 rounded-xl ring-2 ring-primary ring-offset-2 ring-offset-background pointer-events-none" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Phase Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Phase Overview */}
          <div className="p-6 bg-card rounded-xl border">
            <div className="flex items-start gap-4 mb-6">
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${selectedPhase.color} p-3 flex-shrink-0`}>
                <selectedPhase.icon className="w-full h-full text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-1">
                  Phase {selectedPhase.number}: {selectedPhase.title}
                </h2>
                <p className="text-muted-foreground">{selectedPhase.subtitle}</p>
              </div>
            </div>

            {/* Phase Description */}
            <div className="p-4 bg-muted/30 rounded-lg mb-6">
              <h3 className="font-semibold text-sm text-primary mb-2">Overview</h3>
              <p className="text-sm text-muted-foreground">
                {selectedPhase.id === 'phase1' && 
                  "The foundational phase focuses on creating a personal connection between you and Jarvis. Through voice-first conversation, we learn about you while teaching core concepts. You'll complete your first task and understand the self-guided learning methodology."
                }
                {selectedPhase.id === 'phase2' && 
                  "Now that you're comfortable with Jarvis, we progressively introduce more powerful capabilities. You'll master different tools, build your knowledge graph, meet specialized agents, and complete your first meaningful project showcasing true collaborative intelligence."
                }
                {selectedPhase.id === 'phase3' && 
                  "Transform into a power user who shapes Jarvis to amplify your unique intelligence. Create custom agents, synthesize knowledge across domains, collaborate with others, and fully own the intellectual property you create. This is where you become truly augmented."
                }
              </p>
            </div>

            {/* Key Outcomes */}
            <div>
              <h3 className="font-semibold text-sm text-primary mb-3">Key Outcomes</h3>
              <div className="space-y-2">
                {selectedPhase.id === 'phase1' && (
                  <>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">Personal profile and preferences established</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">First successful task completion</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">Understanding of Jarvis methodology</span>
                    </div>
                  </>
                )}
                {selectedPhase.id === 'phase2' && (
                  <>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">Mastery of core tools and features</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">Personal knowledge graph initiated</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">First project showcasing value</span>
                    </div>
                  </>
                )}
                {selectedPhase.id === 'phase3' && (
                  <>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">Custom workflows and agents created</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">Cross-domain knowledge synthesis</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">Full ownership of your AI-augmented IP</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Phase Steps */}
          <div className="p-6 bg-card rounded-xl border">
            <h3 className="font-semibold text-lg text-foreground mb-4">Journey Steps</h3>
            
            <div className="space-y-3">
              {selectedPhase.steps.map((step, index) => {
                const isExpanded = expandedStep === `${selectedPhase.id}-${index}`;
                
                return (
                  <button
                    key={index}
                    onClick={() => setExpandedStep(isExpanded ? null : `${selectedPhase.id}-${index}`)}
                    className={`w-full p-4 rounded-lg border transition-all duration-200 text-left ${
                      isExpanded 
                        ? 'bg-accent border-primary' 
                        : 'bg-background hover:bg-accent/50 border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Step Icon */}
                      <div className="flex-shrink-0 text-2xl">{step.icon}</div>
                      
                      {/* Step Content */}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-foreground">{step.title}</h4>
                          <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${
                            isExpanded ? 'rotate-90' : ''
                          }`} />
                        </div>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                        
                        {/* Expanded Details */}
                        {isExpanded && (
                          <div className="mt-3 pt-3 border-t border-border">
                            <p className="text-sm text-muted-foreground">
                              {selectedPhase.id === 'phase1' && index === 0 && 
                                "Jarvis greets you warmly, explains its purpose as your capability amplifier, and sets expectations for the journey ahead."
                              }
                              {selectedPhase.id === 'phase1' && index === 1 && 
                                "Through natural conversation, Jarvis learns about your background, current work, and what you're passionate about building."
                              }
                              {selectedPhase.id === 'phase1' && index === 2 && 
                                "Based on your responses, Jarvis creates a personality profile to customize interactions and suggestions to your style."
                              }
                              {selectedPhase.id === 'phase1' && index === 3 && 
                                "Complete a simple but meaningful task together, experiencing the power of collaborative intelligence firsthand."
                              }
                              {selectedPhase.id === 'phase1' && index === 4 && 
                                "Jarvis creates a personalized implementation plan with checkboxes, teaching you the methodology through hands-on practice."
                              }
                              {/* Add more detailed descriptions for Phase 2 and 3 as needed */}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Implementation Status */}
        <div className="mt-8 p-6 bg-primary/5 rounded-xl border border-primary/20">
          <h3 className="font-semibold text-foreground mb-3">Implementation Status</h3>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="font-semibold text-green-600 dark:text-green-400 mb-1">Phase I: Designed</div>
              <p className="text-muted-foreground">Ready for development in ticket #091</p>
            </div>
            <div>
              <div className="font-semibold text-blue-600 dark:text-blue-400 mb-1">Phase II: Planned</div>
              <p className="text-muted-foreground">Architecture defined, awaiting Phase I completion</p>
            </div>
            <div>
              <div className="font-semibold text-gray-600 dark:text-gray-400 mb-1">Phase III: Conceptual</div>
              <p className="text-muted-foreground">Vision established, details to be refined</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}