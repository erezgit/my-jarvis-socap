import { FileText, CheckCircle, AlertTriangle, Scale, Database, Shield, ArrowRight } from "lucide-react";

export default function SessionNotes() {
  return (
    <div className="h-full overflow-auto bg-[#0d1117]">
      {/* Header */}
      <div className="border-b border-[#30363d] bg-[#161b22] px-6 py-4">
        <div className="flex items-center gap-3">
          <FileText className="w-6 h-6 text-[#7c3aed]" />
          <h1 className="text-xl font-semibold text-[#e6edf3]">Session Notes</h1>
        </div>
        <p className="text-sm text-[#8b949e] mt-1">
          Summary of research sessions and key decisions for Socap
        </p>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6 max-w-4xl">

        {/* Session Header */}
        <div className="bg-[#161b22] rounded-lg p-6 border border-[#7c3aed]/50">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#7c3aed]">Session: February 2, 2026</h2>
            <span className="text-xs bg-[#7c3aed]/20 text-[#7c3aed] px-2 py-1 rounded">Legal & Data Strategy</span>
          </div>
          <p className="text-[#8b949e]">
            Deep dive into legal restrictions, competitor analysis (Dex vs Apollo), and data acquisition strategy for Socap.
            <strong className="text-[#e6edf3]"> Critical findings that shape our product architecture.</strong>
          </p>
        </div>

        {/* Key Decision */}
        <div className="bg-[#238636]/10 rounded-lg p-6 border border-[#238636]/50">
          <h3 className="text-lg font-semibold text-[#3fb950] mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Key Strategic Decision
          </h3>
          <p className="text-[#e6edf3] text-lg mb-4">
            Follow the Dex model, not Apollo.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
              <h4 className="text-[#3fb950] font-medium mb-2">Dex Model (Our Path)</h4>
              <ul className="text-sm text-[#8b949e] space-y-1">
                <li>• Subscription revenue ($12-20/mo)</li>
                <li>• Minimal data collection</li>
                <li>• User owns their data</li>
                <li>• Never sell or share data</li>
                <li>• Zero lawsuits, zero GDPR issues</li>
              </ul>
            </div>
            <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
              <h4 className="text-[#f85149] font-medium mb-2">Apollo Model (Avoid)</h4>
              <ul className="text-sm text-[#8b949e] space-y-1">
                <li>• Data contributor network</li>
                <li>• Pool and sell contact data</li>
                <li>• 2018 breach: 212M contacts exposed</li>
                <li>• NOYB GDPR complaints</li>
                <li>• LinkedIn banned them (March 2025)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* LinkedIn Data Access */}
        <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
          <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
            <Database className="w-5 h-5 text-[#06b6d4]" />
            LinkedIn Data Access - What We Can Get
          </h3>

          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-[#30363d]">
                  <th className="py-2 px-3 text-[#8b949e]">Method</th>
                  <th className="py-2 px-3 text-[#8b949e]">Data</th>
                  <th className="py-2 px-3 text-[#8b949e]">Legal Status</th>
                </tr>
              </thead>
              <tbody className="text-[#8b949e]">
                <tr className="border-b border-[#30363d]/50">
                  <td className="py-2 px-3 font-medium text-[#e6edf3]">Native CSV Export</td>
                  <td className="py-2 px-3">Name, company, position, email*</td>
                  <td className="py-2 px-3 text-[#3fb950]">✅ Fully legal</td>
                </tr>
                <tr className="border-b border-[#30363d]/50">
                  <td className="py-2 px-3 font-medium text-[#e6edf3]">Browser Extension</td>
                  <td className="py-2 px-3">Name, headline, position, photo</td>
                  <td className="py-2 px-3 text-[#f0883e]">⚠️ ToS violation</td>
                </tr>
                <tr className="border-b border-[#30363d]/50">
                  <td className="py-2 px-3 font-medium text-[#e6edf3]">Sign In with LinkedIn</td>
                  <td className="py-2 px-3">Only signing user's data</td>
                  <td className="py-2 px-3 text-[#3fb950]">✅ Legal but useless</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-medium text-[#e6edf3]">Partner API</td>
                  <td className="py-2 px-3">Everything</td>
                  <td className="py-2 px-3 text-[#3fb950]">✅ Legal but $$$</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <p className="text-sm text-[#8b949e]">
              <strong className="text-[#e6edf3]">Our approach:</strong> Browser extension (like Dex) to capture name + headline.
              Store in our DB. Use AI to infer skills/industry from headline. This is the Dex model -
              minimal data, user-initiated, no sharing.
            </p>
          </div>
        </div>

        {/* Public Data Enrichment */}
        <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
          <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#7c3aed]" />
            Public Data Enrichment Rules
          </h3>

          <p className="text-[#8b949e] mb-4">
            Can we enrich contacts with publicly available data (company bios, public posts)?
            <strong className="text-[#3fb950]"> Yes, with safeguards.</strong>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-[#238636]/10 rounded-lg p-4 border border-[#238636]/30">
              <h4 className="text-[#3fb950] font-medium mb-2">Safe Sources</h4>
              <ul className="text-sm text-[#8b949e] space-y-1">
                <li>• Company website bios</li>
                <li>• Press releases</li>
                <li>• Public company filings</li>
                <li>• Personal blogs (check robots.txt)</li>
              </ul>
            </div>
            <div className="bg-[#da3633]/10 rounded-lg p-4 border border-[#da3633]/30">
              <h4 className="text-[#f85149] font-medium mb-2">Risky Sources</h4>
              <ul className="text-sm text-[#8b949e] space-y-1">
                <li>• LinkedIn (ToS prohibits)</li>
                <li>• Facebook (ToS prohibits)</li>
                <li>• Twitter/X (ToS may prohibit)</li>
                <li>• Any platform with anti-scraping ToS</li>
              </ul>
            </div>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#f0883e]/30">
            <h4 className="text-[#f0883e] font-medium mb-2 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              GDPR Article 14 Requirement
            </h4>
            <p className="text-sm text-[#8b949e]">
              When collecting data from public sources, you must notify the person within 1 month.
              <strong className="text-[#e6edf3]"> Workarounds:</strong> "Disproportionate effort" exception,
              clear privacy policy disclosure, easy opt-out mechanism.
            </p>
          </div>
        </div>

        {/* Use Case Status */}
        <div className="bg-[#161b22] rounded-lg p-6 border border-[#30363d]">
          <h3 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#06b6d4]" />
            Three Use Cases - Legal Status
          </h3>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-[#238636]/10 rounded-lg border border-[#238636]/30">
              <div className="w-8 h-8 rounded-full bg-[#3fb950] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">1</span>
              </div>
              <div>
                <h4 className="text-[#3fb950] font-medium">First-Degree Contacts</h4>
                <p className="text-sm text-[#8b949e]">User imports their own LinkedIn/email contacts</p>
                <p className="text-sm text-[#3fb950] mt-1">✅ VIABLE - Follow Dex model with proper consent</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-[#da3633]/10 rounded-lg border border-[#da3633]/30">
              <div className="w-8 h-8 rounded-full bg-[#f85149] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">2</span>
              </div>
              <div>
                <h4 className="text-[#f85149] font-medium">Second-Degree Contacts</h4>
                <p className="text-sm text-[#8b949e]">Accessing connections of connections</p>
                <p className="text-sm text-[#f85149] mt-1">❌ PROHIBITED - No consent from third parties</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-[#da3633]/10 rounded-lg border border-[#da3633]/30">
              <div className="w-8 h-8 rounded-full bg-[#f85149] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">3</span>
              </div>
              <div>
                <h4 className="text-[#f85149] font-medium">Cross-User Network Sharing</h4>
                <p className="text-sm text-[#8b949e]">User A sees User B's contacts</p>
                <p className="text-sm text-[#f85149] mt-1">❌ PROHIBITED - Unless explicit mutual consent</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Items for Next Session */}
        <div className="bg-[#161b22] rounded-lg p-6 border border-[#7c3aed]/50">
          <h3 className="text-lg font-semibold text-[#7c3aed] mb-4 flex items-center gap-2">
            <ArrowRight className="w-5 h-5" />
            Next Session: Team Workspace Setup
          </h3>
          <p className="text-[#8b949e] mb-4">
            Set up development workspaces for the Socap team (Maayan, Mattan, Erez).
          </p>
          <div className="bg-[#0d1117] rounded-lg p-4 border border-[#30363d]">
            <h4 className="text-[#e6edf3] font-medium mb-2">Potential Setup Tasks</h4>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• Git repository structure</li>
              <li>• Development environment</li>
              <li>• Project management / task tracking</li>
              <li>• Communication channels</li>
              <li>• CI/CD pipeline</li>
            </ul>
          </div>
        </div>

        {/* Key Takeaways */}
        <div className="bg-[#0d1117] rounded-lg p-6 border border-[#30363d]">
          <h3 className="text-lg font-semibold text-[#e6edf3] mb-4">TL;DR - Key Takeaways</h3>
          <ol className="text-[#8b949e] space-y-3">
            <li className="flex items-start gap-2">
              <span className="text-[#7c3aed] font-bold">1.</span>
              <span><strong className="text-[#e6edf3]">Follow Dex, not Apollo.</strong> Subscription model, never sell data, user owns their data.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#7c3aed] font-bold">2.</span>
              <span><strong className="text-[#e6edf3]">Browser extension for LinkedIn.</strong> Capture name + headline. Store in DB. Use AI to infer context.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#7c3aed] font-bold">3.</span>
              <span><strong className="text-[#e6edf3]">Enrich from public sources carefully.</strong> Company websites OK. Social media risky. Document legitimate interest.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#7c3aed] font-bold">4.</span>
              <span><strong className="text-[#e6edf3]">Use Case 1 only.</strong> First-degree contacts viable. Second-degree and cross-user sharing prohibited without consent.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#7c3aed] font-bold">5.</span>
              <span><strong className="text-[#e6edf3]">Compete on features, not data.</strong> Goal-oriented networking, warm path discovery, gamification - not database size.</span>
            </li>
          </ol>
        </div>

      </div>
    </div>
  );
}
