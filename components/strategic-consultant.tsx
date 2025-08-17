import { ChevronRight, Target, Users, Brain, TrendingUp, FileText, MessageSquare } from "lucide-react";

export function StrategicConsultantPage({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-primary">Jarvis as Strategic Consultant</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Jarvis isn't a tool that runs in the background - it's a strategic partner that works alongside you during consulting sessions. 
          Through real-time collaborative intelligence, we create insights and deliverables that neither human nor AI could produce alone.
        </p>
      </div>

      {/* What Strategic Consulting Means */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">What Strategic Consulting with Jarvis Means</h2>
        
        {/* Enhanced Deliverables */}
        <div className="space-y-4 border-l-4 border-primary pl-6">
          <div className="flex items-start gap-3">
            <FileText className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Enhanced Deliverables - The True Measure</h3>
              <p className="text-muted-foreground">Every consulting session is measured by its outputs:</p>
              <ul className="space-y-1 text-sm">
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Strategic Documents:</strong> Comprehensive analyses created in hours, not days</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Networking Plans:</strong> Targeted lists with personalized outreach strategies</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Decision Frameworks:</strong> Clear matrices for complex choices</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Meeting Briefs:</strong> Deep preparation documents for key conversations</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Progress Reports:</strong> Systematic tracking of commitments and outcomes</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Real-Time Strategic Support */}
        <div className="space-y-4 border-l-4 border-primary pl-6">
          <div className="flex items-start gap-3">
            <Brain className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Real-Time Strategic Support</h3>
              <p className="text-muted-foreground">During advisory sessions with Asaf:</p>
              <ul className="space-y-1 text-sm">
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Instant Research:</strong> Pull market data, competitor analysis, and case studies as topics arise</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Framework Application:</strong> Apply proven business models and strategic frameworks in the moment</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Pattern Recognition:</strong> Connect insights across ventures, identifying hidden synergies</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Alternative Perspectives:</strong> Present different angles and approaches for consideration</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Documentation:</strong> Capture decisions and rationale as they happen</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Network Orchestration */}
        <div className="space-y-4 border-l-4 border-primary pl-6">
          <div className="flex items-start gap-3">
            <Users className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Network Orchestration</h3>
              <p className="text-muted-foreground">Transform networking from random encounters to strategic relationship building:</p>
              <ul className="space-y-1 text-sm">
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Contact Intelligence:</strong> Research and profile potential connections before outreach</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Personalized Outreach:</strong> Craft emails that resonate with each person's interests and needs</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Meeting Preparation:</strong> Create briefing documents with conversation strategies</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Follow-up Management:</strong> Track commitments and next steps systematically</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Relationship Mapping:</strong> Visualize how connections relate to opportunities</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Opportunity Analysis */}
        <div className="space-y-4 border-l-4 border-primary pl-6">
          <div className="flex items-start gap-3">
            <TrendingUp className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Opportunity Analysis</h3>
              <p className="text-muted-foreground">Turn discussions into actionable intelligence:</p>
              <ul className="space-y-1 text-sm">
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Market Research:</strong> Deep dive into sectors and trends during conversations</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Competitive Analysis:</strong> Understand positioning and differentiation in real-time</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Risk Assessment:</strong> Identify potential challenges and mitigation strategies</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Scenario Planning:</strong> Model different outcomes and pathways</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Precedent Finding:</strong> Discover similar deals and their outcomes</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Meeting Intelligence */}
        <div className="space-y-4 border-l-4 border-primary pl-6">
          <div className="flex items-start gap-3">
            <MessageSquare className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Meeting Intelligence</h3>
              <p className="text-muted-foreground">Transform every advisory session into accumulated wisdom:</p>
              <ul className="space-y-1 text-sm">
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Recording & Transcription:</strong> Capture every insight from discussions</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Key Point Extraction:</strong> Identify action items and strategic insights</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Progress Tracking:</strong> Monitor advancement toward the $20M goal</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Pattern Documentation:</strong> Build a knowledge base of what works</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Learning Integration:</strong> Apply insights from past sessions to current challenges</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The Co-Intelligence Difference */}
      <section className="space-y-4 bg-card rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-primary">The Co-Intelligence Difference</h2>
        <p className="text-muted-foreground">
          This isn't about automation or AI doing work for you. It's about what happens when human strategic thinking 
          combines with AI analytical capabilities during active work sessions:
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              Multiplicative Effect
            </h3>
            <p className="text-sm text-muted-foreground">Results exceed what either party could achieve alone</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              Emergent Insights
            </h3>
            <p className="text-sm text-muted-foreground">Discoveries that arise from the collaboration itself</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              Accelerated Thinking
            </h3>
            <p className="text-sm text-muted-foreground">Move from idea to validated strategy in minutes</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              Connected Intelligence
            </h3>
            <p className="text-sm text-muted-foreground">Link insights across all ventures and opportunities</p>
          </div>
        </div>
      </section>

      {/* Practical Example */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Practical Example: Advisory Session Flow</h2>
        
        <div className="space-y-4">
          <div className="bg-card rounded-lg p-4 space-y-2">
            <h3 className="font-semibold text-primary">Before the Meeting</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Review previous commitments and progress</li>
              <li>• Research topics likely to be discussed</li>
              <li>• Prepare relevant frameworks and data</li>
            </ul>
          </div>
          
          <div className="bg-card rounded-lg p-4 space-y-2">
            <h3 className="font-semibold text-primary">During the Meeting</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Capture discussion points in real-time</li>
              <li>• Research questions as they arise</li>
              <li>• Provide alternative perspectives</li>
              <li>• Document decisions and rationale</li>
            </ul>
          </div>
          
          <div className="bg-card rounded-lg p-4 space-y-2">
            <h3 className="font-semibold text-primary">After the Meeting</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Create comprehensive meeting summary</li>
              <li>• Extract action items with owners</li>
              <li>• Draft follow-up communications</li>
              <li>• Update progress tracking</li>
              <li>• Add insights to knowledge base</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom Line */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">The Bottom Line</h2>
        <p className="text-lg">
          Jarvis as a strategic consultant means you're never alone in complex decisions. During every consulting session, 
          you have a partner who can research, analyze, document, and connect dots at the speed of thought.
        </p>
        <p className="text-lg font-semibold">
          The result? Better decisions, faster execution, and deliverables that demonstrate exceptional strategic thinking.
        </p>
        <p className="text-muted-foreground">
          This is collaborative intelligence - where human creativity and AI capabilities combine to create breakthrough 
          results that amplify your consulting effectiveness.
        </p>
      </section>

      {/* Navigation */}
      <div className="flex justify-center">
        <button
          onClick={() => {
            onNavigate("about-jarvis");
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
        >
          Back to About Jarvis
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}