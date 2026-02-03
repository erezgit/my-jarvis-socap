import { useState } from "react";
import { Scale, AlertTriangle, CheckCircle, XCircle, AlertCircle, Globe, Shield, FileText, Users, Link2, ExternalLink } from "lucide-react";

type AnalysisView = "overview" | "usecase1" | "usecase2" | "usecase3" | "platforms" | "recommendations";

export default function LegalAnalysis() {
  const [activeView, setActiveView] = useState<AnalysisView>("overview");

  const views: { id: AnalysisView; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "usecase1", label: "Use Case 1: My Contacts" },
    { id: "usecase2", label: "Use Case 2: 2nd Degree" },
    { id: "usecase3", label: "Use Case 3: Cross-User" },
    { id: "platforms", label: "Platform Rules" },
    { id: "recommendations", label: "Recommendations" },
  ];

  return (
    <div className="h-full overflow-auto bg-[#0d1117]">
      {/* Header */}
      <div className="border-b border-[#30363d] bg-[#161b22] px-6 py-4">
        <div className="flex items-center gap-3">
          <Scale className="w-6 h-6 text-[#7c3aed]" />
          <h1 className="text-xl font-semibold text-[#e6edf3]">Legal Analysis: Data Collection & Sharing</h1>
        </div>
        <p className="text-sm text-[#8b949e] mt-1">
          Deep dive into privacy regulations across EU, US, and Israel for each Socap use case
        </p>
      </div>

      {/* View Tabs */}
      <div className="border-b border-[#30363d] bg-[#161b22] px-6">
        <div className="flex gap-1 overflow-x-auto">
          {views.map((view) => (
            <button
              key={view.id}
              onClick={() => setActiveView(view.id)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                activeView === view.id
                  ? "text-[#7c3aed] border-b-2 border-[#7c3aed]"
                  : "text-[#8b949e] hover:text-[#e6edf3]"
              }`}
            >
              {view.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeView === "overview" && <OverviewView />}
        {activeView === "usecase1" && <UseCase1View />}
        {activeView === "usecase2" && <UseCase2View />}
        {activeView === "usecase3" && <UseCase3View />}
        {activeView === "platforms" && <PlatformsView />}
        {activeView === "recommendations" && <RecommendationsView />}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: "allowed" | "restricted" | "prohibited" | "unclear" }) {
  const config = {
    allowed: { icon: CheckCircle, color: "text-[#3fb950]", bg: "bg-[#238636]/20", label: "Allowed" },
    restricted: { icon: AlertCircle, color: "text-[#f0883e]", bg: "bg-[#f0883e]/20", label: "Restricted" },
    prohibited: { icon: XCircle, color: "text-[#f85149]", bg: "bg-[#da3633]/20", label: "Prohibited" },
    unclear: { icon: AlertTriangle, color: "text-[#8b949e]", bg: "bg-[#8b949e]/20", label: "Unclear" },
  };
  const { icon: Icon, color, bg, label } = config[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${bg} ${color}`}>
      <Icon className="w-3.5 h-3.5" />
      {label}
    </span>
  );
}

function OverviewView() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">The Three Use Cases</h2>
        <p className="text-[#8b949e] mb-4">
          We've identified three distinct data collection scenarios for Socap, each with different
          legal implications across jurisdictions.
        </p>

        <div className="space-y-4">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#238636]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#3fb950] font-bold">1</span>
              </div>
              <div>
                <h3 className="text-[#e6edf3] font-medium">First-Degree Contacts (My Contacts)</h3>
                <p className="text-sm text-[#8b949e] mt-1">
                  User imports their own LinkedIn, WhatsApp, and Gmail contacts. Socap enriches,
                  analyzes, and recommends actions. Emails are drafted for user to send.
                </p>
                <div className="mt-2">
                  <StatusBadge status="restricted" />
                  <span className="text-xs text-[#8b949e] ml-2">Generally allowed with proper consent and transparency</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#f0883e]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#f0883e] font-bold">2</span>
              </div>
              <div>
                <h3 className="text-[#e6edf3] font-medium">Second-Degree Contacts (Friends of Friends)</h3>
                <p className="text-sm text-[#8b949e] mt-1">
                  Accessing contacts of my contacts (e.g., LinkedIn connections of my connections)
                  to find relevant paths to target individuals.
                </p>
                <div className="mt-2">
                  <StatusBadge status="prohibited" />
                  <span className="text-xs text-[#8b949e] ml-2">Major legal barriers in all jurisdictions</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#da3633]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#f85149] font-bold">3</span>
              </div>
              <div>
                <h3 className="text-[#e6edf3] font-medium">Cross-User Network Sharing</h3>
                <p className="text-sm text-[#8b949e] mt-1">
                  User A and User B both import their networks. If User A's contact could help
                  User B's goal, we surface that connection to User B.
                </p>
                <div className="mt-2">
                  <StatusBadge status="prohibited" />
                  <span className="text-xs text-[#8b949e] ml-2">Requires explicit consent from the shared contact</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Jurisdiction Summary */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Quick Jurisdiction Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#30363d]">
                <th className="text-left py-3 px-4 text-[#8b949e] font-medium">Use Case</th>
                <th className="text-center py-3 px-4 text-[#8b949e] font-medium">EU (GDPR)</th>
                <th className="text-center py-3 px-4 text-[#8b949e] font-medium">US (CCPA)</th>
                <th className="text-center py-3 px-4 text-[#8b949e] font-medium">Israel (PPL)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#30363d]/50">
                <td className="py-3 px-4 text-[#e6edf3]">1. My Contacts</td>
                <td className="py-3 px-4 text-center"><StatusBadge status="restricted" /></td>
                <td className="py-3 px-4 text-center"><StatusBadge status="allowed" /></td>
                <td className="py-3 px-4 text-center"><StatusBadge status="restricted" /></td>
              </tr>
              <tr className="border-b border-[#30363d]/50">
                <td className="py-3 px-4 text-[#e6edf3]">2. 2nd Degree</td>
                <td className="py-3 px-4 text-center"><StatusBadge status="prohibited" /></td>
                <td className="py-3 px-4 text-center"><StatusBadge status="restricted" /></td>
                <td className="py-3 px-4 text-center"><StatusBadge status="prohibited" /></td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-[#e6edf3]">3. Cross-User</td>
                <td className="py-3 px-4 text-center"><StatusBadge status="prohibited" /></td>
                <td className="py-3 px-4 text-center"><StatusBadge status="prohibited" /></td>
                <td className="py-3 px-4 text-center"><StatusBadge status="prohibited" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Key Sources */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Legal Sources</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="https://www.edpb.europa.eu/system/files/2024-10/edpb_guidelines_202401_legitimateinterest_en.pdf"
             target="_blank" rel="noopener noreferrer"
             className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d] hover:border-[#7c3aed] transition-colors">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="w-4 h-4 text-[#7c3aed]" />
              <span className="text-[#e6edf3] font-medium">EDPB Guidelines 2024</span>
            </div>
            <p className="text-xs text-[#8b949e]">New legitimate interest guidance from EU Data Protection Board</p>
          </a>
          <a href="https://oag.ca.gov/privacy/ccpa"
             target="_blank" rel="noopener noreferrer"
             className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d] hover:border-[#7c3aed] transition-colors">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-[#06b6d4]" />
              <span className="text-[#e6edf3] font-medium">CCPA/CPRA</span>
            </div>
            <p className="text-xs text-[#8b949e]">California Consumer Privacy Act official guidance</p>
          </a>
          <a href="https://www.dlapiperdataprotection.com/index.html?t=law&c=IL"
             target="_blank" rel="noopener noreferrer"
             className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d] hover:border-[#7c3aed] transition-colors">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-4 h-4 text-[#3fb950]" />
              <span className="text-[#e6edf3] font-medium">Israel PPL</span>
            </div>
            <p className="text-xs text-[#8b949e]">Protection of Privacy Law 5741-1981</p>
          </a>
        </div>
      </div>
    </div>
  );
}

function UseCase1View() {
  return (
    <div className="space-y-6 max-w-4xl">
      {/* Use Case Description */}
      <div className="bg-[#238636]/10 rounded-lg p-6 border border-[#238636]/30">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-2 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-[#3fb950]" />
          Use Case 1: First-Degree Contacts (My Contacts)
        </h2>
        <p className="text-[#8b949e]">
          User logs into Socap, grants permission to import LinkedIn, WhatsApp, and Gmail contacts.
          Socap stores these contacts, enriches them with publicly available data, analyzes them
          against user's goals, and recommends people to approach with draft emails.
        </p>
      </div>

      {/* The Core Question */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">The Core Legal Question</h3>
        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f0883e]/30">
          <p className="text-[#f0883e] font-medium">
            When User A imports their contacts, you are storing personal data about User B, User C,
            User D... who never signed up for Socap and never gave consent.
          </p>
        </div>
        <p className="text-[#8b949e] mt-4">
          This is NOT just "your contacts" from a legal perspective. Each contact is a data subject
          with their own privacy rights. You need a lawful basis to process their data.
        </p>
      </div>

      {/* GDPR Analysis */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <div className="flex items-center gap-3 mb-4">
          <Globe className="w-5 h-5 text-[#7c3aed]" />
          <h3 className="text-lg font-semibold text-[#e6edf3]">EU / GDPR Analysis</h3>
          <StatusBadge status="restricted" />
        </div>

        <div className="space-y-4">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#3fb950] font-medium mb-2">What's Allowed</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                <span>Storing contacts as <strong>private notes</strong> for the user's personal relationship management (legitimate interest)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                <span>Enriching with <strong>publicly available</strong> professional data (company, title from public LinkedIn profiles)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                <span>Sending <strong>one-to-one emails</strong> from the user (not bulk marketing)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                <span>AI analysis and recommendations shown <strong>only to the user who imported</strong></span>
              </li>
            </ul>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#f85149] font-medium mb-2">What's NOT Allowed</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
                <span>Sending <strong>marketing emails</strong> to contacts without their explicit consent</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
                <span>Sharing contact data with <strong>other Socap users</strong> (see Use Case 3)</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
                <span>Creating <strong>public profiles</strong> of contacts that others can see</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-[#f85149] mt-0.5 flex-shrink-0" />
                <span>Using contacts for <strong>ad targeting</strong> or selling to third parties</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#7c3aed]/30">
            <h4 className="text-[#7c3aed] font-medium mb-2">Required Compliance Steps</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              <li>1. Document your <strong>legitimate interest assessment</strong> (EDPB 2024 guidelines require this)</li>
              <li>2. Provide <strong>opt-out mechanism</strong> for contacts who want to be removed</li>
              <li>3. Clear <strong>privacy policy</strong> explaining how contact data is processed</li>
              <li>4. <strong>Data minimization</strong>: only collect what's necessary</li>
              <li>5. <strong>Transparency</strong>: if a contact asks, you must explain what data you hold</li>
            </ul>
          </div>
        </div>
      </div>

      {/* US/CCPA Analysis */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="w-5 h-5 text-[#06b6d4]" />
          <h3 className="text-lg font-semibold text-[#e6edf3]">US / CCPA Analysis</h3>
          <StatusBadge status="allowed" />
        </div>

        <p className="text-[#8b949e] mb-4">
          CCPA/CPRA is more permissive for first-degree contacts. The key requirement is transparency
          and providing opt-out rights if you "sell" or "share" personal information.
        </p>

        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
          <h4 className="text-[#f0883e] font-medium mb-2">Important: B2B Exemption Expired</h4>
          <p className="text-sm text-[#8b949e]">
            As of January 1, 2023, the CCPA B2B exemption expired. Business contacts now have the same
            privacy rights as consumers. If any of your users or their contacts are California residents,
            CCPA fully applies.
          </p>
        </div>

        <div className="mt-4 space-y-2">
          <h4 className="text-[#e6edf3] font-medium">Requirements</h4>
          <ul className="text-sm text-[#8b949e] space-y-1">
            <li>• Privacy policy disclosing data collection practices</li>
            <li>• Right to delete upon request</li>
            <li>• Right to know what data is collected</li>
            <li>• "Do Not Sell/Share" option if you monetize contact data</li>
          </ul>
        </div>
      </div>

      {/* Israel Analysis */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-5 h-5 text-[#3fb950]" />
          <h3 className="text-lg font-semibold text-[#e6edf3]">Israel / PPL Analysis</h3>
          <StatusBadge status="restricted" />
        </div>

        <p className="text-[#8b949e] mb-4">
          Israel's Protection of Privacy Law has unique requirements, especially around database registration.
          <strong> Amendment 13 (effective August 2025)</strong> significantly strengthens requirements.
        </p>

        <div className="space-y-4">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#f0883e] font-medium mb-2">Database Registration Required</h4>
            <p className="text-sm text-[#8b949e]">
              Under Israeli law, you must register your database with the Privacy Protection Authority (PPA).
              This includes declaring the purposes for data collection and who has access.
            </p>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#e6edf3] font-medium mb-2">Consent Requirements</h4>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• Must inform users if providing data is mandatory or voluntary</li>
              <li>• Must disclose the purpose of data collection</li>
              <li>• Must identify to whom data will be disclosed</li>
              <li>• Must inform about consequences of refusing to provide data</li>
            </ul>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#7c3aed] font-medium mb-2">Amendment 13 (August 2025)</h4>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• New rights for data subjects to access and correct data</li>
              <li>• May require appointing a Data Protection Officer</li>
              <li>• Enhanced security requirements (Data Security Regulations)</li>
              <li>• More detailed database registration requirements</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="bg-[#238636]/10 rounded-lg p-6 border border-[#238636]/30">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-3">Bottom Line for Use Case 1</h3>
        <p className="text-[#8b949e] mb-4">
          <strong className="text-[#3fb950]">This use case is viable</strong> with proper compliance measures:
        </p>
        <ul className="text-sm text-[#8b949e] space-y-2">
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5" />
            Store contacts as private CRM data, not shared profiles
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5" />
            Use "legitimate interest" as legal basis (document your assessment)
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5" />
            Provide clear opt-out mechanism for contacts
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5" />
            Limit emails to one-to-one outreach, not bulk marketing
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5" />
            Register database in Israel (PPL requirement)
          </li>
        </ul>
      </div>
    </div>
  );
}

function UseCase2View() {
  return (
    <div className="space-y-6 max-w-4xl">
      {/* Use Case Description */}
      <div className="bg-[#da3633]/10 rounded-lg p-6 border border-[#da3633]/30">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-2 flex items-center gap-2">
          <XCircle className="w-5 h-5 text-[#f85149]" />
          Use Case 2: Second-Degree Contacts (Friends of Friends)
        </h2>
        <p className="text-[#8b949e]">
          User wants to reach someone on LinkedIn. That person is connected to one of the user's contacts.
          Can Socap access that second-degree connection's data to show the "warm path" to the target?
        </p>
      </div>

      {/* The Core Problem */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">The Core Legal Problem</h3>
        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f85149]/30">
          <p className="text-[#f85149] font-medium mb-2">
            Second-degree contacts have NO relationship with Socap or the user who imported data.
          </p>
          <p className="text-sm text-[#8b949e]">
            Unlike first-degree contacts (who chose to connect with the user), second-degree contacts
            are strangers. They never gave anyone permission to share their connection data with a
            third-party app.
          </p>
        </div>
      </div>

      {/* Three Major Barriers */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Three Major Barriers</h3>

        <div className="space-y-4">
          {/* Barrier 1: Platform ToS */}
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f85149]/30">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-full bg-[#da3633]/20 flex items-center justify-center text-[#f85149] font-bold text-sm">1</span>
              <h4 className="text-[#f85149] font-medium">Platform Terms of Service</h4>
            </div>
            <p className="text-sm text-[#8b949e] mb-2">
              LinkedIn explicitly prohibits scraping and accessing data beyond what their official API provides.
            </p>
            <div className="bg-[#161b22] rounded p-3 mt-2">
              <p className="text-xs text-[#8b949e] italic">
                "Member data can't be combined with your data, any other LinkedIn data, or any third-party
                data to create, supplement, verify, or append to user profiles, leads, reference tables."
                <br />— <a href="https://learn.microsoft.com/en-us/linkedin/marketing/restricted-use-cases" className="text-[#7c3aed] hover:underline">LinkedIn Marketing API Restricted Uses</a>
              </p>
            </div>
            <p className="text-sm text-[#8b949e] mt-2">
              <strong>hiQ Labs case:</strong> Even though scraping public data was initially allowed, the final
              settlement resulted in a $500,000 judgment against hiQ for ToS violations.
            </p>
          </div>

          {/* Barrier 2: GDPR */}
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f85149]/30">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-full bg-[#da3633]/20 flex items-center justify-center text-[#f85149] font-bold text-sm">2</span>
              <h4 className="text-[#f85149] font-medium">GDPR: No Lawful Basis</h4>
            </div>
            <p className="text-sm text-[#8b949e]">
              Under GDPR, you need a lawful basis for processing. For second-degree contacts:
            </p>
            <ul className="text-sm text-[#8b949e] space-y-1 mt-2">
              <li>• <strong>Consent:</strong> You don't have it. They never agreed to Socap.</li>
              <li>• <strong>Contract:</strong> No contract exists with these people.</li>
              <li>• <strong>Legitimate Interest:</strong> Very hard to justify. The EDPB has indicated that scraping
                  data without knowledge or consent, in violation of platform ToS, cannot rely on legitimate interest.</li>
            </ul>
            <div className="bg-[#161b22] rounded p-3 mt-2">
              <p className="text-xs text-[#8b949e] italic">
                "Could a scraper rely on legitimate interest under Article 6(1)(f)? To scrape individuals'
                data without their knowledge or consent and in violation of the platform's terms of use? Surely not."
                <br />— <a href="https://iapp.org/news/a/linkedin-v-hiq-and-the-transatlantic-privacy-divide" className="text-[#7c3aed] hover:underline">IAPP Analysis</a>
              </p>
            </div>
          </div>

          {/* Barrier 3: Technical */}
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f85149]/30">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-full bg-[#da3633]/20 flex items-center justify-center text-[#f85149] font-bold text-sm">3</span>
              <h4 className="text-[#f85149] font-medium">LinkedIn API Doesn't Provide This Data</h4>
            </div>
            <p className="text-sm text-[#8b949e]">
              LinkedIn's official API is "intentionally restrictive by design." You cannot access:
            </p>
            <ul className="text-sm text-[#8b949e] space-y-1 mt-2">
              <li>• A user's connection list (without being an approved partner)</li>
              <li>• Connections of connections (second-degree)</li>
              <li>• Private profile data</li>
            </ul>
            <p className="text-sm text-[#8b949e] mt-2">
              The only way to get this data is scraping, which violates ToS and exposes you to legal action.
            </p>
          </div>
        </div>
      </div>

      {/* Jurisdiction Analysis */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Jurisdiction Analysis</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="w-4 h-4 text-[#7c3aed]" />
              <span className="text-[#e6edf3] font-medium">EU (GDPR)</span>
            </div>
            <StatusBadge status="prohibited" />
            <p className="text-xs text-[#8b949e] mt-2">
              No lawful basis. Belgian DPA fined a dating site €50,000 for "invite a friend" without consent.
            </p>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-[#06b6d4]" />
              <span className="text-[#e6edf3] font-medium">US (CCPA)</span>
            </div>
            <StatusBadge status="restricted" />
            <p className="text-xs text-[#8b949e] mt-2">
              CCPA is more permissive, but LinkedIn ToS still blocks you. Plus fraud risk from fake accounts.
            </p>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-4 h-4 text-[#3fb950]" />
              <span className="text-[#e6edf3] font-medium">Israel (PPL)</span>
            </div>
            <StatusBadge status="prohibited" />
            <p className="text-xs text-[#8b949e] mt-2">
              PPL requires consent or legitimate basis. Scraping without consent is prohibited.
            </p>
          </div>
        </div>
      </div>

      {/* Alternatives */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Legal Alternatives</h3>

        <div className="space-y-4">
          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">Option 1: User-Initiated Discovery</h4>
            <p className="text-sm text-[#8b949e]">
              Don't collect second-degree data at all. Instead, when user sets a goal to reach Person X,
              tell them: "Check if any of your contacts know Person X on LinkedIn." The user manually
              checks and reports back. Socap never touches second-degree data.
            </p>
          </div>

          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">Option 2: Ask-the-Contact Flow</h4>
            <p className="text-sm text-[#8b949e]">
              User A wants to reach Person X. User A's contact (Person B) knows Person X. Socap suggests
              User A ask Person B directly: "Do you know anyone who could introduce me to [Person X]?"
              Person B provides the intro. No second-degree data collection needed.
            </p>
          </div>

          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">Option 3: Opt-In Network (Use Case 3 Variant)</h4>
            <p className="text-sm text-[#8b949e]">
              Build a network where users explicitly opt-in to be discoverable. If Person X joins Socap
              and opts-in to introductions, then User A can discover warm paths. But Person X must consent.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="bg-[#da3633]/10 rounded-lg p-6 border border-[#da3633]/30">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-3">Bottom Line for Use Case 2</h3>
        <p className="text-[#f85149] font-medium mb-2">
          Do NOT build second-degree contact collection into Socap.
        </p>
        <ul className="text-sm text-[#8b949e] space-y-2">
          <li className="flex items-start gap-2">
            <XCircle className="w-4 h-4 text-[#f85149] mt-0.5" />
            LinkedIn ToS explicitly prohibits this
          </li>
          <li className="flex items-start gap-2">
            <XCircle className="w-4 h-4 text-[#f85149] mt-0.5" />
            GDPR has no lawful basis for processing
          </li>
          <li className="flex items-start gap-2">
            <XCircle className="w-4 h-4 text-[#f85149] mt-0.5" />
            Risk of lawsuits (see hiQ Labs $500K judgment)
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5" />
            <span>Use alternatives: user-initiated discovery, ask-the-contact flow, or opt-in network</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function UseCase3View() {
  return (
    <div className="space-y-6 max-w-4xl">
      {/* Use Case Description */}
      <div className="bg-[#da3633]/10 rounded-lg p-6 border border-[#da3633]/30">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-2 flex items-center gap-2">
          <XCircle className="w-5 h-5 text-[#f85149]" />
          Use Case 3: Cross-User Network Sharing
        </h2>
        <p className="text-[#8b949e]">
          User A and User B both import their contacts into Socap. User B has a goal that User A's contact
          (Person C) could help with. Can Socap tell User B about Person C?
        </p>
      </div>

      {/* The Core Problem */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">The Core Legal Problem</h3>
        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f85149]/30">
          <p className="text-[#f85149] font-medium mb-2">
            Person C consented to User A storing their contact info. Person C did NOT consent to
            User B seeing their data.
          </p>
          <p className="text-sm text-[#8b949e]">
            When User A imported contacts, there was an implicit (or explicit) understanding that this
            is for User A's personal relationship management. Sharing with User B is a completely
            different purpose that Person C never agreed to.
          </p>
        </div>
      </div>

      {/* GDPR Analysis */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <div className="flex items-center gap-3 mb-4">
          <Globe className="w-5 h-5 text-[#7c3aed]" />
          <h3 className="text-lg font-semibold text-[#e6edf3]">GDPR: Purpose Limitation Violation</h3>
        </div>

        <p className="text-[#8b949e] mb-4">
          GDPR Article 5(1)(b) states that personal data must be "collected for specified, explicit and
          legitimate purposes and not further processed in a manner that is incompatible with those purposes."
        </p>

        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f85149]/30">
          <h4 className="text-[#f85149] font-medium mb-2">The Purpose Problem</h4>
          <ul className="text-sm text-[#8b949e] space-y-2">
            <li><strong>Original Purpose:</strong> User A imports contacts to manage their own relationships</li>
            <li><strong>New Purpose:</strong> Share User A's contacts with User B to help User B's networking</li>
            <li><strong>Result:</strong> Incompatible purposes = GDPR violation</li>
          </ul>
        </div>

        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d] mt-4">
          <h4 className="text-[#e6edf3] font-medium mb-2">Legal Basis Options</h4>
          <ul className="text-sm text-[#8b949e] space-y-2">
            <li className="flex items-start gap-2">
              <XCircle className="w-4 h-4 text-[#f85149] mt-0.5" />
              <span><strong>Consent:</strong> Person C never consented to being shared with User B</span>
            </li>
            <li className="flex items-start gap-2">
              <XCircle className="w-4 h-4 text-[#f85149] mt-0.5" />
              <span><strong>Legitimate Interest:</strong> Very hard to argue. Person C's interests clearly override.</span>
            </li>
            <li className="flex items-start gap-2">
              <XCircle className="w-4 h-4 text-[#f85149] mt-0.5" />
              <span><strong>Contract:</strong> No contract with Person C</span>
            </li>
          </ul>
        </div>
      </div>

      {/* CCPA Analysis */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="w-5 h-5 text-[#06b6d4]" />
          <h3 className="text-lg font-semibold text-[#e6edf3]">CCPA: "Sharing" or "Selling"</h3>
        </div>

        <p className="text-[#8b949e] mb-4">
          Under CCPA/CPRA, "sharing" personal information for cross-context behavioral advertising or
          "selling" it to third parties triggers strict requirements.
        </p>

        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f0883e]/30">
          <h4 className="text-[#f0883e] font-medium mb-2">Is This a "Share" or "Sale"?</h4>
          <p className="text-sm text-[#8b949e]">
            If Socap shows User A's contact (Person C) to User B, even without monetary exchange, this
            could be classified as "sharing" personal information. CCPA requires:
          </p>
          <ul className="text-sm text-[#8b949e] space-y-1 mt-2">
            <li>• "Do Not Sell or Share My Personal Information" opt-out</li>
            <li>• Notice at collection</li>
            <li>• Right to delete</li>
          </ul>
          <p className="text-sm text-[#8b949e] mt-2">
            But even with opt-out, the default behavior of sharing without consent is problematic.
          </p>
        </div>
      </div>

      {/* Israel Analysis */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-5 h-5 text-[#3fb950]" />
          <h3 className="text-lg font-semibold text-[#e6edf3]">Israel: Disclosure Requirements</h3>
        </div>

        <p className="text-[#8b949e] mb-4">
          Israeli PPL requires you to disclose "to whom the data will be disclosed" at the time of collection.
          If User A imported contacts thinking it's for their personal use, but you later share with User B,
          you've violated the disclosure requirement.
        </p>
      </div>

      {/* Legal Alternatives */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Legal Alternatives</h3>

        <div className="space-y-4">
          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">Option 1: Opt-In "Be Discoverable" Feature</h4>
            <p className="text-sm text-[#8b949e]">
              When User A imports contacts, Person C receives an email: "User A added you to their network
              on Socap. Would you like to be discoverable by other Socap users who might benefit from
              connecting with you?" Person C explicitly opts in. Now you have consent.
            </p>
            <p className="text-xs text-[#f0883e] mt-2">
              ⚠️ Careful: This "invite a friend" approach was fined €50,000 by Belgian DPA. You need
              proper consent BEFORE sending that email.
            </p>
          </div>

          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">Option 2: Mutual Socap Users Only</h4>
            <p className="text-sm text-[#8b949e]">
              Only surface connections between people who are BOTH Socap users and have opted into
              network sharing. Person C must sign up for Socap and enable "discoverable" mode.
              Now you have direct consent from Person C.
            </p>
          </div>

          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">Option 3: Anonymous Matching</h4>
            <p className="text-sm text-[#8b949e]">
              Show User B that "one of our users knows someone who could help with your goal" without
              revealing Person C's identity. User B requests an introduction. User A (who imported
              Person C) decides whether to make the intro. Person C's data is never exposed.
            </p>
          </div>

          <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
            <h4 className="text-[#3fb950] font-medium mb-2">Option 4: User A as Gatekeeper</h4>
            <p className="text-sm text-[#8b949e]">
              User B sets a goal. Socap notifies User A: "Your contact Person C might help User B.
              Would you like to facilitate an introduction?" User A chooses to introduce or not.
              Person C's data is only shared if User A initiates.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="bg-[#da3633]/10 rounded-lg p-6 border border-[#da3633]/30">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-3">Bottom Line for Use Case 3</h3>
        <p className="text-[#f85149] font-medium mb-2">
          Default cross-user sharing is NOT legal without consent from the shared contact.
        </p>
        <ul className="text-sm text-[#8b949e] space-y-2">
          <li className="flex items-start gap-2">
            <XCircle className="w-4 h-4 text-[#f85149] mt-0.5" />
            Violates GDPR purpose limitation
          </li>
          <li className="flex items-start gap-2">
            <XCircle className="w-4 h-4 text-[#f85149] mt-0.5" />
            Triggers CCPA "sharing" requirements
          </li>
          <li className="flex items-start gap-2">
            <XCircle className="w-4 h-4 text-[#f85149] mt-0.5" />
            Violates Israeli PPL disclosure requirements
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle className="w-4 h-4 text-[#3fb950] mt-0.5" />
            <span>Legal path: Opt-in from shared contacts, or gatekeeper model where importer controls sharing</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function PlatformsView() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Platform-Specific Rules</h2>
        <p className="text-[#8b949e]">
          Beyond privacy laws, each platform (LinkedIn, WhatsApp, Gmail) has its own Terms of Service
          that restrict what data you can access and how you can use it.
        </p>
      </div>

      {/* LinkedIn */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <div className="flex items-center gap-3 mb-4">
          <Link2 className="w-5 h-5 text-[#0a66c2]" />
          <h3 className="text-lg font-semibold text-[#e6edf3]">LinkedIn</h3>
          <StatusBadge status="restricted" />
        </div>

        <div className="space-y-4">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f85149]/30">
            <h4 className="text-[#f85149] font-medium mb-2">Heavily Restricted API</h4>
            <p className="text-sm text-[#8b949e]">
              LinkedIn's API is "intentionally restrictive by design." Most features require approval
              as an official LinkedIn Partner, which involves months of documentation and compliance checks.
            </p>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#e6edf3] font-medium mb-2">What You CAN'T Do</h4>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• Access user's connection list (without partner approval)</li>
              <li>• Export member data from the platform</li>
              <li>• Combine LinkedIn data with other data sources for lead creation</li>
              <li>• Use member data for advertising, sales, or recruiting (without approval)</li>
              <li>• Create fake accounts to scrape data</li>
            </ul>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#e6edf3] font-medium mb-2">Rate Limits</h4>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• Access tokens expire after 60 days</li>
              <li>• Profile views: 80-150/day</li>
              <li>• Search queries: 300-1000/month</li>
              <li>• Same action type: max 10-15/hour</li>
            </ul>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f0883e]/30">
            <h4 className="text-[#f0883e] font-medium mb-2">hiQ Labs Precedent</h4>
            <p className="text-sm text-[#8b949e]">
              The hiQ Labs case showed that while courts may not apply criminal CFAA charges to public
              data scraping, LinkedIn can still win breach of contract claims. hiQ paid $500,000 and
              was permanently enjoined from scraping.
            </p>
            <a href="https://www.socialmediatoday.com/news/LinkedIn-Wins-Latest-Court-Battle-Against-Data-Scraping/635938/"
               className="text-xs text-[#7c3aed] hover:underline mt-1 inline-block" target="_blank" rel="noopener noreferrer">
              Read more →
            </a>
          </div>
        </div>
      </div>

      {/* WhatsApp */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <div className="flex items-center gap-3 mb-4">
          <Users className="w-5 h-5 text-[#25D366]" />
          <h3 className="text-lg font-semibold text-[#e6edf3]">WhatsApp</h3>
          <StatusBadge status="restricted" />
        </div>

        <div className="space-y-4">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#e6edf3] font-medium mb-2">Contact Upload Feature</h4>
            <p className="text-sm text-[#8b949e]">
              WhatsApp allows users to upload phone contacts to find other WhatsApp users. But there's
              a key requirement: "You confirm you are authorized to provide such numbers."
            </p>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#e6edf3] font-medium mb-2">Third-Party Apps</h4>
            <p className="text-sm text-[#8b949e]">
              WhatsApp doesn't provide a public API for exporting contacts to third-party apps.
              If Socap wants WhatsApp contacts, users would need to manually export them (if possible)
              or Socap would need to access the phone's contact list directly.
            </p>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f0883e]/30">
            <h4 className="text-[#f0883e] font-medium mb-2">Business API Restrictions</h4>
            <p className="text-sm text-[#8b949e]">
              WhatsApp Business API has strict compliance requirements. Companies must provide
              necessary data disclosures, obtain opt-in consent, and ensure compliance with all
              applicable laws.
            </p>
          </div>
        </div>
      </div>

      {/* Gmail */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-5 h-5 text-[#EA4335]" />
          <h3 className="text-lg font-semibold text-[#e6edf3]">Gmail / Google Contacts</h3>
          <StatusBadge status="restricted" />
        </div>

        <div className="space-y-4">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f85149]/30">
            <h4 className="text-[#f85149] font-medium mb-2">Restricted Scopes Require CASA Audit</h4>
            <p className="text-sm text-[#8b949e]">
              Gmail API scopes that access email content are classified as "restricted" by Google.
              To use them in production, you must pass a Cloud Application Security Assessment (CASA)
              by a Google-approved lab. This is an annual requirement.
            </p>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#e6edf3] font-medium mb-2">Verification Requirements</h4>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• Brand verification</li>
              <li>• Domain ownership verification</li>
              <li>• Detailed justification for each scope requested</li>
              <li>• Video demonstration of functionality</li>
              <li>• Security assessment (for restricted scopes)</li>
              <li>• Annual revalidation</li>
            </ul>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#3fb950] font-medium mb-2">Google Contacts API (Separate)</h4>
            <p className="text-sm text-[#8b949e]">
              Google People API (contacts) is less restricted than Gmail API. You can access the user's
              contacts with the `contacts.readonly` scope, which requires sensitive scope verification
              but not the full CASA audit.
            </p>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#e6edf3] font-medium mb-2">Costs</h4>
            <p className="text-sm text-[#8b949e]">
              CASA assessment costs range from a few hundred to several thousand dollars per year,
              depending on the tier. This is a meaningful cost for early-stage startups.
            </p>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-[#f0883e]/10 rounded-lg p-6 border border-[#f0883e]/30">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-3">Platform Rules Summary</h3>
        <ul className="text-sm text-[#8b949e] space-y-2">
          <li className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-[#f0883e] mt-0.5" />
            <span><strong>LinkedIn:</strong> Most restrictive. Official API access requires partner status. Scraping risks lawsuits.</span>
          </li>
          <li className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-[#f0883e] mt-0.5" />
            <span><strong>WhatsApp:</strong> No public API for contact export. Limited to phone contact list access.</span>
          </li>
          <li className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-[#f0883e] mt-0.5" />
            <span><strong>Gmail:</strong> Contacts API accessible with verification. Full email access requires expensive CASA audit.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function RecommendationsView() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Strategic Recommendations</h2>
        <p className="text-[#8b949e]">
          Based on the legal analysis, here's how to build Socap while staying compliant across
          all jurisdictions.
        </p>
      </div>

      {/* MVP Approach */}
      <div className="bg-[#238636]/10 rounded-lg p-6 border border-[#238636]/30">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-[#3fb950]" />
          Recommended MVP Approach
        </h3>

        <div className="space-y-4">
          <div className="bg-[#161b22] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#3fb950] font-medium mb-2">Phase 1: Private CRM Only</h4>
            <p className="text-sm text-[#8b949e] mb-2">
              Start with Use Case 1 only. Each user's contacts are completely private.
            </p>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• User imports their contacts (LinkedIn, email, phone)</li>
              <li>• Socap enriches and analyzes for the user only</li>
              <li>• AI recommends contacts to approach for user's goals</li>
              <li>• Draft emails for user to send</li>
              <li>• NO cross-user sharing</li>
            </ul>
          </div>

          <div className="bg-[#161b22] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#3fb950] font-medium mb-2">Phase 2: Opt-In Network</h4>
            <p className="text-sm text-[#8b949e] mb-2">
              Add optional "be discoverable" feature for users who want to help others.
            </p>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• Socap users can opt-in to be visible to other users</li>
              <li>• Opted-in users' PROFILES (not contacts) can be discovered</li>
              <li>• Matching: "User X might help with your goal" (where User X opted in)</li>
              <li>• Still no sharing of non-Socap-user contacts</li>
            </ul>
          </div>

          <div className="bg-[#161b22] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#3fb950] font-medium mb-2">Phase 3: Gatekeeper Intros</h4>
            <p className="text-sm text-[#8b949e] mb-2">
              Enable warm path discovery through opted-in users as gatekeepers.
            </p>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• User B wants to reach Target Person</li>
              <li>• Socap checks: does any opted-in user know Target Person?</li>
              <li>• If User A (opted-in) knows them, User A is notified</li>
              <li>• User A decides whether to make the intro</li>
              <li>• Target Person's data never exposed directly</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Compliance Checklist */}
      <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">Compliance Checklist</h3>

        <div className="space-y-4">
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#7c3aed] font-medium mb-2">Before Launch</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              {[
                "Privacy policy explaining all data practices",
                "Terms of service with clear user responsibilities",
                "Legitimate interest assessment documented",
                "Cookie consent banner",
                "Data deletion request mechanism",
                "Opt-out mechanism for contacts",
                "Israeli database registration (if operating in Israel)",
                "Google OAuth verification (for Gmail contacts)"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded border border-[#8b949e]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#7c3aed] font-medium mb-2">As You Scale</h4>
            <ul className="text-sm text-[#8b949e] space-y-2">
              {[
                "Data Protection Officer (if processing significant EU data)",
                "SOC 2 Type II certification",
                "GDPR representative in EU",
                "Regular security audits",
                "Data Processing Agreements with any third-party services"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded border border-[#8b949e]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* What NOT to Build */}
      <div className="bg-[#da3633]/10 rounded-lg p-6 border border-[#da3633]/30">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <XCircle className="w-5 h-5 text-[#f85149]" />
          What NOT to Build
        </h3>
        <ul className="text-sm text-[#8b949e] space-y-2">
          <li className="flex items-start gap-2">
            <XCircle className="w-4 h-4 text-[#f85149] mt-0.5" />
            LinkedIn scraping for second-degree connections
          </li>
          <li className="flex items-start gap-2">
            <XCircle className="w-4 h-4 text-[#f85149] mt-0.5" />
            Automatic sharing of contacts between users without explicit consent
          </li>
          <li className="flex items-start gap-2">
            <XCircle className="w-4 h-4 text-[#f85149] mt-0.5" />
            Creating public profiles of non-Socap users
          </li>
          <li className="flex items-start gap-2">
            <XCircle className="w-4 h-4 text-[#f85149] mt-0.5" />
            Bulk email marketing to imported contacts
          </li>
          <li className="flex items-start gap-2">
            <XCircle className="w-4 h-4 text-[#f85149] mt-0.5" />
            Selling or monetizing contact data
          </li>
        </ul>
      </div>

      {/* Legal Consultation */}
      <div className="bg-[#f0883e]/10 rounded-lg p-6 border border-[#f0883e]/30">
        <h3 className="text-lg font-semibold text-[#e6edf3] mb-3 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#f0883e]" />
          Get Legal Counsel
        </h3>
        <p className="text-[#8b949e]">
          This analysis provides a framework, but is NOT legal advice. Before launching Socap,
          consult with a privacy lawyer who specializes in:
        </p>
        <ul className="text-sm text-[#8b949e] space-y-1 mt-2">
          <li>• GDPR compliance (for EU users)</li>
          <li>• CCPA/CPRA compliance (for California users)</li>
          <li>• Israeli PPL compliance (for Israeli operations)</li>
          <li>• Platform ToS review (LinkedIn, Google, Meta)</li>
        </ul>
      </div>
    </div>
  );
}
