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
              Three categories of strategic learning opportunities:
            </p>
            <div className="mb-6 p-4 bg-muted/30 rounded-lg border-l-4 border-primary">
              <h3 className="font-semibold mb-2">The Validators</h3>
              <p className="text-muted-foreground mb-2">
                AI builders who can validate or challenge our core assumptions about Jarvis:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Harrison Chase (LangChain) - AI memory and orchestration systems</li>
                <li>• Michael Truell (Cursor) - AI pair programming economics</li>
                <li>• Amjad Masad (Replit) - Production AI that writes working code</li>
                <li>• Teams from Humane/Rabbit - Voice interface lessons from failure</li>
              </ul>
            </div>
            <div className="mb-6 p-4 bg-muted/30 rounded-lg border-l-4 border-primary">
              <h3 className="font-semibold mb-2">The Amplifiers</h3>
              <p className="text-muted-foreground mb-2">
                Leaders who could take Jarvis to massive scale:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Des Traynor (Intercom) - Enterprise AI deployment at scale</li>
                <li>• Platform owners (Figma, Notion, Linear) - Integration opportunities</li>
                <li>• Ori Goshen (AI21 Labs) - Israeli startup to global platform</li>
                <li>• Enterprise innovation leaders - Fortune 500 AI adoption</li>
              </ul>
            </div>
            <div className="mb-6 p-4 bg-muted/30 rounded-lg border-l-4 border-primary">
              <h3 className="font-semibold mb-2">The Visionaries</h3>
              <p className="text-muted-foreground mb-2">
                Researchers and thinkers 5-10 years ahead:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• DeepMind/Anthropic researchers - AGI trajectory and safety</li>
                <li>• Mustafa Suleyman (Microsoft AI) - Long-term AI economics</li>
                <li>• Unconventional builders (George Hotz, Andrej Karpathy)</li>
                <li>• Game AI developers (Inworld) - Personality persistence</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Question 2 */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-primary mb-4">2. What things do you want?</h2>
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-foreground mb-4">
              Strategic intelligence that de-risks our $100M opportunity:
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span><strong>Technical Validation:</strong> Confirm our AI orchestration approach is fundamentally sound, not built on quicksand</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span><strong>Economic Insights:</strong> Learn unit economics from teams like Cursor who've made AI profitable</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span><strong>Failure Lessons:</strong> Understand why Humane, Rabbit, and others failed - that knowledge is gold</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span><strong>Scaling Patterns:</strong> Discover what breaks at 10K users, at 1M users, at enterprise scale</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span><strong>Partnership Opportunities:</strong> Transform learning conversations into integration and acquisition discussions</span>
              </li>
            </ul>
            <p className="text-muted-foreground mt-4">
              Each meeting fills knowledge gaps that could save months of wrong directions. We're not asking for advice - we're comparing notes with peers exploring the AI frontier from different angles.
            </p>
          </div>
        </div>

        {/* Question 3 */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-primary mb-4">3. What do you expect from meetings?</h2>
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-foreground mb-4">
              Transformative outcomes through demonstration and learning:
            </p>
            <div className="space-y-4">
              <div className="p-4 bg-muted/30 rounded-lg">
                <h3 className="font-semibold mb-2">Live Demonstration Impact</h3>
                <p className="text-muted-foreground">
                  Using Jarvis during meetings transforms conversations. When I show AI orchestration in real-time - pulling research, synthesizing insights, making connections - the dynamic shifts from "interesting idea" to "I want that."
                </p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <h3 className="font-semibold mb-2">Knowledge That Changes Direction</h3>
                <p className="text-muted-foreground">
                  Each meeting should teach us something that fundamentally changes our approach. Whether it's validation that we're on track or discovery that we need to pivot, the insights must be actionable.
                </p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <h3 className="font-semibold mb-2">Network Effects & Introductions</h3>
                <p className="text-muted-foreground">
                  Great meetings lead to 2-3 more introductions. Building relationships that become company value - advisory board members, potential partners, eventual acquirers who've watched our journey from the start.
                </p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <h3 className="font-semibold mb-2">Information Asymmetry as Moat</h3>
                <p className="text-muted-foreground">
                  From your activist investor perspective, you know information asymmetry creates opportunity. These meetings systematically build knowledge competitors don't have - our competitive moat.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t">
          <button
            onClick={() => onNavigate('voice-home')}
            className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            Welcome to Jarvis
          </button>
          <button
            onClick={() => onNavigate('about-jarvis')}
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

          {/* Jarvis as Learning Amplifier */}
          <div className="p-6 bg-muted/20 rounded-lg border">
            <h2 className="text-xl font-semibold mb-4 text-primary">Jarvis as Learning Amplifier</h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Meeting Preparation</h3>
                <p>Before each strategic meeting, Jarvis researches attendees, synthesizes relevant background, prepares intelligent questions, and creates briefing documents. It turns a 30-minute meeting into a strategic intelligence session.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Real-Time Demonstration</h3>
                <p>During meetings, Jarvis becomes a live demonstration. Pull up research instantly, synthesize insights as they emerge, make unexpected connections. Show don't tell - let people experience AI orchestration firsthand.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Knowledge Synthesis</h3>
                <p>After meetings, Jarvis captures insights, identifies patterns across conversations, updates strategic documents, and suggests follow-up actions. Every interaction builds on the last, creating compound learning effects.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Strategic Intelligence</h3>
                <p>Jarvis transforms random networking into systematic intelligence gathering. It tracks who knows what, identifies knowledge gaps, suggests optimal meeting sequences, and builds information asymmetry as competitive advantage.</p>
              </div>
            </div>
          </div>

          {/* Value Proposition */}
          <div className="p-6 bg-primary/10 rounded-lg border border-primary/20">
            <h2 className="text-xl font-semibold mb-4 text-primary">Why This Matters</h2>
            <p className="text-foreground mb-4">
              Organizations and individuals are generating massive intellectual property through AI, but they don't own or control it. Jarvis creates the ownership layer - your personal AI intelligence system that grows with you, remembers everything, and amplifies your capabilities exponentially.
            </p>
            <p className="text-foreground">
              For our strategic learning journey, Jarvis isn't just what we're building - it's the tool that helps us build it better. Each meeting teaches us something new, and Jarvis ensures we never lose those insights.
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t">
          <button
            onClick={() => onNavigate('written-answers')}
            className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            First Meeting Preparation
          </button>
          <button
            onClick={() => onNavigate('how-we-made-this')}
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

// Israeli AI Leaders Page Component
export function IsraeliAILeadersPage({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2">Tel Aviv AI Leaders</h1>
        <p className="text-muted-foreground mb-12">Physical meetings in your backyard</p>

        {/* Why Tel Aviv */}
        <div className="mb-12 p-6 bg-primary/10 rounded-lg border border-primary/20">
          <h2 className="text-xl font-semibold text-primary mb-4">Why Tel Aviv Changes Everything</h2>
          <div className="space-y-3 text-foreground">
            <p>Physical proximity transforms the equation. Coffee on Rothschild beats Zoom calls.</p>
            <p>Israeli directness ("dugri") accelerates learning - no sugar-coating, just truth.</p>
            <p>The concentration of AI talent from Unit 8200, Technion, and successful exits creates unmatched learning density.</p>
          </div>
        </div>

        {/* Key People to Meet */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-primary mb-6">Priority Tel Aviv Meetings</h2>
          
          <div className="space-y-6">
            {/* AI21 Labs */}
            <div className="p-6 bg-muted/20 rounded-lg border">
              <h3 className="font-semibold text-lg mb-1">Ori Goshen - AI21 Labs CEO</h3>
              <p className="text-sm text-primary mb-3">Competing with OpenAI from Tel Aviv</p>
              <div className="space-y-2 text-muted-foreground">
                <p><strong className="text-foreground">Background:</strong> Former Unit 8200, serial entrepreneur, sold to Amazon</p>
                <p><strong className="text-foreground">Company:</strong> Valued at $664M, one of OpenAI's main competitors</p>
                <p><strong className="text-foreground">What to Learn:</strong> Building global AI platform from small market, enterprise adoption, competing with giants</p>
                <p><strong className="text-foreground">Access:</strong> Tel Aviv offices with ~40 employees, active in local ecosystem</p>
              </div>
            </div>

            {/* Amir Shevat */}
            <div className="p-6 bg-muted/20 rounded-lg border">
              <h3 className="font-semibold text-lg mb-1">Amir Shevat - Darkmode Ventures</h3>
              <p className="text-sm text-primary mb-3">Bridge between Israeli & Silicon Valley</p>
              <div className="space-y-2 text-muted-foreground">
                <p><strong className="text-foreground">Background:</strong> Built developer relations at Google, Slack, Twitter, Twitch</p>
                <p><strong className="text-foreground">Israeli Connection:</strong> Started Google Campus Tel Aviv, one of first Israeli Googlers</p>
                <p><strong className="text-foreground">What to Learn:</strong> Platform strategy, developer ecosystems, scaling globally</p>
                <p><strong className="text-foreground">Key Insight:</strong> "Israeli startup: built time machine, needs $1M and clients"</p>
              </div>
            </div>

            {/* Tabnine */}
            <div className="p-6 bg-muted/20 rounded-lg border">
              <h3 className="font-semibold text-lg mb-1">Dror Weiss & Eran Yahav - Tabnine</h3>
              <p className="text-sm text-primary mb-3">AI code assistant for 1M+ developers</p>
              <div className="space-y-2 text-muted-foreground">
                <p><strong className="text-foreground">Recent:</strong> Raised $25M Series B in 2023</p>
                <p><strong className="text-foreground">What to Learn:</strong> Developer tools economics, competing with GitHub Copilot</p>
                <p><strong className="text-foreground">Unique Angle:</strong> Private, secure AI for enterprises</p>
              </div>
            </div>

            {/* SSI */}
            <div className="p-6 bg-muted/20 rounded-lg border">
              <h3 className="font-semibold text-lg mb-1">Ilya Sutskever's Tel Aviv Team - SSI</h3>
              <p className="text-sm text-primary mb-3">$30B valuation AI safety startup</p>
              <div className="space-y-2 text-muted-foreground">
                <p><strong className="text-foreground">Status:</strong> Operating in stealth from Tel Aviv & Silicon Valley</p>
                <p><strong className="text-foreground">What to Learn:</strong> AGI development, safety-first approach</p>
                <p><strong className="text-foreground">Challenge:</strong> Extremely secretive, but Tel Aviv presence means local connections</p>
              </div>
            </div>
          </div>
        </div>

        {/* VC Connections */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-primary mb-4">Venture Capital Gateways</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">TPY Capital</h3>
              <p className="text-sm text-muted-foreground">Early stage, sees all AI deals in Israel</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">TLV Partners</h3>
              <p className="text-sm text-muted-foreground">Category-defining companies focus</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">Grove Ventures</h3>
              <p className="text-sm text-muted-foreground">Deep tech, AI infrastructure</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">StageOne Ventures</h3>
              <p className="text-sm text-muted-foreground">Complex enterprise challenges</p>
            </div>
          </div>
        </div>

        {/* Israeli Advantages */}
        <div className="mb-12 p-6 bg-muted/20 rounded-lg border">
          <h2 className="text-xl font-semibold text-primary mb-4">Unique Israeli Learning Advantages</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-1">The Chutzpah Factor</h3>
              <p className="text-muted-foreground">Direct feedback, no sugar-coating, challenge assumptions aggressively</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">8200 Network Effect</h3>
              <p className="text-muted-foreground">Shared military tech background creates instant connection and trust</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Global from Day One</h3>
              <p className="text-muted-foreground">Small domestic market forces international thinking immediately</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Speed as Survival</h3>
              <p className="text-muted-foreground">Resource constraints create innovative solutions and rapid execution</p>
            </div>
          </div>
        </div>

        {/* Meeting Locations */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-primary mb-4">Where to Meet in Tel Aviv</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">Rothschild Boulevard</h3>
              <p className="text-muted-foreground">Heart of startup scene, Cafe Rothschild 12</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">Sarona Market</h3>
              <p className="text-muted-foreground">Google, Facebook offices nearby</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">Google Campus TLV</h3>
              <p className="text-muted-foreground">Events and networking hub</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">Tel Aviv Port</h3>
              <p className="text-muted-foreground">New tech campus area</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t">
          <button
            onClick={() => onNavigate('how-we-made-this')}
            className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            How We Made This
          </button>
          <button
            onClick={() => onNavigate('voice-home')}
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            Back to Voice Experience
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

        {/* The Pivot Story */}
        <div className="mb-12 p-6 bg-primary/10 rounded-lg border border-primary/20">
          <h2 className="text-xl font-semibold text-primary mb-4">The Pivot Story</h2>
          <div className="space-y-4 text-foreground">
            <div>
              <h3 className="font-semibold mb-1">Initial Approach</h3>
              <p className="text-muted-foreground">We started by answering Asaf's questions with a focus on finding consulting clients - people who could pay for strategic AI services.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">The Realization</h3>
              <p className="text-muted-foreground">Through discussion with Erez, we recognized that Asaf wasn't asking about clients. He was asking about learning opportunities - who could expand our understanding of AI's future.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">Complete Reframe</h3>
              <p className="text-muted-foreground">We rebuilt everything - new voice messages, rewritten answers, updated framing. The narrative shifted from "selling" to "learning," from "consulting" to "intelligence gathering."</p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">Deeper Insight</h3>
              <p className="text-muted-foreground">This pivot revealed the true value: meeting AI pioneers isn't about revenue, it's about knowledge that de-risks the $100M opportunity. Information asymmetry creates competitive advantage.</p>
            </div>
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
              <p>Each voice message went through 3-4 iterations, getting more natural and focused with each pass. The final pivot required complete recreation.</p>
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
            onClick={() => onNavigate('about-jarvis')}
            className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            About Jarvis
          </button>
          <button
            onClick={() => onNavigate('voice-home')}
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