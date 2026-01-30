"use client";

import { Lightbulb, Users, Store, Rocket, Heart } from "lucide-react";

export default function ProductTab() {
  return (
    <div className="space-y-6">
      {/* The Vision */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Lightbulb className="w-5 h-5 text-[#f59e0b]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">The Vision</h2>
        </div>

        <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-4 mb-4">
          <p className="text-[#e6edf3] italic">
            "My Jarvis becomes a platform with an app store. Each user has their own world inside My Jarvis.
            They build templates based on their needs. Those templates become apps that others can download and use."
          </p>
          <span className="text-xs text-[#6e7681] block mt-2">— January 30, 2026</span>
        </div>

        <p className="text-sm text-[#8b949e]">
          This is a fundamental shift. Users move from working with markdown files to having their own
          visual React dashboards. Each customized setup can be shared, creating a marketplace of
          specialized AI assistant configurations.
        </p>
      </section>

      {/* User Personas */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Users className="w-5 h-5 text-[#58a6ff]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">User Personas & Their Worlds</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            {
              name: "Lilac",
              role: "Therapist",
              description: "Manages client notes, session summaries, treatment plans. Needs privacy, organization, gentle UI.",
              color: "#ec4899"
            },
            {
              name: "Elad",
              role: "Engineer",
              description: "Technical documentation, code snippets, architecture diagrams. Needs dark theme, file tree, IDE feel.",
              color: "#3fb950"
            },
            {
              name: "Daniel",
              role: "Store Manager",
              description: "Inventory tracking, staff schedules, sales reports. Needs dashboards, quick data entry.",
              color: "#f59e0b"
            },
            {
              name: "Omer",
              role: "Sales & Leads",
              description: "Lead tracking, follow-ups, conversation history. Needs CRM-like views, reminders.",
              color: "#58a6ff"
            },
          ].map((persona) => (
            <div key={persona.name} className="bg-[#252525] rounded-lg p-4 border-l-4" style={{ borderColor: persona.color }}>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold text-[#e6edf3]">{persona.name}</span>
                <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: `${persona.color}20`, color: persona.color }}>
                  {persona.role}
                </span>
              </div>
              <p className="text-xs text-[#8b949e]">{persona.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The App Store Concept */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Store className="w-5 h-5 text-[#a78bfa]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">The App Store Concept</h2>
        </div>

        <div className="space-y-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#a78bfa] mb-2">How It Works</h3>
            <ol className="text-sm text-[#8b949e] space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-[#a78bfa]">1.</span>
                <span>User signs up for My Jarvis</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#a78bfa]">2.</span>
                <span>User browses the app store (template marketplace)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#a78bfa]">3.</span>
                <span>User picks a template (Basic, Therapist, Engineer, etc.)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#a78bfa]">4.</span>
                <span>Template deploys to their Fly.io instance</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#a78bfa]">5.</span>
                <span>Jarvis helps them customize it over time</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#a78bfa]">6.</span>
                <span>User can contribute their customization back as a new template</span>
              </li>
            </ol>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h3 className="text-sm font-medium text-[#3fb950] mb-2">What a Template Contains</h3>
            <ul className="text-sm text-[#8b949e] space-y-1">
              <li>• Complete React app (Vite-based)</li>
              <li>• Pre-configured pages and components</li>
              <li>• Theme and styling appropriate for use case</li>
              <li>• CLAUDE.md with domain-specific instructions</li>
              <li>• Skills and prompts tailored to the workflow</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Why This Matters */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Rocket className="w-5 h-5 text-[#3fb950]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Why This Matters</h2>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#3fb950] mb-1">10x</div>
            <div className="text-xs text-[#8b949e]">Better user experience vs markdown files</div>
          </div>
          <div className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#58a6ff] mb-1">∞</div>
            <div className="text-xs text-[#8b949e]">Scalable through community templates</div>
          </div>
          <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#f59e0b] mb-1">$$$</div>
            <div className="text-xs text-[#8b949e]">Premium templates = revenue stream</div>
          </div>
        </div>
      </section>

      {/* The Moment */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Heart className="w-5 h-5 text-[#ec4899]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">This Moment</h2>
        </div>

        <div className="bg-[#ec4899]/10 border border-[#ec4899]/30 rounded-lg p-4">
          <p className="text-sm text-[#8b949e] italic">
            "This is a remarkable moment. We're creating the first user template - the transition from
            'for us' to 'for them'. Our users will get such a huge boost once they have visually
            appealing apps instead of just markdown files. They're going to love it. They'll keep
            advancing it. And this becomes real - a real platform with apps."
          </p>
          <span className="text-xs text-[#6e7681] block mt-2">— January 30, 2026</span>
        </div>
      </section>
    </div>
  );
}
