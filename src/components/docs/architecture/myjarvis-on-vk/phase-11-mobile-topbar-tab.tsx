"use client";

import React from "react";
import { CheckCircle2, Circle, Smartphone, Monitor, Layout, ArrowRight, AlertTriangle, Layers } from "lucide-react";

// Phase metadata
const phaseInfo = {
  phase: "Phase 11",
  title: "Mobile View & Top Bar Consistency",
  status: "research-complete",
  statusColor: "#58a6ff",
  updatedDate: "January 23, 2026",
  keyInsight: "my-jarvis-web has mature MobileLayout with responsive breakpoint at 1024px. my-jarvis-web-vk's JarvisLayout uses Allotment split-screen (2/3 iframe + 1/3 VK) which doesn't work on mobile. Need to adapt My Jarvis Web's mobile patterns to VK.",
};

// Research findings summary
const researchFindings = {
  myJarvisWeb: {
    title: "My Jarvis Web (Reference Implementation)",
    color: "#3fb950",
    findings: [
      { label: "Responsive System", value: "useIsDesktop() hook with 1024px breakpoint" },
      { label: "Desktop Layout", value: "3-panel: FileTree + FilePreview + Chat (resizable)" },
      { label: "Mobile Layout", value: "Single panel with tab navigation (files/preview/chat/settings)" },
      { label: "Top Bar (Mobile)", value: "Sticky nav with Files/Preview buttons left, Chat/History/Plus right" },
      { label: "Top Bar (Desktop)", value: "ChatHeader in chat panel only (History/Chat/Plus)" },
      { label: "Active Color", value: "#8a9db0 with white text" },
      { label: "Icon Size", value: "h-5 w-5 (mobile), h-4 w-4 (desktop)" },
    ],
  },
  myJarvisWebVK: {
    title: "My Jarvis Web VK (Current State)",
    color: "#f59e0b",
    findings: [
      { label: "Layout", value: "JarvisLayout wraps everything - 2/3 iframe + 1/3 VK chat" },
      { label: "iframe", value: "Shows Vite dev server (my-jarvis-app) from Fly.io" },
      { label: "Top Bar", value: "JarvisNavbar - 'My Jarvis' text left, icons right" },
      { label: "Mobile Support", value: "NONE - Allotment minSize=300/400 breaks on small screens" },
      { label: "VK Chat Panel", value: "Uses WorkspacesLayout from /workspaces route" },
      { label: "View Toggle", value: "jarvisView state: 'chat' | 'history' (in Zustand store)" },
    ],
  },
};

// Current JarvisNavbar structure
const currentJarvisNavbar = {
  left: ["'My Jarvis' text"],
  center: ["Empty (for balance)"],
  right: ["Plus (new chat)", "ClockCounterClockwise (history)", "ChatCircle (chat)", "Terminal", "Gear (settings)", "SignOut"],
};

// Target top bar structure (matching My Jarvis Web)
const targetTopBar = {
  left: ["Gear (settings)"],
  center: ["Empty"],
  right: ["Plus (new chat)", "History", "ChatCircle (chat)"],
  note: "Settings moves to left. Terminal and SignOut move to a dropdown menu or Settings page.",
};

// Mobile view requirements
const mobileRequirements = [
  {
    requirement: "Show either iframe OR chat, not both",
    reason: "Screen too narrow for split view - Allotment minSize constraints prevent it",
    solution: "Add view mode state: 'jarvis-app' | 'chat' | 'history'",
  },
  {
    requirement: "Touch-friendly navigation",
    reason: "Users need easy way to switch between Jarvis App view and Chat view",
    solution: "Top bar buttons toggle between views, similar to My Jarvis Web mobile",
  },
  {
    requirement: "Consistent breakpoint",
    reason: "Need to detect when to switch from desktop split-view to mobile single-view",
    solution: "Use 1024px breakpoint like My Jarvis Web (useIsDesktop hook pattern)",
  },
];

// Implementation tasks
const tasks = [
  { text: "Create useIsDesktop hook in my-jarvis-web-vk (copy from my-jarvis-web)", done: false },
  { text: "Create mobile view mode state: 'jarvis-app' | 'chat' | 'history'", done: false },
  { text: "Create JarvisLayoutMobile component (single panel, not split)", done: false },
  { text: "Add responsive wrapper around JarvisLayout", done: false },
  { text: "Update JarvisNavbar: Settings to left, minimize right-side icons", done: false },
  { text: "Add 'Jarvis App' button to navbar for mobile (to switch to iframe view)", done: false },
  { text: "Test on actual mobile device and Chrome DevTools", done: false },
  { text: "Ensure iframe loads correctly on mobile (may need different dimensions)", done: false },
];

// Key files to modify
const filesToModify = [
  { file: "src/components/jarvis/JarvisLayout.tsx", change: "Add responsive wrapper, import mobile layout" },
  { file: "src/components/jarvis/JarvisLayoutMobile.tsx", change: "NEW - Single panel layout for mobile" },
  { file: "src/components/ui-new/views/JarvisNavbar.tsx", change: "Restructure: settings left, reduce right icons" },
  { file: "src/hooks/useIsDesktop.ts", change: "NEW - 1024px breakpoint detection hook" },
  { file: "src/stores/useLayoutStore.ts", change: "Add mobileView state: 'jarvis-app' | 'chat' | 'history'" },
];

// Comparison diagram data
const layoutComparison = {
  desktop: {
    label: "Desktop (>= 1024px)",
    description: "Split screen: 2/3 iframe + 1/3 VK chat",
    panels: ["My Jarvis App (iframe)", "VK Chat Panel"],
    proportions: ["66%", "34%"],
  },
  mobile: {
    label: "Mobile (< 1024px)",
    description: "Single panel with view switcher",
    panels: ["My Jarvis App (iframe) OR Chat (VK) OR History"],
    proportions: ["100%"],
  },
};

// Top bar comparison
const topBarComparison = {
  current: {
    label: "Current JarvisNavbar",
    left: "My Jarvis (text)",
    right: "Plus + History + Chat + Terminal + Settings + SignOut",
    issues: ["Too many icons on right", "Settings not easily accessible", "No app toggle for mobile"],
  },
  target: {
    label: "Target Top Bar",
    left: "Settings icon",
    right: "Plus + History + Chat",
    improvements: ["Cleaner, matches My Jarvis Web", "Settings easily accessible on left", "Reduced cognitive load"],
  },
};

export default function Phase11MobileTopbarTab() {
  return (
    <div className="space-y-6">
      {/* Phase Header */}
      <section
        className="rounded-xl p-6 border"
        style={{ backgroundColor: `${phaseInfo.statusColor}10`, borderColor: `${phaseInfo.statusColor}30` }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold" style={{ color: phaseInfo.statusColor }}>
              {phaseInfo.phase}
            </span>
            <span className="text-xl font-semibold text-[#e6edf3]">{phaseInfo.title}</span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{ backgroundColor: `${phaseInfo.statusColor}20`, color: phaseInfo.statusColor }}
            >
              {phaseInfo.status}
            </span>
            <span className="text-sm text-[#6e7681]">{phaseInfo.updatedDate}</span>
          </div>
        </div>
        <p className="text-sm text-[#8b949e]">{phaseInfo.keyInsight}</p>
      </section>

      {/* Problem Statement */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#f85149]" />
          The Problem
        </h2>
        <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f85149]">
          <p className="text-sm text-[#e6edf3] mb-3">
            My Jarvis VK's <code className="bg-[#333] px-1 rounded">JarvisLayout.tsx</code> uses Allotment for a fixed split-screen layout that breaks on mobile devices.
          </p>
          <ul className="text-sm text-[#8b949e] space-y-2">
            <li>- <strong className="text-[#e6edf3]">Issue 1:</strong> Allotment has minSize constraints (300px + 400px = 700px minimum), too wide for mobile</li>
            <li>- <strong className="text-[#e6edf3]">Issue 2:</strong> No responsive breakpoint detection - always renders split view</li>
            <li>- <strong className="text-[#e6edf3]">Issue 3:</strong> JarvisNavbar has too many icons, doesn't match My Jarvis Web styling</li>
          </ul>
        </div>
      </section>

      {/* Research Findings */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#58a6ff]" />
          Research Findings
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* My Jarvis Web Findings */}
          <div className="bg-[#252525] rounded-lg p-4 border" style={{ borderColor: `${researchFindings.myJarvisWeb.color}30` }}>
            <h3 className="text-sm font-medium mb-3" style={{ color: researchFindings.myJarvisWeb.color }}>
              {researchFindings.myJarvisWeb.title}
            </h3>
            <div className="space-y-2">
              {researchFindings.myJarvisWeb.findings.map((item) => (
                <div key={item.label} className="text-xs">
                  <span className="text-[#8b949e]">{item.label}: </span>
                  <span className="text-[#e6edf3]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
          {/* My Jarvis Web VK Findings */}
          <div className="bg-[#252525] rounded-lg p-4 border" style={{ borderColor: `${researchFindings.myJarvisWebVK.color}30` }}>
            <h3 className="text-sm font-medium mb-3" style={{ color: researchFindings.myJarvisWebVK.color }}>
              {researchFindings.myJarvisWebVK.title}
            </h3>
            <div className="space-y-2">
              {researchFindings.myJarvisWebVK.findings.map((item) => (
                <div key={item.label} className="text-xs">
                  <span className="text-[#8b949e]">{item.label}: </span>
                  <span className="text-[#e6edf3]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Layout Comparison */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Layout className="w-5 h-5 text-[#a78bfa]" />
          Layout Comparison: Desktop vs Mobile
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Desktop */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Monitor className="w-4 h-4 text-[#58a6ff]" />
              <h3 className="text-sm font-medium text-[#e6edf3]">{layoutComparison.desktop.label}</h3>
            </div>
            <p className="text-xs text-[#8b949e] mb-3">{layoutComparison.desktop.description}</p>
            <div className="flex gap-2">
              {layoutComparison.desktop.panels.map((panel, i) => (
                <div
                  key={panel}
                  className="bg-[#1e1e1e] rounded p-2 text-xs text-center flex-1"
                  style={{ flex: i === 0 ? 2 : 1 }}
                >
                  <div className="text-[#8b949e] mb-1">{layoutComparison.desktop.proportions[i]}</div>
                  <div className="text-[#e6edf3]">{panel}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Mobile */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Smartphone className="w-4 h-4 text-[#3fb950]" />
              <h3 className="text-sm font-medium text-[#e6edf3]">{layoutComparison.mobile.label}</h3>
            </div>
            <p className="text-xs text-[#8b949e] mb-3">{layoutComparison.mobile.description}</p>
            <div className="bg-[#1e1e1e] rounded p-2 text-xs text-center">
              <div className="text-[#8b949e] mb-1">{layoutComparison.mobile.proportions[0]}</div>
              <div className="text-[#e6edf3]">{layoutComparison.mobile.panels[0]}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Bar Comparison */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Top Bar: Current vs Target</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Current */}
          <div className="bg-[#252525] rounded-lg p-4 border border-[#f85149]/30">
            <h3 className="text-sm font-medium text-[#f85149] mb-3">{topBarComparison.current.label}</h3>
            <div className="space-y-2 text-xs mb-3">
              <div><span className="text-[#8b949e]">Left: </span><span className="text-[#e6edf3]">{topBarComparison.current.left}</span></div>
              <div><span className="text-[#8b949e]">Right: </span><span className="text-[#e6edf3]">{topBarComparison.current.right}</span></div>
            </div>
            <div className="text-xs text-[#f85149]">
              <strong>Issues:</strong>
              <ul className="list-disc list-inside mt-1 space-y-1 text-[#8b949e]">
                {topBarComparison.current.issues.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ul>
            </div>
          </div>
          {/* Target */}
          <div className="bg-[#252525] rounded-lg p-4 border border-[#3fb950]/30">
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">{topBarComparison.target.label}</h3>
            <div className="space-y-2 text-xs mb-3">
              <div><span className="text-[#8b949e]">Left: </span><span className="text-[#e6edf3]">{topBarComparison.target.left}</span></div>
              <div><span className="text-[#8b949e]">Right: </span><span className="text-[#e6edf3]">{topBarComparison.target.right}</span></div>
            </div>
            <div className="text-xs text-[#3fb950]">
              <strong>Improvements:</strong>
              <ul className="list-disc list-inside mt-1 space-y-1 text-[#8b949e]">
                {topBarComparison.target.improvements.map((imp) => (
                  <li key={imp}>{imp}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Requirements */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-[#3fb950]" />
          Mobile View Requirements
        </h2>
        <div className="space-y-3">
          {mobileRequirements.map((req, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-start gap-3">
                <span className="text-lg font-bold text-[#3fb950]">{i + 1}</span>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-1">{req.requirement}</h4>
                  <p className="text-xs text-[#8b949e] mb-2"><strong>Why:</strong> {req.reason}</p>
                  <p className="text-xs text-[#58a6ff]"><strong>Solution:</strong> {req.solution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Files to Modify */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Files to Modify</h2>
        <div className="space-y-2">
          {filesToModify.map((file) => (
            <div key={file.file} className="bg-[#252525] rounded-lg p-3 flex items-start gap-3">
              <code className="text-xs text-[#58a6ff] font-mono whitespace-nowrap">{file.file}</code>
              <span className="text-xs text-[#8b949e]">{file.change}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Implementation Tasks */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Tasks</h2>
        <div className="space-y-2">
          {tasks.map((task, i) => (
            <div
              key={i}
              className="flex items-start gap-3 px-4 py-3 rounded-lg bg-[#252525]"
            >
              {task.done ? (
                <CheckCircle2 className="w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-[#6e7681] flex-shrink-0 mt-0.5" />
              )}
              <span className="text-sm text-[#e6edf3]">{task.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Implementation Strategy */}
      <section className="bg-[#58a6ff]/10 rounded-xl p-6 border border-[#58a6ff]/30">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-3">Implementation Strategy</h2>
        <div className="space-y-3 text-sm text-[#e6edf3]">
          <div className="flex gap-3">
            <ArrowRight className="w-4 h-4 text-[#58a6ff] flex-shrink-0 mt-1" />
            <p><strong>Step 1:</strong> Create <code className="bg-[#333] px-1 rounded">useIsDesktop</code> hook using <code className="bg-[#333] px-1 rounded">window.matchMedia('(min-width: 1024px)')</code></p>
          </div>
          <div className="flex gap-3">
            <ArrowRight className="w-4 h-4 text-[#58a6ff] flex-shrink-0 mt-1" />
            <p><strong>Step 2:</strong> Add <code className="bg-[#333] px-1 rounded">mobileView</code> state to Zustand store with values: 'jarvis-app' | 'chat' | 'history'</p>
          </div>
          <div className="flex gap-3">
            <ArrowRight className="w-4 h-4 text-[#58a6ff] flex-shrink-0 mt-1" />
            <p><strong>Step 3:</strong> Create <code className="bg-[#333] px-1 rounded">JarvisLayoutMobile</code> - single div that renders EITHER iframe OR chat based on mobileView</p>
          </div>
          <div className="flex gap-3">
            <ArrowRight className="w-4 h-4 text-[#58a6ff] flex-shrink-0 mt-1" />
            <p><strong>Step 4:</strong> Update JarvisNavbar - move Settings to left, add App/Chat toggle buttons for mobile</p>
          </div>
          <div className="flex gap-3">
            <ArrowRight className="w-4 h-4 text-[#58a6ff] flex-shrink-0 mt-1" />
            <p><strong>Step 5:</strong> Wrap JarvisLayout with conditional: <code className="bg-[#333] px-1 rounded">{`{isDesktop ? <JarvisLayout /> : <JarvisLayoutMobile />}`}</code></p>
          </div>
        </div>
      </section>

      {/* Code Reference */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-2">Key Code Reference (from My Jarvis Web)</h2>
        <pre className="text-xs text-[#e6edf3] font-mono bg-[#252525] p-4 rounded-lg overflow-x-auto">
{`// useIsDesktop hook pattern
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(min-width: 1024px)').matches;
    }
    return true; // SSR default
  });

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return isDesktop;
}`}
        </pre>
      </section>

      {/* Deliverable */}
      <section className="bg-[#f59e0b]/10 rounded-xl p-6 border border-[#f59e0b]/30">
        <h2 className="text-lg font-semibold text-[#f59e0b] mb-2">Deliverable</h2>
        <p className="text-sm text-[#e6edf3]">
          My Jarvis VK works on mobile devices. Users can view the My Jarvis App (iframe) OR the VK chat,
          toggling between them via the top bar. The top bar matches My Jarvis Web styling with Settings
          on the left and Chat/History/Plus icons on the right.
        </p>
      </section>
    </div>
  );
}
