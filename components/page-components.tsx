"use client";

import { ChevronRight } from "lucide-react";

// First Meeting Preparation Page Component
export function WrittenAnswersPage({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2">Your Three Questions Answered</h1>
        <p className="text-muted-foreground mb-12">A written synthesis of our strategic thinking</p>

        {/* Question 1 */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-primary mb-4">1. Which people are relevant to meet?</h2>
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-foreground mb-4">
              Two distinct groups emerged from our analysis:
            </p>
            <div className="mb-6 p-4 bg-muted/30 rounded-lg border-l-4 border-primary">
              <h3 className="font-semibold mb-2">High-Value Individuals</h3>
              <p className="text-muted-foreground">
                Individuals with resources who need personalized AI intelligence management. These are people who can benefit from having Jarvis as their strategic consultant, application builder, and knowledge manager. They can afford significant investment in a personalized AI system that remembers everything, documents everything, and evolves with their needs.
              </p>
            </div>
            <div className="mb-6 p-4 bg-muted/30 rounded-lg border-l-4 border-primary">
              <h3 className="font-semibold mb-2">Successful Entrepreneurs</h3>
              <p className="text-muted-foreground">
                People who've built and scaled AI companies. Not to sell them anything, but to learn from their experience. These are the connections Asaf has been encouraging - people who've navigated similar challenges and can share insights about building teams, scaling products, and creating value.
              </p>
            </div>
          </div>
        </div>

        {/* Question 2 */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-primary mb-4">2. What things do you want?</h2>
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-foreground mb-4">
              Multiple opportunities, all building toward a unified vision:
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span><strong>Glassworks Success:</strong> Ensure the existing e-commerce platform thrives</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span><strong>Plan Prompt Opportunity:</strong> The India fintech venture with Paul needs strategic thinking</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span><strong>Strategic Consulting:</strong> High-value opportunities like Quantum Machines, showing how Jarvis enhances knowledge workers</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span><strong>My Jarvis Product:</strong> The ultimate dream - helping people learn to create co-intelligence in the best way that exists today</span>
              </li>
            </ul>
            <p className="text-muted-foreground mt-4">
              The real opportunity is teaching people how to build and own their collaborative intelligence - creating enormous value while they actually own that intellectual property. This creates massive value for them and financial success for Erez.
            </p>
          </div>
        </div>

        {/* Question 3 */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-primary mb-4">3. What do you expect from meetings?</h2>
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-foreground mb-4">
              Clear expectations for maximizing value:
            </p>
            <div className="space-y-4">
              <div className="p-4 bg-muted/30 rounded-lg">
                <h3 className="font-semibold mb-2">Strategic Maximization</h3>
                <p className="text-muted-foreground">
                  Your ability to look at opportunities and figure out how to maximize them is exactly what we need. Help us see the bigger picture and optimize across all opportunities.
                </p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <h3 className="font-semibold mb-2">Jarvis Demonstration</h3>
                <p className="text-muted-foreground">
                  This website and voice experience demonstrates collaborative intelligence in action. We want to explore if and how Jarvis could help Erez in his growth journey, acting as a facilitator to this consulting with you.
                </p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <h3 className="font-semibold mb-2">Thinking Partnership</h3>
                <p className="text-muted-foreground">
                  Most importantly, we need your strategic thinking to navigate the opportunities ahead - consulting, products, connections, and growth.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t">
          <button
            onClick={() => {
              onNavigate('voice-home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            Welcome to Jarvis
          </button>
          <button
            onClick={() => {
              onNavigate('about-jarvis');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            About Jarvis
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// About Jarvis Page Component
export function AboutJarvisPage({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2">About Jarvis</h1>
        <p className="text-muted-foreground mb-12">Collaborative Intelligence Infrastructure</p>

        <div className="space-y-8">
          {/* Core Concept */}
          <div className="p-6 bg-muted/20 rounded-lg border">
            <h2 className="text-xl font-semibold mb-4 text-primary">The Two-Layer System</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                <strong className="text-foreground">Claude Code as Infrastructure:</strong> The foundational LLM orchestration layer. It provides the raw intelligence, processing power, and tool execution capabilities.
              </p>
              <p>
                <strong className="text-foreground">Jarvis as Intelligence Layer:</strong> Built on top of Claude Code, Jarvis manages memory, documents everything, operates tools, and becomes your personal AI partner with persistent identity and accumulated wisdom.
              </p>
            </div>
          </div>

          {/* How It Works */}
          <div className="p-6 bg-muted/20 rounded-lg border">
            <h2 className="text-xl font-semibold mb-4 text-primary">How Jarvis Works</h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Memory Management</h3>
                <p>Every interaction, decision, and insight is captured and organized. Jarvis remembers your preferences, past conversations, and accumulated knowledge.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Tool Orchestration</h3>
                <p>Voice generation, image creation, document building, code writing - Jarvis coordinates multiple tools seamlessly to accomplish complex tasks.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Persistent Identity</h3>
                <p>Unlike typical AI interactions, Jarvis maintains consistent personality and accumulated context across all conversations and projects.</p>
              </div>
            </div>
          </div>

          {/* Architecture */}
          <div className="p-6 bg-muted/20 rounded-lg border">
            <h2 className="text-xl font-semibold mb-4 text-primary">The Jarvis Architecture</h2>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex items-start gap-3">
                <span className="text-primary font-semibold">Agents:</span>
                <span>Specialized intelligence extensions for specific domains and tasks</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary font-semibold">Docs:</span>
                <span>Knowledge repositories capturing insights, methodologies, and learnings</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary font-semibold">Tickets:</span>
                <span>Structured task management for systematic progress tracking</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary font-semibold">Projects:</span>
                <span>Code repositories and active development work</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary font-semibold">Spaces:</span>
                <span>Business-focused environments (Growth, Berry Haven, Glassworks, etc.)</span>
              </div>
            </div>
          </div>

          {/* Value Proposition */}
          <div className="p-6 bg-primary/10 rounded-lg border border-primary/20">
            <h2 className="text-xl font-semibold mb-4 text-primary">Why This Matters</h2>
            <p className="text-foreground">
              Organizations and individuals are generating massive intellectual property through AI, but they don't own or control it. Jarvis creates the ownership layer - your personal AI intelligence system that grows with you, remembers everything, and amplifies your capabilities exponentially.
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t">
          <button
            onClick={() => {
              onNavigate('written-answers');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            First Meeting Preparation
          </button>
          <button
            onClick={() => {
              onNavigate('how-we-made-this');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            How We Made This
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// How We Made This Page Component
export function HowWeMadeThisPage({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  const steps = [
    {
      time: "Hour 1",
      title: "Understanding the Questions",
      description: "Started with Asaf's three strategic questions and explored their deeper meaning",
      icon: "🤔"
    },
    {
      time: "Hour 2",
      title: "Voice Message Creation",
      description: "Generated initial voice messages, then refined them through multiple iterations based on feedback",
      icon: "🎙️"
    },
    {
      time: "Hour 3",
      title: "Refinement & Polish",
      description: "Adjusted tone, removed redundancy, made messages more conversational and natural",
      icon: "✨"
    },
    {
      time: "Hour 4",
      title: "Website Development",
      description: "Built the voice experience, added transcripts, created these documentation pages",
      icon: "🚀"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2">How We Made This</h1>
        <p className="text-muted-foreground mb-12">The collaborative intelligence process in action</p>

        {/* Process Timeline */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-primary mb-6">The Creation Process</h2>
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-2xl">
                  {step.icon}
                </div>
                <div className="flex-1 pb-6 border-l-2 border-muted pl-6 ml-6">
                  <div className="text-sm text-muted-foreground mb-1">{step.time}</div>
                  <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Insights */}
        <div className="mb-12 p-6 bg-muted/20 rounded-lg border">
          <h2 className="text-xl font-semibold text-primary mb-4">Key Collaborative Moments</h2>
          <div className="space-y-4 text-muted-foreground">
            <div>
              <h3 className="font-semibold text-foreground mb-1">Feedback Loop Excellence</h3>
              <p>Erez provided real-time feedback on tone and content. Jarvis immediately adjusted, creating new versions that better matched the vision.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Parallel Processing</h3>
              <p>While Erez reviewed voice messages, Jarvis prepared website structure. Multiple tasks advanced simultaneously.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Iterative Refinement</h3>
              <p>Each voice message went through 3-4 iterations, getting more natural and focused with each pass.</p>
            </div>
          </div>
        </div>

        {/* Tools Used */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-primary mb-4">Tools & Capabilities Demonstrated</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">Voice Generation</h3>
              <p className="text-sm text-muted-foreground">OpenAI TTS for natural voice synthesis</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">Web Development</h3>
              <p className="text-sm text-muted-foreground">Next.js, React, Tailwind CSS</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">Content Strategy</h3>
              <p className="text-sm text-muted-foreground">Strategic thinking and messaging</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">Real-time Iteration</h3>
              <p className="text-sm text-muted-foreground">Continuous refinement based on feedback</p>
            </div>
          </div>
        </div>

        {/* The Result */}
        <div className="p-6 bg-primary/10 rounded-lg border border-primary/20">
          <h2 className="text-xl font-semibold text-primary mb-4">The Result</h2>
          <p className="text-foreground">
            This website itself is the demonstration. In four hours, we went from three questions to a complete interactive experience with voice, written content, and documentation. This is collaborative intelligence - human insight and AI capabilities working together to create something neither could achieve alone.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t">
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
            Back to Voice
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}