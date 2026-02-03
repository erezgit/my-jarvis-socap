import { useState } from "react";
import { Search, Shield, Users, AlertTriangle, CheckCircle, ExternalLink, Database, Lock, Globe, Zap, Target, XCircle } from "lucide-react";

type ResearchView = "overview" | "competitors" | "deep-dive" | "privacy" | "chicken-egg" | "insights";

export default function Research() {
  const [activeView, setActiveView] = useState<ResearchView>("overview");

  const views: { id: ResearchView; label: string; icon: React.ElementType }[] = [
    { id: "overview", label: "Overview", icon: Search },
    { id: "competitors", label: "Competitors", icon: Users },
    { id: "deep-dive", label: "Dex vs Apollo", icon: Target },
    { id: "privacy", label: "Privacy & GDPR", icon: Shield },
    { id: "chicken-egg", label: "Cold Start Problem", icon: AlertTriangle },
    { id: "insights", label: "Key Insights", icon: Zap },
  ];

  return (
    <div className="h-full overflow-auto bg-[#0d1117]">
      {/* Header */}
      <div className="border-b border-[#30363d] bg-[#161b22] px-6 py-4">
        <div className="flex items-center gap-3">
          <Search className="w-6 h-6 text-[#7c3aed]" />
          <h1 className="text-xl font-semibold text-[#e6edf3]">Research & Competitive Analysis</h1>
        </div>
        <p className="text-sm text-[#8b949e] mt-1">
          Market research, competitor analysis, and strategic considerations for Socap
        </p>
      </div>

      {/* View Tabs */}
      <div className="border-b border-[#30363d] bg-[#161b22] px-6">
        <div className="flex gap-1 overflow-x-auto">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                  activeView === view.id
                    ? "text-[#7c3aed] border-b-2 border-[#7c3aed]"
                    : "text-[#8b949e] hover:text-[#e6edf3]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {view.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeView === "overview" && <OverviewView />}
        {activeView === "competitors" && <CompetitorsView />}
        {activeView === "deep-dive" && <DeepDiveView />}
        {activeView === "privacy" && <PrivacyView />}
        {activeView === "chicken-egg" && <ChickenEggView />}
        {activeView === "insights" && <InsightsView />}
      </div>
    </div>
  );
}

function OverviewView() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Research Scope</h2>
        <p className="text-[#8b949e] mb-4">
          This research explores the personal CRM and networking app landscape, analyzing how competitors
          handle data acquisition, privacy compliance, and the fundamental "cold start" challenge that
          all networking platforms face.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h3 className="text-[#7c3aed] font-medium mb-2">Key Questions</h3>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>• How do competitors build network data?</li>
              <li>• What's their approach to privacy/GDPR?</li>
              <li>• How do they solve the cold start problem?</li>
              <li>• What differentiates successful players?</li>
            </ul>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h3 className="text-[#06b6d4] font-medium mb-2">Competitors Analyzed</h3>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>• <strong>Dex</strong> - Personal CRM</li>
              <li>• <strong>Apollo.io</strong> - B2B Sales Platform</li>
              <li>• <strong>Clay</strong> - Data Enrichment</li>
              <li>• <strong>Monica</strong> - Open Source Personal CRM</li>
              <li>• <strong>Folk</strong> - Team CRM</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Market Landscape</h2>
        <p className="text-[#8b949e] mb-4">
          The personal CRM / relationship management space is fragmented, with solutions ranging from
          simple contact managers to AI-powered networking platforms. Key trends include:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-[#0d1117] rounded-lg border border-[#30363d]">
            <div className="text-2xl font-bold text-[#7c3aed]">$1.2B+</div>
            <div className="text-sm text-[#8b949e]">Personal CRM Market (2024)</div>
          </div>
          <div className="text-center p-4 bg-[#0d1117] rounded-lg border border-[#30363d]">
            <div className="text-2xl font-bold text-[#06b6d4]">23%</div>
            <div className="text-sm text-[#8b949e]">Annual Growth Rate</div>
          </div>
          <div className="text-center p-4 bg-[#0d1117] rounded-lg border border-[#30363d]">
            <div className="text-2xl font-bold text-[#3fb950]">65%</div>
            <div className="text-sm text-[#8b949e]">Users Want AI Features</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CompetitorsView() {
  const competitors = [
    {
      name: "Dex",
      url: "getdex.com",
      category: "Personal CRM",
      pricing: "$12-20/month",
      description: "Personal CRM that syncs with LinkedIn, email, and calendar. Focuses on helping professionals nurture relationships with reminders and notes.",
      dataApproach: [
        "LinkedIn profile sync via browser extension",
        "Email contact import (Gmail, Outlook)",
        "Calendar integration for meeting history",
        "Manual contact addition",
      ],
      privacyApproach: [
        "Privacy-first messaging",
        "Data stored on user's account only",
        "No data selling or sharing",
        "GDPR compliant",
      ],
      strengths: ["Clean UX", "LinkedIn integration", "Reminder system", "Mobile app"],
      weaknesses: ["Limited AI features", "No network visualization", "Single-user focus"],
    },
    {
      name: "Apollo.io",
      url: "apollo.io",
      category: "B2B Sales Platform",
      pricing: "$49-99/month",
      description: "Sales intelligence platform with 210M+ contacts database. Focuses on prospecting and outreach for sales teams.",
      dataApproach: [
        "Massive proprietary contact database (210M+)",
        "Web scraping and data partnerships",
        "User-contributed data (enrichment)",
        "Public data aggregation",
      ],
      privacyApproach: [
        "SOC 2 Type II certified",
        "ISO 27001 certified",
        "GDPR compliant with DPA",
        "Data opt-out process available",
      ],
      strengths: ["Huge database", "Email finding", "Sequence automation", "Intent data"],
      weaknesses: ["B2B focus only", "Not personal networking", "Data accuracy concerns"],
    },
    {
      name: "Clay",
      url: "clay.com",
      category: "Data Enrichment",
      pricing: "$149-349/month",
      description: "Data enrichment platform that pulls from 50+ data sources to build rich contact profiles for outreach.",
      dataApproach: [
        "Aggregates 50+ data providers",
        "Waterfall enrichment (tries multiple sources)",
        "API integrations",
        "AI-powered data synthesis",
      ],
      privacyApproach: [
        "Uses licensed data sources",
        "Customer owns their data",
        "GDPR compliance through partners",
        "Enterprise security features",
      ],
      strengths: ["Rich data", "Flexible workflows", "AI features", "Integrations"],
      weaknesses: ["Expensive", "Complex", "B2B focus", "Requires setup"],
    },
    {
      name: "Monica",
      url: "monicahq.com",
      category: "Personal CRM (Open Source)",
      pricing: "Free (self-hosted) or $9/month",
      description: "Open-source personal CRM for managing relationships with friends, family, and acquaintances. Privacy-focused by design.",
      dataApproach: [
        "100% manual data entry",
        "User owns all data",
        "Self-hosted option",
        "No automated imports",
      ],
      privacyApproach: [
        "Open source code",
        "Self-hosting available",
        "No data collection",
        "GDPR compliant by design",
      ],
      strengths: ["Privacy-first", "Open source", "Self-hostable", "No vendor lock-in"],
      weaknesses: ["Manual entry only", "Limited features", "No AI", "Small user base"],
    },
    {
      name: "Folk",
      url: "folk.app",
      category: "Team CRM",
      pricing: "$18-39/month",
      description: "Collaborative CRM for teams to manage contacts together. Focuses on simplicity and team workflows.",
      dataApproach: [
        "Chrome extension for capture",
        "Email sync",
        "LinkedIn scraping",
        "Team data sharing",
      ],
      privacyApproach: [
        "EU-based company",
        "GDPR native",
        "Team data isolation",
        "Data export available",
      ],
      strengths: ["Team collaboration", "Simple UX", "Quick capture", "Pipelines"],
      weaknesses: ["Team focus", "Limited AI", "No network mapping", "Basic reporting"],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Competitive Landscape</h2>
        <p className="text-[#8b949e]">
          Analysis of key players in the personal CRM, networking, and relationship management space.
        </p>
      </div>

      {competitors.map((comp) => (
        <div key={comp.name} className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-semibold text-[#e6edf3] flex items-center gap-2">
                {comp.name}
                <a href={`https://${comp.url}`} target="_blank" rel="noopener noreferrer"
                   className="text-[#8b949e] hover:text-[#7c3aed]">
                  <ExternalLink className="w-4 h-4" />
                </a>
              </h3>
              <p className="text-sm text-[#8b949e]">{comp.category} • {comp.pricing}</p>
            </div>
          </div>

          <p className="text-[#8b949e] mb-4">{comp.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
              <h4 className="text-[#06b6d4] font-medium mb-2 flex items-center gap-2">
                <Database className="w-4 h-4" />
                Data Acquisition
              </h4>
              <ul className="text-sm text-[#8b949e] space-y-1">
                {comp.dataApproach.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
              <h4 className="text-[#7c3aed] font-medium mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Privacy Approach
              </h4>
              <ul className="text-sm text-[#8b949e] space-y-1">
                {comp.privacyApproach.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <h4 className="text-[#3fb950] font-medium mb-2">Strengths</h4>
              <div className="flex flex-wrap gap-2">
                {comp.strengths.map((s, i) => (
                  <span key={i} className="text-xs bg-[#238636]/20 text-[#3fb950] px-2 py-1 rounded">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[#f85149] font-medium mb-2">Weaknesses</h4>
              <div className="flex flex-wrap gap-2">
                {comp.weaknesses.map((w, i) => (
                  <span key={i} className="text-xs bg-[#da3633]/20 text-[#f85149] px-2 py-1 rounded">
                    {w}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function DeepDiveView() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-[#7c3aed]" />
          Deep Dive: Dex vs Apollo
        </h2>
        <p className="text-[#8b949e]">
          Comprehensive analysis of two contrasting approaches to personal/professional networking.
          Dex represents the privacy-first personal CRM model. Apollo represents the aggressive data aggregation model.
          <strong className="text-[#e6edf3]"> This analysis is critical for Socap's strategic direction.</strong>
        </p>
      </div>

      {/* Comparison Summary */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Quick Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-[#30363d]">
                <th className="py-3 px-4 text-[#8b949e] font-medium">Metric</th>
                <th className="py-3 px-4 text-[#3fb950] font-medium">Dex</th>
                <th className="py-3 px-4 text-[#f85149] font-medium">Apollo</th>
              </tr>
            </thead>
            <tbody className="text-[#8b949e]">
              <tr className="border-b border-[#30363d]/50">
                <td className="py-3 px-4 font-medium text-[#e6edf3]">Company Size</td>
                <td className="py-3 px-4">2-9 employees</td>
                <td className="py-3 px-4">1,600+ employees</td>
              </tr>
              <tr className="border-b border-[#30363d]/50">
                <td className="py-3 px-4 font-medium text-[#e6edf3]">Funding</td>
                <td className="py-3 px-4">$309K (Y Combinator)</td>
                <td className="py-3 px-4">$251M raised, $1.6B valuation</td>
              </tr>
              <tr className="border-b border-[#30363d]/50">
                <td className="py-3 px-4 font-medium text-[#e6edf3]">Revenue</td>
                <td className="py-3 px-4">~$1-2M (estimated)</td>
                <td className="py-3 px-4">$150M ARR (2025)</td>
              </tr>
              <tr className="border-b border-[#30363d]/50">
                <td className="py-3 px-4 font-medium text-[#e6edf3]">Users</td>
                <td className="py-3 px-4">~10K-50K (estimated)</td>
                <td className="py-3 px-4">500K+ companies</td>
              </tr>
              <tr className="border-b border-[#30363d]/50">
                <td className="py-3 px-4 font-medium text-[#e6edf3]">Database</td>
                <td className="py-3 px-4">User's own contacts only</td>
                <td className="py-3 px-4">210M+ contacts</td>
              </tr>
              <tr className="border-b border-[#30363d]/50">
                <td className="py-3 px-4 font-medium text-[#e6edf3]">Pricing</td>
                <td className="py-3 px-4">$12-20/month</td>
                <td className="py-3 px-4">$49-99/month</td>
              </tr>
              <tr className="border-b border-[#30363d]/50">
                <td className="py-3 px-4 font-medium text-[#e6edf3]">Legal Issues</td>
                <td className="py-3 px-4 text-[#3fb950]">None found</td>
                <td className="py-3 px-4 text-[#f85149]">Multiple complaints, LinkedIn ban</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-[#e6edf3]">Data Selling</td>
                <td className="py-3 px-4 text-[#3fb950]">Never (subscription model)</td>
                <td className="py-3 px-4 text-[#f85149]">Core business model</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Dex Deep Dive */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#238636]/50">
        <h3 className="text-xl font-semibold text-[#3fb950] mb-4 flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          Dex (getdex.com) - The Privacy-First Model
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#06b6d4] font-medium mb-3">Company Profile</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>• <strong>Legal name:</strong> Dana HQ Inc.</li>
              <li>• <strong>Founded:</strong> 2019, San Francisco</li>
              <li>• <strong>YC batch:</strong> S19</li>
              <li>• <strong>Team size:</strong> 2-9 employees</li>
              <li>• <strong>Funding:</strong> $309K from YC, Amino Capital, ESO Fund, Tapas Capital, Republic (crowdfunding)</li>
            </ul>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#06b6d4] font-medium mb-3">Target Users</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>• Solopreneurs & freelancers</li>
              <li>• MBA students building networks</li>
              <li>• Angel investors & VCs</li>
              <li>• Creators & influencers</li>
              <li>• Professionals who value relationships</li>
            </ul>
          </div>
        </div>

        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d] mb-4">
          <h4 className="text-[#7c3aed] font-medium mb-3">Data Collection Methods</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h5 className="text-sm font-medium text-[#e6edf3] mb-2">LinkedIn Sync</h5>
              <ul className="text-sm text-[#8b949e] space-y-1">
                <li>• Browser extension scrapes LinkedIn</li>
                <li>• <strong>Only collects:</strong> Name + headline</li>
                <li>• Continuous sync for updates</li>
                <li>• No deep profile data</li>
              </ul>
            </div>
            <div>
              <h5 className="text-sm font-medium text-[#e6edf3] mb-2">Email Import</h5>
              <ul className="text-sm text-[#8b949e] space-y-1">
                <li>• Gmail & Outlook integration</li>
                <li>• Collects: email addresses, names</li>
                <li>• Third-party account info via OAuth</li>
                <li>• User explicitly triggers import</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#238636]/30">
          <h4 className="text-[#3fb950] font-medium mb-3">Privacy Approach (Why No Legal Issues)</h4>
          <ul className="text-sm text-[#8b949e] space-y-2">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
              <span><strong>Subscription-based revenue</strong> - no incentive to monetize data</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
              <span><strong>Never sells data</strong> - explicitly stated in privacy policy</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
              <span><strong>User owns data</strong> - can export and delete anytime</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
              <span><strong>Minimal data collection</strong> - only what's needed for features</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
              <span><strong>Security:</strong> AES256 encryption at rest, TLS in transit, US servers (SOC 2/ISO 27001)</span>
            </li>
          </ul>
        </div>

        <div className="mt-4 bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
          <h4 className="text-[#3fb950] font-medium mb-2">Legal Status</h4>
          <p className="text-sm text-[#8b949e]">
            <strong>Zero lawsuits or GDPR complaints found.</strong> Only found one Trustpilot complaint
            about data retention after account deletion, but no regulatory action.
            The subscription model removes the conflict of interest that causes most data privacy issues.
          </p>
        </div>
      </div>

      {/* Apollo Deep Dive */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#da3633]/50">
        <h3 className="text-xl font-semibold text-[#f85149] mb-4 flex items-center gap-2">
          <XCircle className="w-5 h-5" />
          Apollo.io - The Aggressive Data Model
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#06b6d4] font-medium mb-3">Company Profile</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>• <strong>Founded:</strong> 2015, San Francisco</li>
              <li>• <strong>Team size:</strong> 1,600+ employees</li>
              <li>• <strong>Valuation:</strong> $1.6B</li>
              <li>• <strong>Funding:</strong> $251.3M raised</li>
              <li>• <strong>Revenue:</strong> $150M ARR (2025), 752% growth 2021-2024</li>
            </ul>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#06b6d4] font-medium mb-3">Target Users</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>• B2B sales teams</li>
              <li>• SDRs and account executives</li>
              <li>• Marketing teams</li>
              <li>• Recruiters</li>
              <li>• 500K+ companies use Apollo</li>
            </ul>
          </div>
        </div>

        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d] mb-4">
          <h4 className="text-[#7c3aed] font-medium mb-3">Data Collection Methods</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h5 className="text-sm font-medium text-[#e6edf3] mb-2">Data Contributor Network</h5>
              <ul className="text-sm text-[#8b949e] space-y-1">
                <li>• <strong>2M+ contributors</strong> who upload contacts</li>
                <li>• When you link mailbox/calendar...</li>
                <li>• ToS allows Apollo to extract contact data</li>
                <li>• Data becomes part of commercial database</li>
              </ul>
            </div>
            <div>
              <h5 className="text-sm font-medium text-[#e6edf3] mb-2">Other Sources</h5>
              <ul className="text-sm text-[#8b949e] space-y-1">
                <li>• Public data crawling (web scraping)</li>
                <li>• Third-party data providers</li>
                <li>• User email/calendar analysis</li>
                <li>• <strong>Result:</strong> 210M+ contacts, 35M companies</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#da3633]/30 mb-4">
          <h4 className="text-[#f85149] font-medium mb-3">Critical Consent Issue</h4>
          <p className="text-sm text-[#8b949e] mb-3">
            When users link their mailbox to Apollo, the ToS states:
          </p>
          <blockquote className="text-sm text-[#8b949e] italic border-l-2 border-[#f85149] pl-4 mb-3">
            "You grant Apollo a non-exclusive, royalty-free license to use the data from your integrated
            accounts to grow, enrich, and verify the Contributor Database."
          </blockquote>
          <p className="text-sm text-[#f85149]">
            This means your contacts' data (people who never signed up for Apollo) becomes part of their
            commercial database that they sell to other companies.
          </p>
        </div>

        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#da3633]/30">
          <h4 className="text-[#f85149] font-medium mb-3">Legal Issues & Problems</h4>
          <div className="space-y-3">
            <div className="flex items-start gap-2 text-sm text-[#8b949e]">
              <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
              <span><strong>2018 Data Breach:</strong> 212M contacts, 9B data points exposed (unsecured database)</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-[#8b949e]">
              <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
              <span><strong>NOYB GDPR Complaints:</strong> Filed against Apollo, Luxembourg CNPD dismissed due to "no EU presence"</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-[#8b949e]">
              <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
              <span><strong>NOYB Appeal:</strong> Currently at administrative tribunal (ongoing)</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-[#8b949e]">
              <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
              <span><strong>LinkedIn Ban (March 2025):</strong> 265K+ European sales teams affected. Apollo no longer works with LinkedIn.</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-[#8b949e]">
              <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
              <span><strong>Swiss Data Protection:</strong> UK specialist filed complaint, pending</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-[#8b949e]">
              <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
              <span><strong>Registered Data Broker:</strong> In CA, OR, TX, VT (required due to their practices)</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-[#8b949e]">
              <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
              <span><strong>Listed in "Top 100 Most Aggressive Data Sellers"</strong> by privacy advocacy groups</span>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-[#da3633]/10 rounded-lg p-4 border border-[#da3633]/30">
          <h4 className="text-[#f85149] font-medium mb-2">Why Apollo Survives Despite This</h4>
          <ul className="text-sm text-[#8b949e] space-y-2">
            <li>• <strong>Scale protects them:</strong> Too big, too many customers to easily shut down</li>
            <li>• <strong>Legal resources:</strong> $1.6B valuation means massive legal budget</li>
            <li>• <strong>Jurisdiction hopping:</strong> US company, claims no EU presence</li>
            <li>• <strong>Value proposition:</strong> Users willing to overlook issues for the data</li>
          </ul>
        </div>
      </div>

      {/* Strategic Implications for Socap */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#7c3aed]/50">
        <h3 className="text-xl font-semibold text-[#7c3aed] mb-4">Strategic Implications for Socap</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">Follow the Dex Model</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>• Subscription-based revenue (no data selling)</li>
              <li>• Minimal data collection (name + headline)</li>
              <li>• User owns their data</li>
              <li>• Never share between users without consent</li>
              <li>• Privacy as a marketing feature</li>
            </ul>
          </div>

          <div className="bg-[#da3633]/10 rounded-lg p-4 border border-[#da3633]/30">
            <h4 className="text-[#f85149] font-medium mb-2">Avoid the Apollo Model</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>• No "contributor network" data pooling</li>
              <li>• No selling contact data</li>
              <li>• No scraping without consent</li>
              <li>• Don't claim contacts own you data via ToS</li>
              <li>• Socap can't afford Apollo's legal budget</li>
            </ul>
          </div>
        </div>

        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#7c3aed]/30">
          <h4 className="text-[#7c3aed] font-medium mb-3">The Key Insight</h4>
          <p className="text-[#8b949e] text-sm mb-3">
            Dex proves you can build a sustainable personal CRM business on $12-20/month subscriptions
            without ever touching the gray areas of data privacy. Apollo proves that aggressive data
            practices lead to legal challenges, platform bans, and regulatory scrutiny.
          </p>
          <p className="text-[#e6edf3] font-medium">
            For Socap: The Dex model is both more ethical AND more sustainable for a startup.
            You can compete on features (goal-oriented networking, warm path discovery, gamification)
            rather than competing on who has the most data.
          </p>
        </div>
      </div>

      {/* Sources */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Research Sources</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#8b949e]">
          <div>
            <h4 className="text-[#06b6d4] font-medium mb-2">Dex Sources</h4>
            <ul className="space-y-1">
              <li>• Y Combinator company directory</li>
              <li>• Dex official privacy policy</li>
              <li>• Crunchbase funding data</li>
              <li>• Trustpilot reviews</li>
              <li>• Product Hunt launch</li>
            </ul>
          </div>
          <div>
            <h4 className="text-[#06b6d4] font-medium mb-2">Apollo Sources</h4>
            <ul className="space-y-1">
              <li>• NOYB complaint filings (noyb.eu)</li>
              <li>• TechCrunch & VentureBeat articles</li>
              <li>• Apollo official ToS and privacy policy</li>
              <li>• LinkedIn platform updates (March 2025)</li>
              <li>• HaveIBeenPwned breach records</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function PrivacyView() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Globe className="w-5 h-5 text-[#7c3aed]" />
          Privacy Regulations Overview
        </h2>
        <p className="text-[#8b949e] mb-4">
          Any networking app handling personal contact data must navigate complex privacy regulations.
          Here's what applies to Socap:
        </p>
      </div>

      {/* GDPR Section */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">GDPR (EU/EEA)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#f85149] font-medium mb-2">Key Requirements</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>• <strong>Lawful Basis:</strong> Need consent OR legitimate interest for processing</li>
              <li>• <strong>Data Minimization:</strong> Only collect what's necessary</li>
              <li>• <strong>Right to Access:</strong> Users can request their data</li>
              <li>• <strong>Right to Erasure:</strong> Users can request deletion</li>
              <li>• <strong>Data Portability:</strong> Users can export their data</li>
              <li>• <strong>Consent Clarity:</strong> Must be explicit, not bundled</li>
            </ul>
          </div>
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#3fb950] font-medium mb-2">For Socap This Means</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>• User explicitly consents to contact import</li>
              <li>• Contacts stored about others need legitimate interest basis</li>
              <li>• Must offer data export and deletion</li>
              <li>• Third-party contacts have rights too</li>
              <li>• Need clear privacy policy explaining data use</li>
              <li>• Consider Data Protection Officer if scaling in EU</li>
            </ul>
          </div>
        </div>
      </div>

      {/* CCPA Section */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">CCPA (California)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#f85149] font-medium mb-2">Key Requirements</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>• <strong>Right to Know:</strong> What data is collected and why</li>
              <li>• <strong>Right to Delete:</strong> Request data deletion</li>
              <li>• <strong>Right to Opt-Out:</strong> Of sale of personal info</li>
              <li>• <strong>Non-Discrimination:</strong> Can't penalize users for exercising rights</li>
            </ul>
          </div>
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#3fb950] font-medium mb-2">For Socap This Means</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>• Clear disclosure of data practices</li>
              <li>• "Do Not Sell" option if monetizing data</li>
              <li>• Applies if any California users</li>
              <li>• Less strict than GDPR but still significant</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Third-Party Data Challenge */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#f0883e]" />
          The Third-Party Contact Challenge
        </h3>
        <p className="text-[#8b949e] mb-4">
          The biggest privacy complexity for Socap: <strong>you're storing data about people who never
          signed up</strong>. When User A imports their contacts, you have data about User B who never
          consented.
        </p>

        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f0883e]/30">
          <h4 className="text-[#f0883e] font-medium mb-2">How Competitors Handle This</h4>
          <ul className="text-sm text-[#8b949e] space-y-2">
            <li>• <strong>Dex:</strong> User's personal data only, not shared with others</li>
            <li>• <strong>Apollo:</strong> Uses "legitimate interest" basis, offers opt-out</li>
            <li>• <strong>Monica:</strong> Self-hosted = no third-party concerns</li>
            <li>• <strong>LinkedIn:</strong> Users agree contacts may import them via ToS</li>
          </ul>
        </div>

        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d] mt-4">
          <h4 className="text-[#7c3aed] font-medium mb-2">Recommended Approach for Socap</h4>
          <ul className="text-sm text-[#8b949e] space-y-2">
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" /> Store third-party contacts as "private notes" not public profiles</li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" /> Don't share contact data between users unless both consent</li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" /> Offer opt-out mechanism (email to request removal)</li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" /> Claim "legitimate interest" for personal networking</li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" /> Be transparent in privacy policy about data practices</li>
          </ul>
        </div>
      </div>

      {/* Compliance Checklist */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Compliance Checklist</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="text-[#06b6d4] font-medium">Day 1 Requirements</h4>
            {[
              "Privacy policy page",
              "Cookie consent banner",
              "Data deletion request process",
              "Clear consent for data import",
              "Secure data storage (encryption)",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-[#8b949e]">
                <CheckCircle className="w-4 h-4 text-[#3fb950]" />
                {item}
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <h4 className="text-[#7c3aed] font-medium">As You Scale</h4>
            {[
              "Data Processing Agreement (DPA)",
              "SOC 2 Type II certification",
              "GDPR representative in EU",
              "Privacy impact assessment",
              "Regular security audits",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-[#8b949e]">
                <div className="w-4 h-4 rounded-full border border-[#8b949e]" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ChickenEggView() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#f0883e]" />
          The Cold Start Problem
        </h2>
        <p className="text-[#8b949e]">
          Socap's AI value proposition depends on having rich network data. But to get users to import
          their networks, you need to show value. This is the classic chicken-and-egg problem.
        </p>
      </div>

      {/* The Problem */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">The Core Tension</h3>
        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f0883e]/30 mb-4">
          <div className="text-center space-y-4">
            <div className="text-[#f0883e] font-medium">
              AI recommendations require data → Data requires user trust → Trust requires proven value → Value requires AI
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#f85149] font-medium mb-2">Without Network Data</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>• AI can't find warm paths</li>
              <li>• No network visualization to show</li>
              <li>• Can't identify connection patterns</li>
              <li>• Product feels empty</li>
            </ul>
          </div>
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#f85149] font-medium mb-2">Why Users Hesitate</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>• Privacy concerns</li>
              <li>• Effort of importing/tagging</li>
              <li>• Unclear immediate benefit</li>
              <li>• LinkedIn fatigue</li>
            </ul>
          </div>
        </div>
      </div>

      {/* How Competitors Solve It */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">How Competitors Solve It</h3>

        <div className="space-y-4">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#7c3aed] font-medium mb-2">Dex: Immediate Value First</h4>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• LinkedIn sync is one-click, immediate visualization</li>
              <li>• Relationship reminders work even with few contacts</li>
              <li>• Notes and history are valuable from Day 1</li>
              <li>• <span className="text-[#3fb950]">Strategy: Value before AI</span></li>
            </ul>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#7c3aed] font-medium mb-2">Apollo: Pre-built Database</h4>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• 210M+ contacts already in system</li>
              <li>• Value exists before user adds anything</li>
              <li>• User's own data enriches the base</li>
              <li>• <span className="text-[#3fb950]">Strategy: Network effects from Day 0</span></li>
            </ul>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#7c3aed] font-medium mb-2">Clay: Gradual Enrichment</h4>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• Start with a small list, show enrichment magic</li>
              <li>• Wow factor from first few contacts</li>
              <li>• Build trust incrementally</li>
              <li>• <span className="text-[#3fb950]">Strategy: Small wins build trust</span></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Recommended Strategies */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Recommended Strategies for Socap</h3>

        <div className="space-y-4">
          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">1. Value Before Data</h4>
            <p className="text-sm text-[#8b949e]">
              Offer something useful that doesn't require network import. Goal setting, networking tips,
              event discovery. Let users experience the app before asking for their contacts.
            </p>
          </div>

          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">2. Minimal Viable Network</h4>
            <p className="text-sm text-[#8b949e]">
              Start with just 10-20 key contacts. Show powerful insights on a small set to prove value,
              then expand. "Add your 10 most important professional contacts" is less scary than "Import everything."
            </p>
          </div>

          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">3. Progressive Disclosure</h4>
            <p className="text-sm text-[#8b949e]">
              Unlock features as users add more data. "Add 5 more contacts to unlock network mapping."
              Gamification creates motivation and shows value incrementally.
            </p>
          </div>

          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">4. Demo Mode with Fake Data</h4>
            <p className="text-sm text-[#8b949e]">
              Show what the app looks like with a full network. Let users explore a demo account
              with sample data to understand the value before committing their own data.
            </p>
          </div>

          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">5. Community/Events First</h4>
            <p className="text-sm text-[#8b949e]">
              Start with events as the entry point. Users meet people at events, then track those
              connections in Socap. The network builds organically from new connections, not imports.
            </p>
          </div>
        </div>
      </div>

      {/* Critical Questions */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#f0883e]/30">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Critical Questions to Answer</h3>
        <ul className="text-[#8b949e] space-y-3">
          <li className="flex items-start gap-2">
            <span className="text-[#f0883e]">?</span>
            What's the minimum viable network size for AI to provide useful recommendations?
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#f0883e]">?</span>
            Can we provide value with 0 contacts? (Goal tracking, networking tips, event discovery)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#f0883e]">?</span>
            What's the killer feature that works without any imported data?
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#f0883e]">?</span>
            Should events be the entry point rather than contact import?
          </li>
        </ul>
      </div>
    </div>
  );
}

function InsightsView() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#7c3aed]" />
          Key Research Insights
        </h2>
        <p className="text-[#8b949e]">
          Synthesized findings and strategic recommendations from the competitive and market analysis.
        </p>
      </div>

      {/* Key Findings */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Findings</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#7c3aed]/20 flex items-center justify-center flex-shrink-0">
              <span className="text-[#7c3aed] font-bold">1</span>
            </div>
            <div>
              <h4 className="text-[#e6edf3] font-medium">No One Does "Goal-Oriented Networking" Well</h4>
              <p className="text-sm text-[#8b949e] mt-1">
                Competitors focus on relationship maintenance (Dex) or sales prospecting (Apollo).
                Socap's goal-first approach is genuinely differentiated.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#7c3aed]/20 flex items-center justify-center flex-shrink-0">
              <span className="text-[#7c3aed] font-bold">2</span>
            </div>
            <div>
              <h4 className="text-[#e6edf3] font-medium">Privacy is a Feature, Not a Constraint</h4>
              <p className="text-sm text-[#8b949e] mt-1">
                Monica (open source, self-hosted) has a loyal following despite limited features.
                Privacy-first can be a selling point against Apollo's data-hungry approach.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#7c3aed]/20 flex items-center justify-center flex-shrink-0">
              <span className="text-[#7c3aed] font-bold">3</span>
            </div>
            <div>
              <h4 className="text-[#e6edf3] font-medium">LinkedIn Integration is Table Stakes</h4>
              <p className="text-sm text-[#8b949e] mt-1">
                Every competitor offers LinkedIn sync. It's the fastest path to network data.
                But LinkedIn limits API access, so browser extensions are common workaround.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#7c3aed]/20 flex items-center justify-center flex-shrink-0">
              <span className="text-[#7c3aed] font-bold">4</span>
            </div>
            <div>
              <h4 className="text-[#e6edf3] font-medium">The Value Gap is Real</h4>
              <p className="text-sm text-[#8b949e] mt-1">
                Reviews of personal CRMs consistently mention: "Great idea but I stopped using it."
                The habit loop is weak. Socap's gamification and goal tracking could solve this.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Socap Differentiators */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Socap's Potential Differentiators</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">Goal-First Architecture</h4>
            <p className="text-sm text-[#8b949e]">
              "I want to find a co-founder" vs "Here's everyone I know." Unique positioning.
            </p>
          </div>
          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">Warm Path Discovery</h4>
            <p className="text-sm text-[#8b949e]">
              AI-powered intro chains. Apollo finds contacts; Socap finds paths TO contacts.
            </p>
          </div>
          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">Events Integration</h4>
            <p className="text-sm text-[#8b949e]">
              Pre/post event optimization. Most CRMs ignore events entirely.
            </p>
          </div>
          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">Gamification</h4>
            <p className="text-sm text-[#8b949e]">
              Network health scores, streaks, achievements. Solves the "I stopped using it" problem.
            </p>
          </div>
        </div>
      </div>

      {/* Strategic Recommendations */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Strategic Recommendations</h3>
        <div className="space-y-4">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#7c3aed]/30">
            <h4 className="text-[#7c3aed] font-medium mb-2">MVP Focus: Events + Goals</h4>
            <p className="text-sm text-[#8b949e]">
              Start with events as entry point. User sets a goal ("find 3 potential investors"),
              attends events, logs connections, tracks progress. Build network organically vs bulk import.
            </p>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#7c3aed]/30">
            <h4 className="text-[#7c3aed] font-medium mb-2">Privacy as Positioning</h4>
            <p className="text-sm text-[#8b949e]">
              Market as "your private network coach" vs Apollo's "we know everyone."
              GDPR compliance isn't just legal—it's marketing.
            </p>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#7c3aed]/30">
            <h4 className="text-[#7c3aed] font-medium mb-2">Delay LinkedIn Import</h4>
            <p className="text-sm text-[#8b949e]">
              Counter-intuitive: don't build LinkedIn sync first. Start with manual entry + events.
              Prove value with small networks, then add bulk import once users are hooked.
            </p>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#7c3aed]/30">
            <h4 className="text-[#7c3aed] font-medium mb-2">Demo Mode for Onboarding</h4>
            <p className="text-sm text-[#8b949e]">
              Show a rich demo network to new users. Let them feel the product before asking
              for their data. Reduces cold start friction.
            </p>
          </div>
        </div>
      </div>

      {/* Next Research Areas */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Next Research Areas</h3>
        <ul className="text-[#8b949e] space-y-2">
          <li>• User interviews: Why do people stop using personal CRMs?</li>
          <li>• Technical: LinkedIn API limitations and workarounds</li>
          <li>• Legal: Specific GDPR requirements for contact data processing</li>
          <li>• Competition: Deep dive on Clay's data enrichment approach</li>
          <li>• Market: Event networking apps (Bizzabo, Brella, Grip)</li>
        </ul>
      </div>
    </div>
  );
}
