import {
  Calendar,
  FileText,
  CheckCircle2,
  AlertCircle,
  Clock,
  GitCommit,
} from "lucide-react";

// Log entry type
interface LogEntry {
  date: string;
  title: string;
  description: string;
  filesChanged?: string[];
  type: "feature" | "bugfix" | "docs" | "refactor";
}

// Implementation log entries - newest first
const logEntries: LogEntry[] = [
  {
    date: "January 17, 2026",
    title: "Fixed missing Suspense wrappers across all pages",
    description: "Discovered and fixed a critical bug where lazy-loaded components were not wrapped in Suspense boundaries, causing pages to render blank/black. Fixed in ClaudeMD.tsx, Product.tsx, and Roadmap.tsx. Also removed conflicting index.ts file in jarvis-vk folder that was causing module resolution issues.",
    filesChanged: [
      "src/pages/ClaudeMD.tsx",
      "src/pages/Product.tsx",
      "src/pages/Roadmap.tsx",
      "src/components/docs/architecture/jarvis-vk/index.ts (deleted)",
    ],
    type: "bugfix",
  },
  {
    date: "January 17, 2026",
    title: "Fixed TaskFormDialog race condition",
    description: "Fixed Create button staying disabled due to race condition. The loading guard was missing reposLoading from useProjectRepos, causing form to initialize before repos data loaded. Added reposLoading to the loading check on line 397.",
    filesChanged: [
      "my-jarvis-web-vk/src/components/dialogs/tasks/TaskFormDialog.tsx",
    ],
    type: "bugfix",
  },
  {
    date: "January 17, 2026",
    title: "Documentation structure created",
    description: "Created the Jarvis VK Architecture documentation with four main sections: System Overview, My Jarvis Web VK Architecture, My Jarvis Agent VK Architecture, and Implementation Log.",
    filesChanged: [
      "src/components/docs/architecture/jarvis-vk/system-overview-tab.tsx",
      "src/components/docs/architecture/jarvis-vk/web-architecture-tab.tsx",
      "src/components/docs/architecture/jarvis-vk/agent-architecture-tab.tsx",
      "src/components/docs/architecture/jarvis-vk/implementation-log-tab.tsx",
      "src/pages/JarvisVK.tsx",
    ],
    type: "docs",
  },
];

// Type colors and labels
const typeConfig = {
  feature: { color: "#3fb950", label: "Feature", icon: CheckCircle2 },
  bugfix: { color: "#f85149", label: "Bug Fix", icon: AlertCircle },
  docs: { color: "#58a6ff", label: "Documentation", icon: FileText },
  refactor: { color: "#a78bfa", label: "Refactor", icon: GitCommit },
};

export default function ImplementationLogTab() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#e6edf3]">Implementation Log</h2>
            <p className="text-sm text-[#8b949e] mt-1">
              Chronological record of changes, decisions, and bug fixes
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#6e7681]">
            <Clock className="w-4 h-4" />
            <span>{logEntries.length} entries</span>
          </div>
        </div>
      </section>

      {/* Log Entries */}
      <section className="space-y-4">
        {logEntries.map((entry, index) => {
          const config = typeConfig[entry.type];
          const Icon = config.icon;

          return (
            <div key={index} className="bg-[#1e1e1e] rounded-xl p-6">
              {/* Entry Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: `${config.color}20` }}
                  >
                    <Icon className="w-4 h-4" style={{ color: config.color }} />
                  </div>
                  <div>
                    <h3 className="text-md font-medium text-[#e6edf3]">{entry.title}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="flex items-center gap-1 text-xs text-[#6e7681]">
                        <Calendar className="w-3 h-3" />
                        {entry.date}
                      </div>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: `${config.color}20`, color: config.color }}
                      >
                        {config.label}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-[#8b949e] mb-4">{entry.description}</p>

              {/* Files Changed */}
              {entry.filesChanged && entry.filesChanged.length > 0 && (
                <div className="bg-[#252525] rounded-lg p-4">
                  <div className="text-xs font-medium text-[#6e7681] uppercase mb-2">
                    Files Changed
                  </div>
                  <div className="space-y-1">
                    {entry.filesChanged.map((file, fileIndex) => (
                      <div key={fileIndex} className="flex items-center gap-2">
                        <FileText className="w-3 h-3 text-[#58a6ff]" />
                        <code className="text-xs font-mono text-[#e6edf3]">{file}</code>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Empty State (shown when no entries) */}
      {logEntries.length === 0 && (
        <section className="bg-[#1e1e1e] rounded-xl p-12 text-center">
          <Clock className="w-12 h-12 text-[#6e7681] mx-auto mb-4" />
          <h3 className="text-lg font-medium text-[#e6edf3] mb-2">No entries yet</h3>
          <p className="text-sm text-[#8b949e]">
            Implementation log entries will appear here as work progresses.
          </p>
        </section>
      )}

      {/* Legend */}
      <section className="bg-[#1e1e1e] rounded-xl p-4">
        <div className="text-xs font-medium text-[#6e7681] uppercase mb-3">Entry Types</div>
        <div className="flex gap-6">
          {Object.entries(typeConfig).map(([key, config]) => {
            const Icon = config.icon;
            return (
              <div key={key} className="flex items-center gap-2">
                <Icon className="w-4 h-4" style={{ color: config.color }} />
                <span className="text-xs text-[#8b949e]">{config.label}</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
