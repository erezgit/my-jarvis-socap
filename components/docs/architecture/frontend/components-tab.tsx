"use client";

import { Layout, Monitor, Smartphone, CheckCircle2 } from "lucide-react";

const layoutComponents = [
  {
    name: "ResponsiveLayout",
    type: "root",
    color: "#58a6ff",
    location: "/components/desktop/layout/ResponsiveLayout.tsx",
    description: "Root layout with breakpoint detection at 1024px",
    responsibilities: [
      "window.matchMedia('(min-width: 1024px)') detection",
      "Layout mode switching (desktop/mobile)",
      "Shared ChatPage instance preservation",
      "Context provider wrapping",
    ],
  },
  {
    name: "DesktopLayout",
    type: "desktop",
    color: "#a78bfa",
    location: "/components/desktop/layout/DesktopLayout.tsx",
    description: "Three-panel layout using react-resizable-panels",
    responsibilities: [
      "FileTree Panel (20% default width)",
      "FilePreview Panel (50% default width)",
      "Chat Panel (30% default width)",
      "Panel width preference persistence",
    ],
  },
  {
    name: "MobileLayout",
    type: "mobile",
    color: "#3fb950",
    location: "/components/desktop/layout/MobileLayout.tsx",
    description: "Tabbed interface with MobileScrollLock",
    responsibilities: [
      "h-dvh for mobile browser chrome handling",
      "Tab-based navigation (FileTree, Preview, Chat)",
      "Touch gesture handling",
      "MobileScrollLock for scroll conflicts",
    ],
  },
];

const responsiveCode = `// Location: /components/desktop/layout/ResponsiveLayout.tsx
const [isDesktop, setIsDesktop] = useState(false)

useEffect(() => {
  const mediaQuery = window.matchMedia('(min-width: 1024px)')
  setIsDesktop(mediaQuery.matches)

  const handleChange = () => setIsDesktop(mediaQuery.matches)
  mediaQuery.addListener(handleChange)
  return () => mediaQuery.removeListener(handleChange)
}, [])

// Shared ChatPage instance preserves conversation state
const chatPageInstance = useMemo(() => <ChatPage />, [])

return isDesktop
  ? <DesktopLayout chatPage={chatPageInstance} />
  : <MobileLayout chatPage={chatPageInstance} />`;

export default function ComponentsTab() {
  return (
    <div className="space-y-6">
      {/* Layout System Design */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6 text-center">
          Layout System Design
        </h2>

        {/* Visual Tree */}
        <div className="flex flex-col items-center mb-8">
          {/* Root */}
          <div className="bg-[#58a6ff]/10 border-2 border-[#58a6ff] rounded-xl p-4 text-center w-80">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Layout className="w-5 h-5 text-[#58a6ff]" />
              <span className="text-sm font-bold text-[#58a6ff]">ResponsiveLayout</span>
            </div>
            <p className="text-xs text-[#6e7681]">
              window.matchMedia(&apos;(min-width: 1024px)&apos;)
            </p>
          </div>

          {/* Connector */}
          <div className="h-8 w-px bg-[#333]" />
          <div className="flex items-center gap-4">
            <div className="h-px w-48 bg-[#333]" />
            <div className="h-px w-48 bg-[#333]" />
          </div>

          {/* Children */}
          <div className="flex gap-8 mt-4">
            <div className="bg-[#a78bfa]/10 border-2 border-[#a78bfa] rounded-xl p-4 text-center w-56">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Monitor className="w-5 h-5 text-[#a78bfa]" />
                <span className="text-sm font-bold text-[#a78bfa]">DesktopLayout</span>
              </div>
              <p className="text-xs text-[#6e7681] mb-2">
                Three-panel with react-resizable-panels
              </p>
              <div className="flex gap-1 justify-center">
                <div className="bg-[#a78bfa]/30 rounded px-2 py-1 text-xs text-[#a78bfa]">20%</div>
                <div className="bg-[#a78bfa]/30 rounded px-2 py-1 text-xs text-[#a78bfa]">50%</div>
                <div className="bg-[#a78bfa]/30 rounded px-2 py-1 text-xs text-[#a78bfa]">30%</div>
              </div>
              <p className="text-xs text-[#8b949e] mt-2">width &gt;= 1024px</p>
            </div>

            <div className="bg-[#3fb950]/10 border-2 border-[#3fb950] rounded-xl p-4 text-center w-56">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Smartphone className="w-5 h-5 text-[#3fb950]" />
                <span className="text-sm font-bold text-[#3fb950]">MobileLayout</span>
              </div>
              <p className="text-xs text-[#6e7681] mb-2">Tabbed interface with h-dvh</p>
              <div className="flex gap-1 justify-center">
                <div className="bg-[#3fb950]/30 rounded px-2 py-1 text-xs text-[#3fb950]">Files</div>
                <div className="bg-[#3fb950]/30 rounded px-2 py-1 text-xs text-[#3fb950]">Preview</div>
                <div className="bg-[#3fb950]/30 rounded px-2 py-1 text-xs text-[#3fb950]">Chat</div>
              </div>
              <p className="text-xs text-[#8b949e] mt-2">width &lt; 1024px</p>
            </div>
          </div>

          {/* Shared ChatPage */}
          <div className="mt-6 bg-[#f0883e]/10 rounded-lg p-3">
            <p className="text-xs text-[#f0883e] text-center">
              <span className="font-bold">Shared ChatPage Instance</span> -
              preserves conversation state during layout transitions
            </p>
          </div>
        </div>
      </section>

      {/* Component Responsibility Model */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">
          Component Responsibility Model
        </h2>

        <div className="space-y-4">
          {layoutComponents.map((comp) => (
            <div
              key={comp.name}
              className="bg-[#1e1e1e] rounded-lg p-5 border-l-4"
              style={{ borderColor: comp.color }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${comp.color}20` }}
                >
                  {comp.type === "root" ? (
                    <Layout className="w-5 h-5" style={{ color: comp.color }} />
                  ) : comp.type === "desktop" ? (
                    <Monitor className="w-5 h-5" style={{ color: comp.color }} />
                  ) : (
                    <Smartphone className="w-5 h-5" style={{ color: comp.color }} />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold" style={{ color: comp.color }}>
                    {comp.name}
                  </h3>
                  <p className="text-xs font-mono text-[#6e7681]">{comp.location}</p>
                </div>
              </div>
              <p className="text-xs text-[#8b949e] mb-3">{comp.description}</p>
              <div className="grid grid-cols-2 gap-2">
                {comp.responsibilities.map((resp, i) => (
                  <div
                    key={i}
                    className="text-xs text-[#8b949e] flex items-center gap-2 bg-[#252525] rounded px-3 py-2"
                  >
                    <CheckCircle2 className="w-3 h-3 flex-shrink-0" style={{ color: comp.color }} />
                    {resp}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Responsive Detection Code */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">
          Responsive Detection Pattern
        </h2>
        <pre className="bg-[#1a1a1a] rounded-lg p-4 text-xs text-[#8b949e] overflow-x-auto font-mono">
          {responsiveCode}
        </pre>
      </section>
    </div>
  );
}
