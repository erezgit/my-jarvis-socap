"use client";

export default function ArchitectureFrontend() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[#60a5fa] mb-2">Frontend Architecture</h1>
        <p className="text-gray-400">Next.js layout system and component structure</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Technology Stack</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li><strong>Framework:</strong> Next.js 15 with App Router</li>
          <li><strong>UI Library:</strong> React 19</li>
          <li><strong>Styling:</strong> Tailwind CSS</li>
          <li><strong>Icons:</strong> Lucide React</li>
          <li><strong>State:</strong> React hooks + context</li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Layout Structure</h2>
        <div className="bg-[#1a1a1a] rounded p-4 font-mono text-sm">
          <pre className="text-gray-300">{`app/
├── layout.tsx          # Root layout with sidebar
├── page.tsx            # Dashboard
├── architecture/       # Architecture docs
├── product/           # Product docs
├── roadmap/           # Roadmap
├── tickets/           # Ticket views
└── users/             # User management`}</pre>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Component Organization</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#3fb950] font-medium mb-2">components/</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>sidebar.tsx - Navigation sidebar</li>
              <li>ui/ - Reusable UI components</li>
              <li>docs/ - Documentation components</li>
              <li>tickets/ - Ticket components</li>
            </ul>
          </div>
          <div className="bg-[#1a1a1a] rounded p-4">
            <h3 className="text-[#58a6ff] font-medium mb-2">app/</h3>
            <ul className="text-gray-400 text-sm space-y-1">
              <li>Page components</li>
              <li>API routes</li>
              <li>Layouts</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">State Management</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li><strong>Local State:</strong> useState for component-level state</li>
          <li><strong>Server State:</strong> Server Components fetch data directly</li>
          <li><strong>URL State:</strong> App Router params for navigation state</li>
        </ul>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Styling Patterns</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-2 text-gray-300">Color</th>
                <th className="text-left py-2 text-gray-300">Usage</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-b border-[#333]">
                <td className="py-2"><span className="text-[#60a5fa]">#60a5fa</span></td>
                <td className="py-2">Primary accent, headings</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2"><span className="text-[#3fb950]">#3fb950</span></td>
                <td className="py-2">Success, completed states</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2"><span className="text-[#f87171]">#f87171</span></td>
                <td className="py-2">Error, warning states</td>
              </tr>
              <tr>
                <td className="py-2">#1a1a1a / #252525</td>
                <td className="py-2">Background levels</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
