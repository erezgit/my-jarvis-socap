"use client";

export default function RoadmapMvp() {
  return (
    <div className="space-y-8">
      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">MVP Features</h2>
        <p className="text-gray-400 mb-4">Core features in progress for the MVP release</p>

        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium text-[#58a6ff] mb-2">Methodology Framework</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                Structured discovery phase
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                Planning templates
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                Execution tracking
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium text-[#58a6ff] mb-2">Ticket System</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                Ticket creation from chat
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                Status tracking
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                Progress visualization
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium text-[#58a6ff] mb-2">Enhanced Documents</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                MDX component support
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                Interactive elements
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                Real-time updates
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium text-[#58a6ff] mb-2">User Experience</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                Onboarding flow
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                Domain-specific templates
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <span className="w-4 h-4 border border-gray-500 rounded"></span>
                User preferences
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
