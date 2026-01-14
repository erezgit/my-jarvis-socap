"use client";

export default function UsersAnalytics() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[#60a5fa] mb-2">User Analytics</h1>
        <p className="text-gray-400">Real-time engagement & health metrics</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Overview</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#60a5fa]">25</div>
            <div className="text-gray-400 text-sm">Total Users</div>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#3fb950]">17 (68%)</div>
            <div className="text-gray-400 text-sm">Activated</div>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#a78bfa]">120+</div>
            <div className="text-gray-400 text-sm">Total Tickets</div>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Use Case Breakdown</h2>

        <div className="space-y-4">
          <div className="border-l-4 border-[#3fb950] pl-4">
            <h3 className="text-lg font-medium text-[#3fb950]">Business Operations</h3>
            <p className="text-gray-400 text-sm">1 user, 79 docs | User: daniel-stern</p>
            <p className="text-gray-300 mt-1">Brand bible, pricing strategy, customer service templates</p>
          </div>

          <div className="border-l-4 border-[#f778ba] pl-4">
            <h3 className="text-lg font-medium text-[#f778ba]">Content Creation</h3>
            <p className="text-gray-400 text-sm">1 user, 3 books chunked | User: liron (Dan Ariely)</p>
            <p className="text-gray-300 mt-1">Celebrity content strategy, AI image prompts, carousels</p>
          </div>

          <div className="border-l-4 border-[#58a6ff] pl-4">
            <h3 className="text-lg font-medium text-[#58a6ff]">Investment & Research</h3>
            <p className="text-gray-400 text-sm">1 user, 22 tickets | User: iddo</p>
            <p className="text-gray-300 mt-1">Crypto analysis, geopolitical research, wellness planning</p>
          </div>

          <div className="border-l-4 border-[#f0883e] pl-4">
            <h3 className="text-lg font-medium text-[#f0883e]">Technical Documentation</h3>
            <p className="text-gray-400 text-sm">1 user, 7 tickets | User: elad</p>
            <p className="text-gray-300 mt-1">PLC programming, dairy separator systems, test plans</p>
          </div>

          <div className="border-l-4 border-[#a78bfa] pl-4">
            <h3 className="text-lg font-medium text-[#a78bfa]">Product Building</h3>
            <p className="text-gray-400 text-sm">3 users, 63 tickets | User: yaron (CHAMPION)</p>
            <p className="text-gray-300 mt-1">Daily power user building Jarvis + personal projects</p>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Activation Funnel</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-2 text-gray-300">Stage</th>
                <th className="text-left py-2 text-gray-300">Count</th>
                <th className="text-left py-2 text-gray-300">Percentage</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-b border-[#333]">
                <td className="py-2">Signed Up</td>
                <td className="py-2">25</td>
                <td className="py-2">100%</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2">Created Ticket</td>
                <td className="py-2">17</td>
                <td className="py-2">68%</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2">Active 7d</td>
                <td className="py-2">15</td>
                <td className="py-2">60%</td>
              </tr>
              <tr>
                <td className="py-2">Power User</td>
                <td className="py-2">7</td>
                <td className="py-2">28%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Key Insights</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium text-[#3fb950] mb-3">Strengths</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li><strong>60% active in last 7 days</strong></li>
              <li><strong>7 power users (28%)</strong></li>
              <li><strong>120+ total tickets</strong></li>
              <li><strong>Diverse use cases</strong></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-medium text-[#f87171] mb-3">Areas to Address</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li><strong>Only 32% onboarded</strong></li>
              <li><strong>4 dormant users (16%)</strong></li>
              <li><strong>5 at-risk users</strong></li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
