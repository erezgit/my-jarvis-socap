"use client";

import React from "react";
import {
  CheckCircle2,
  Circle,
  Smartphone,
  Monitor,
  Layout,
  ArrowRight,
  AlertTriangle,
  Layers,
  Code,
  FileCode,
  Zap,
  Settings,
  MessageSquare,
  History,
  Plus,
  Eye,
  EyeOff,
} from "lucide-react";

// ============================================================================
// PHASE METADATA
// ============================================================================

const phaseInfo = {
  phase: "Phase 10.5",
  title: "Mobile UI Polish",
  status: "in-progress",
  statusColor: "#f59e0b",
  updatedDate: "January 26, 2026",
  keyInsight:
    "my-jarvis-web has a mature responsive system with 1024px breakpoint, MobileLayout with panel switching, and a clean navbar. my-jarvis-web-vk uses Allotment with fixed minSize constraints (300+400=700px minimum) that breaks on mobile. We need to adapt the my-jarvis-web mobile patterns.",
};

// ============================================================================
// THE PROBLEM
// ============================================================================

const problemDetails = {
  title: "Allotment Split-Screen Breaks on Mobile",
  description:
    "JarvisLayout.tsx uses Allotment library for a 66/34 split-screen layout. This breaks on mobile because:",
  issues: [
    {
      issue: "Fixed minimum sizes",
      detail: "Left pane minSize=300px + Right pane minSize=400px = 700px minimum width required",
      impact: "Most phones are 360-414px wide - layout can't fit",
    },
    {
      issue: "No responsive detection",
      detail: "No useIsDesktop/useIsMobile hook - always renders split view",
      impact: "Users on tablets/phones see broken horizontal scroll or squished content",
    },
    {
      issue: "Cluttered navbar",
      detail: "JarvisNavbar has 6 icons on right side: Plus, History, Chat, Terminal, Settings, Logout",
      impact: "Too many touch targets, doesn't match my-jarvis-web styling",
    },
    {
      issue: "No view switching",
      detail: "Can't toggle between iframe view and chat view on small screens",
      impact: "Users must see both panels or neither - no single-panel option",
    },
  ],
};

// ============================================================================
// ARCHITECTURE COMPARISON
// ============================================================================

const architectureComparison = {
  myJarvisWeb: {
    title: "my-jarvis-web (Reference)",
    color: "#3fb950",
    architecture: {
      responsiveHook: "useIsDesktop() with 1024px breakpoint",
      layoutSwitch: "ResponsiveLayout renders DesktopLayout OR MobileLayout (never both)",
      mobileLayout: "Single panel with 4 tabs: Files, Preview, Chat, Settings",
      navbar: "Mobile: sticky top bar with left/right button groups",
      viewState: "URL-based: ?tab=files|preview|chat|settings",
      panelRendering: "All panels absolute positioned, toggle visibility with CSS display",
    },
    keyFiles: [
      { file: "components/desktop/layout/ResponsiveLayout.tsx", purpose: "Conditional layout wrapper" },
      { file: "components/desktop/layout/MobileLayout.tsx", purpose: "4-panel mobile UI" },
      { file: "hooks/use-mobile.tsx", purpose: "768px breakpoint hook" },
    ],
  },
  myJarvisWebVK: {
    title: "my-jarvis-web-vk (Current)",
    color: "#f59e0b",
    architecture: {
      responsiveHook: "NONE - no responsive detection",
      layoutSwitch: "NONE - always renders JarvisLayout with Allotment",
      mobileLayout: "NONE - no mobile-specific component",
      navbar: "JarvisNavbar with 6 icons on right, 'My Jarvis' text on left",
      viewState: "Zustand: jarvisView = 'chat' | 'history' (toggles sidebar visibility)",
      panelRendering: "Allotment panes with minSize constraints",
    },
    keyFiles: [
      { file: "components/jarvis/JarvisLayout.tsx", purpose: "Allotment 66/34 split" },
      { file: "components/ui-new/views/JarvisNavbar.tsx", purpose: "Top navbar with icons" },
      { file: "stores/useLayoutStore.ts", purpose: "Zustand layout state" },
    ],
  },
};

// ============================================================================
// TARGET ARCHITECTURE
// ============================================================================

const targetArchitecture = {
  title: "Target Architecture for Mobile Support",
  overview: "Add responsive wrapper around JarvisLayout that renders either desktop split-view or mobile single-panel view",
  components: [
    {
      name: "useIsDesktop()",
      type: "Hook",
      purpose: "Detect screen width >= 1024px",
      implementation: `function useIsDesktop() {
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
}`,
    },
    {
      name: "mobileView state",
      type: "Zustand",
      purpose: "Track which panel is visible on mobile",
      implementation: `// In useLayoutStore.ts
type MobileView = 'jarvis-app' | 'chat' | 'history';

mobileView: 'chat' as MobileView,
setMobileView: (view: MobileView) => set({ mobileView: view }),`,
    },
    {
      name: "JarvisLayoutMobile",
      type: "Component",
      purpose: "Single-panel layout for mobile screens",
      implementation: `function JarvisLayoutMobile({ children }) {
  const mobileView = useMobileView();
  const viteUrl = useViteUrl();

  return (
    <div className="flex flex-col h-screen">
      <JarvisNavbarMobile />
      <div className="flex-1 relative overflow-hidden">
        {/* Jarvis App Panel (iframe) */}
        <div className={cn(
          "absolute inset-0",
          mobileView === 'jarvis-app' ? 'block' : 'hidden'
        )}>
          <iframe src={viteUrl} className="w-full h-full" />
        </div>

        {/* Chat/History Panel (VK) */}
        <div className={cn(
          "absolute inset-0",
          mobileView !== 'jarvis-app' ? 'block' : 'hidden'
        )}>
          {children}
        </div>
      </div>
    </div>
  );
}`,
    },
    {
      name: "JarvisResponsiveLayout",
      type: "Component",
      purpose: "Wrapper that chooses desktop or mobile layout",
      implementation: `function JarvisResponsiveLayout({ children }) {
  const isDesktop = useIsDesktop();

  return isDesktop ? (
    <JarvisLayout>{children}</JarvisLayout>
  ) : (
    <JarvisLayoutMobile>{children}</JarvisLayoutMobile>
  );
}`,
    },
  ],
};

// ============================================================================
// NAVBAR REDESIGN
// ============================================================================

const navbarRedesign = {
  current: {
    label: "Current JarvisNavbar",
    left: ["'My Jarvis' text"],
    right: ["Plus", "History", "Chat", "Terminal", "Settings", "Logout"],
    issues: ["6 icons is too many", "Settings buried on right", "No app toggle for mobile"],
  },
  targetDesktop: {
    label: "Target Desktop Navbar",
    left: ["Settings icon"],
    center: [],
    right: ["Plus", "History", "Chat"],
    notes: ["Terminal moved to Settings page", "Logout moved to Settings page", "Cleaner, matches my-jarvis-web"],
  },
  targetMobile: {
    label: "Target Mobile Navbar",
    left: ["Settings icon"],
    center: [],
    right: ["App (toggle iframe)", "Plus", "History", "Chat"],
    notes: ["App button toggles between iframe and chat views", "Same core icons as desktop plus App toggle"],
  },
};

// ============================================================================
// LAYOUT DIAGRAMS
// ============================================================================

const layoutDiagrams = {
  desktop: {
    label: "Desktop Layout (>= 1024px)",
    description: "Split screen with resizable Allotment panes",
    structure: [
      { panel: "My Jarvis App (iframe)", width: "66%", minWidth: "300px" },
      { panel: "VK Chat Panel", width: "34%", minWidth: "400px" },
    ],
  },
  mobile: {
    label: "Mobile Layout (< 1024px)",
    description: "Single panel with view switcher in navbar",
    views: [
      { view: "jarvis-app", shows: "Full-screen iframe (My Jarvis App)", icon: "Eye" },
      { view: "chat", shows: "Full-screen VK Chat", icon: "MessageSquare" },
      { view: "history", shows: "Full-screen History/Sessions list", icon: "History" },
    ],
  },
};

// ============================================================================
// IMPLEMENTATION TASKS
// ============================================================================

const implementationTasks = [
  {
    step: 1,
    title: "Create useIsDesktop hook",
    file: "src/hooks/useIsDesktop.ts",
    tasks: [
      { text: "Create new file with useIsDesktop hook", done: false },
      { text: "Use 1024px breakpoint (matches my-jarvis-web)", done: false },
      { text: "Handle SSR with default value", done: false },
      { text: "Add mediaQuery change listener for real-time updates", done: false },
    ],
  },
  {
    step: 2,
    title: "Add mobileView state to Zustand",
    file: "src/stores/useLayoutStore.ts",
    tasks: [
      { text: "Add MobileView type: 'jarvis-app' | 'chat' | 'history'", done: false },
      { text: "Add mobileView state (default: 'chat')", done: false },
      { text: "Add setMobileView action", done: false },
      { text: "Add useMobileView selector hook", done: false },
    ],
  },
  {
    step: 3,
    title: "Create JarvisLayoutMobile component",
    file: "src/components/jarvis/JarvisLayoutMobile.tsx",
    tasks: [
      { text: "Create single-panel layout container", done: false },
      { text: "Add absolute positioned panels (iframe + chat)", done: false },
      { text: "Toggle visibility based on mobileView state", done: false },
      { text: "Handle iframe loading and error states", done: false },
    ],
  },
  {
    step: 4,
    title: "Create JarvisNavbarMobile component",
    file: "src/components/ui-new/views/JarvisNavbarMobile.tsx",
    tasks: [
      { text: "Create mobile-optimized navbar", done: false },
      { text: "Settings on left side", done: false },
      { text: "App/Chat/History/Plus buttons on right", done: false },
      { text: "Highlight active view button", done: false },
    ],
  },
  {
    step: 5,
    title: "Create JarvisResponsiveLayout wrapper",
    file: "src/components/jarvis/JarvisResponsiveLayout.tsx",
    tasks: [
      { text: "Import useIsDesktop hook", done: false },
      { text: "Conditionally render JarvisLayout or JarvisLayoutMobile", done: false },
      { text: "Pass children through to both layouts", done: false },
    ],
  },
  {
    step: 6,
    title: "Update routing to use responsive layout",
    file: "src/routes/jarvis.tsx (or App.tsx)",
    tasks: [
      { text: "Replace JarvisLayout with JarvisResponsiveLayout", done: false },
      { text: "Ensure flyAppUrl flows through correctly", done: false },
      { text: "Test on desktop - should work exactly as before", done: false },
    ],
  },
  {
    step: 7,
    title: "Simplify desktop JarvisNavbar",
    file: "src/components/ui-new/views/JarvisNavbar.tsx",
    tasks: [
      { text: "Move Settings icon to left side", done: false },
      { text: "Remove Terminal icon (move to settings page)", done: false },
      { text: "Remove Logout icon (move to settings page)", done: false },
      { text: "Keep: Plus, History, Chat on right", done: false },
    ],
  },
  {
    step: 8,
    title: "Testing",
    file: "N/A",
    tasks: [
      { text: "Test on Chrome DevTools mobile emulation (iPhone, Pixel)", done: false },
      { text: "Test on actual mobile device", done: false },
      { text: "Test view switching works correctly", done: false },
      { text: "Verify iframe loads on mobile (may need touch-action CSS)", done: false },
      { text: "Test navbar touch targets are large enough (44px minimum)", done: false },
    ],
  },
];

// ============================================================================
// FILE STRUCTURE
// ============================================================================

const fileStructure = {
  newFiles: [
    { path: "src/hooks/useIsDesktop.ts", purpose: "Responsive breakpoint detection hook" },
    { path: "src/components/jarvis/JarvisLayoutMobile.tsx", purpose: "Mobile single-panel layout" },
    { path: "src/components/jarvis/JarvisResponsiveLayout.tsx", purpose: "Desktop/mobile layout switcher" },
    { path: "src/components/ui-new/views/JarvisNavbarMobile.tsx", purpose: "Mobile-optimized navbar" },
  ],
  modifiedFiles: [
    { path: "src/stores/useLayoutStore.ts", change: "Add mobileView state and setMobileView action" },
    { path: "src/components/ui-new/views/JarvisNavbar.tsx", change: "Simplify: Settings left, remove Terminal/Logout" },
    { path: "src/routes/jarvis.tsx or App.tsx", change: "Use JarvisResponsiveLayout instead of JarvisLayout" },
  ],
  unchangedFiles: [
    { path: "src/components/jarvis/JarvisLayout.tsx", reason: "Desktop layout works fine, no changes needed" },
    { path: "src/components/ui-new/containers/WorkspacesLayout.tsx", reason: "Core VK layout, don't touch" },
  ],
};

// ============================================================================
// KEY PATTERNS FROM MY-JARVIS-WEB
// ============================================================================

const keyPatterns = [
  {
    pattern: "Conditional Layout Rendering",
    description: "Only one layout exists in DOM at a time",
    code: `{isDesktop ? <DesktopLayout /> : <MobileLayout />}`,
    benefit: "Cleaner DOM, no hidden elements consuming resources",
  },
  {
    pattern: "Absolute Positioned Panels",
    description: "All panels share same container, toggle with display",
    code: `<div className="absolute inset-0 {visible ? 'block' : 'hidden'}">`,
    benefit: "Instant view switching, no layout reflow",
  },
  {
    pattern: "URL-based View State (Optional)",
    description: "Sync mobile view to URL for back button support",
    code: `router.push('?view=chat', { scroll: false })`,
    benefit: "Browser back button works naturally",
  },
  {
    pattern: "Touch Target Sizing",
    description: "Mobile buttons need minimum 44x44px touch area",
    code: `className="min-w-[44px] min-h-[44px]"`,
    benefit: "Accessible on touch devices",
  },
];

// ============================================================================
// COMPONENT
// ============================================================================

export default function Phase10_5MobileUIPolishTab() {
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

      {/* The Problem */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#f85149]" />
          {problemDetails.title}
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">{problemDetails.description}</p>
        <div className="space-y-3">
          {problemDetails.issues.map((item, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4 border-l-4 border-[#f85149]">
              <div className="flex items-start gap-3">
                <span className="text-lg font-bold text-[#f85149]">{i + 1}</span>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-[#e6edf3] mb-1">{item.issue}</h4>
                  <p className="text-xs text-[#8b949e] mb-1">{item.detail}</p>
                  <p className="text-xs text-[#f85149]">Impact: {item.impact}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture Comparison */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#58a6ff]" />
          Architecture Comparison
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* my-jarvis-web */}
          <div
            className="bg-[#252525] rounded-lg p-4 border"
            style={{ borderColor: `${architectureComparison.myJarvisWeb.color}30` }}
          >
            <h3
              className="text-sm font-medium mb-3"
              style={{ color: architectureComparison.myJarvisWeb.color }}
            >
              {architectureComparison.myJarvisWeb.title}
            </h3>
            <div className="space-y-2 text-xs">
              {Object.entries(architectureComparison.myJarvisWeb.architecture).map(([key, value]) => (
                <div key={key}>
                  <span className="text-[#6e7681]">{key}: </span>
                  <span className="text-[#e6edf3]">{value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-[#333]">
              <div className="text-xs text-[#6e7681] mb-2">Key Files:</div>
              {architectureComparison.myJarvisWeb.keyFiles.map((f) => (
                <div key={f.file} className="text-xs mb-1">
                  <code className="text-[#58a6ff]">{f.file}</code>
                </div>
              ))}
            </div>
          </div>

          {/* my-jarvis-web-vk */}
          <div
            className="bg-[#252525] rounded-lg p-4 border"
            style={{ borderColor: `${architectureComparison.myJarvisWebVK.color}30` }}
          >
            <h3
              className="text-sm font-medium mb-3"
              style={{ color: architectureComparison.myJarvisWebVK.color }}
            >
              {architectureComparison.myJarvisWebVK.title}
            </h3>
            <div className="space-y-2 text-xs">
              {Object.entries(architectureComparison.myJarvisWebVK.architecture).map(([key, value]) => (
                <div key={key}>
                  <span className="text-[#6e7681]">{key}: </span>
                  <span className={value === "NONE" || value.includes("NONE") ? "text-[#f85149]" : "text-[#e6edf3]"}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-[#333]">
              <div className="text-xs text-[#6e7681] mb-2">Key Files:</div>
              {architectureComparison.myJarvisWebVK.keyFiles.map((f) => (
                <div key={f.file} className="text-xs mb-1">
                  <code className="text-[#f59e0b]">{f.file}</code>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Layout Diagrams */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Layout className="w-5 h-5 text-[#a78bfa]" />
          Target Layout Architecture
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Desktop */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Monitor className="w-4 h-4 text-[#58a6ff]" />
              <h3 className="text-sm font-medium text-[#e6edf3]">{layoutDiagrams.desktop.label}</h3>
            </div>
            <p className="text-xs text-[#8b949e] mb-4">{layoutDiagrams.desktop.description}</p>
            <div className="flex gap-2">
              {layoutDiagrams.desktop.structure.map((panel, i) => (
                <div
                  key={i}
                  className="bg-[#1e1e1e] rounded p-3 text-center"
                  style={{ flex: i === 0 ? 2 : 1 }}
                >
                  <div className="text-xs text-[#58a6ff] mb-1">{panel.width}</div>
                  <div className="text-xs text-[#e6edf3]">{panel.panel}</div>
                  <div className="text-xs text-[#6e7681]">min: {panel.minWidth}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile */}
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Smartphone className="w-4 h-4 text-[#3fb950]" />
              <h3 className="text-sm font-medium text-[#e6edf3]">{layoutDiagrams.mobile.label}</h3>
            </div>
            <p className="text-xs text-[#8b949e] mb-4">{layoutDiagrams.mobile.description}</p>
            <div className="space-y-2">
              {layoutDiagrams.mobile.views.map((v) => (
                <div key={v.view} className="bg-[#1e1e1e] rounded p-2 flex items-center gap-3">
                  <div className="w-20">
                    <span className="text-xs font-mono text-[#3fb950]">{v.view}</span>
                  </div>
                  <ArrowRight className="w-3 h-3 text-[#6e7681]" />
                  <span className="text-xs text-[#e6edf3]">{v.shows}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Navbar Redesign */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Navbar Redesign</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Current */}
          <div className="bg-[#252525] rounded-lg p-4 border border-[#f85149]/30">
            <h3 className="text-sm font-medium text-[#f85149] mb-3">{navbarRedesign.current.label}</h3>
            <div className="space-y-2 text-xs mb-3">
              <div>
                <span className="text-[#6e7681]">Left: </span>
                <span className="text-[#e6edf3]">{navbarRedesign.current.left.join(", ")}</span>
              </div>
              <div>
                <span className="text-[#6e7681]">Right: </span>
                <span className="text-[#e6edf3]">{navbarRedesign.current.right.join(", ")}</span>
              </div>
            </div>
            <div className="text-xs text-[#f85149]">
              Issues:
              <ul className="list-disc list-inside mt-1 space-y-1 text-[#8b949e]">
                {navbarRedesign.current.issues.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Target Desktop */}
          <div className="bg-[#252525] rounded-lg p-4 border border-[#58a6ff]/30">
            <h3 className="text-sm font-medium text-[#58a6ff] mb-3">{navbarRedesign.targetDesktop.label}</h3>
            <div className="space-y-2 text-xs mb-3">
              <div>
                <span className="text-[#6e7681]">Left: </span>
                <span className="text-[#e6edf3]">{navbarRedesign.targetDesktop.left.join(", ")}</span>
              </div>
              <div>
                <span className="text-[#6e7681]">Right: </span>
                <span className="text-[#e6edf3]">{navbarRedesign.targetDesktop.right.join(", ")}</span>
              </div>
            </div>
            <div className="text-xs text-[#3fb950]">
              Changes:
              <ul className="list-disc list-inside mt-1 space-y-1 text-[#8b949e]">
                {navbarRedesign.targetDesktop.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Target Mobile */}
          <div className="bg-[#252525] rounded-lg p-4 border border-[#3fb950]/30">
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">{navbarRedesign.targetMobile.label}</h3>
            <div className="space-y-2 text-xs mb-3">
              <div>
                <span className="text-[#6e7681]">Left: </span>
                <span className="text-[#e6edf3]">{navbarRedesign.targetMobile.left.join(", ")}</span>
              </div>
              <div>
                <span className="text-[#6e7681]">Right: </span>
                <span className="text-[#e6edf3]">{navbarRedesign.targetMobile.right.join(", ")}</span>
              </div>
            </div>
            <div className="text-xs text-[#3fb950]">
              Mobile-specific:
              <ul className="list-disc list-inside mt-1 space-y-1 text-[#8b949e]">
                {navbarRedesign.targetMobile.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Target Architecture Components */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-[#a78bfa]" />
          {targetArchitecture.title}
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">{targetArchitecture.overview}</p>
        <div className="space-y-4">
          {targetArchitecture.components.map((comp) => (
            <div key={comp.name} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-sm font-medium text-[#a78bfa]">{comp.name}</span>
                <span className="text-xs px-2 py-0.5 bg-[#333] rounded text-[#6e7681]">{comp.type}</span>
              </div>
              <p className="text-xs text-[#8b949e] mb-3">{comp.purpose}</p>
              <pre className="text-xs text-[#e6edf3] font-mono bg-[#1e1e1e] p-3 rounded-lg overflow-x-auto">
                {comp.implementation}
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* Key Patterns */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#f59e0b]" />
          Key Patterns from my-jarvis-web
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {keyPatterns.map((pattern) => (
            <div key={pattern.pattern} className="bg-[#252525] rounded-lg p-4">
              <h4 className="text-sm font-medium text-[#f59e0b] mb-2">{pattern.pattern}</h4>
              <p className="text-xs text-[#8b949e] mb-2">{pattern.description}</p>
              <pre className="text-xs font-mono text-[#e6edf3] bg-[#1e1e1e] p-2 rounded mb-2">
                {pattern.code}
              </pre>
              <p className="text-xs text-[#3fb950]">Benefit: {pattern.benefit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* File Structure */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <FileCode className="w-5 h-5 text-[#58a6ff]" />
          File Changes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* New Files */}
          <div className="bg-[#252525] rounded-lg p-4 border border-[#3fb950]/30">
            <h3 className="text-sm font-medium text-[#3fb950] mb-3">New Files</h3>
            <div className="space-y-2">
              {fileStructure.newFiles.map((f) => (
                <div key={f.path} className="text-xs">
                  <code className="text-[#3fb950] block">{f.path}</code>
                  <span className="text-[#6e7681]">{f.purpose}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Modified Files */}
          <div className="bg-[#252525] rounded-lg p-4 border border-[#f59e0b]/30">
            <h3 className="text-sm font-medium text-[#f59e0b] mb-3">Modified Files</h3>
            <div className="space-y-2">
              {fileStructure.modifiedFiles.map((f) => (
                <div key={f.path} className="text-xs">
                  <code className="text-[#f59e0b] block">{f.path}</code>
                  <span className="text-[#6e7681]">{f.change}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Unchanged Files */}
          <div className="bg-[#252525] rounded-lg p-4 border border-[#6e7681]/30">
            <h3 className="text-sm font-medium text-[#6e7681] mb-3">Unchanged Files</h3>
            <div className="space-y-2">
              {fileStructure.unchangedFiles.map((f) => (
                <div key={f.path} className="text-xs">
                  <code className="text-[#6e7681] block">{f.path}</code>
                  <span className="text-[#6e7681]">{f.reason}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Tasks */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Implementation Steps</h2>
        <div className="space-y-4">
          {implementationTasks.map((step) => (
            <div key={step.step} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-lg font-bold text-[#58a6ff]">Step {step.step}</span>
                <span className="text-sm font-medium text-[#e6edf3]">{step.title}</span>
                <code className="text-xs text-[#6e7681] ml-auto">{step.file}</code>
              </div>
              <div className="space-y-2">
                {step.tasks.map((task, i) => (
                  <div key={i} className="flex items-start gap-3 px-3 py-2 rounded bg-[#1e1e1e]">
                    {task.done ? (
                      <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#6e7681] flex-shrink-0 mt-0.5" />
                    )}
                    <span className="text-sm text-[#e6edf3]">{task.text}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Deliverable */}
      <section className="bg-[#3fb950]/10 rounded-xl p-6 border border-[#3fb950]/30">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-2">Deliverable</h2>
        <p className="text-sm text-[#e6edf3] mb-4">
          My Jarvis VK works on mobile devices with a responsive layout that adapts to screen size:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Monitor className="w-4 h-4 text-[#58a6ff]" />
              <span className="text-sm font-medium text-[#e6edf3]">Desktop (&gt;= 1024px)</span>
            </div>
            <p className="text-xs text-[#8b949e]">
              Split-screen with resizable Allotment panes. 2/3 iframe + 1/3 chat. Simplified navbar with Settings on left.
            </p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Smartphone className="w-4 h-4 text-[#3fb950]" />
              <span className="text-sm font-medium text-[#e6edf3]">Mobile (&lt; 1024px)</span>
            </div>
            <p className="text-xs text-[#8b949e]">
              Single-panel view with navbar toggle. Switch between My Jarvis App (iframe), Chat, and History views.
            </p>
          </div>
        </div>
      </section>

      {/* Visual Navbar Mockup */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Navbar Visual Mockup</h2>
        <div className="space-y-4">
          {/* Desktop Navbar */}
          <div>
            <div className="text-xs text-[#6e7681] mb-2">Desktop Navbar</div>
            <div className="bg-[#252525] rounded-lg p-3 flex items-center justify-between border border-[#333]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-[#333] flex items-center justify-center">
                  <Settings className="w-4 h-4 text-[#8b949e]" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-[#3fb950]/20 flex items-center justify-center">
                  <Plus className="w-4 h-4 text-[#3fb950]" />
                </div>
                <div className="w-8 h-8 rounded bg-[#333] flex items-center justify-center">
                  <History className="w-4 h-4 text-[#8b949e]" />
                </div>
                <div className="w-8 h-8 rounded bg-[#58a6ff]/20 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-[#58a6ff]" />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Navbar */}
          <div>
            <div className="text-xs text-[#6e7681] mb-2">Mobile Navbar</div>
            <div className="bg-[#252525] rounded-lg p-3 flex items-center justify-between border border-[#333]">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded bg-[#333] flex items-center justify-center">
                  <Settings className="w-5 h-5 text-[#8b949e]" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded bg-[#333] flex items-center justify-center">
                  <Eye className="w-5 h-5 text-[#8b949e]" />
                </div>
                <div className="w-10 h-10 rounded bg-[#3fb950]/20 flex items-center justify-center">
                  <Plus className="w-5 h-5 text-[#3fb950]" />
                </div>
                <div className="w-10 h-10 rounded bg-[#333] flex items-center justify-center">
                  <History className="w-5 h-5 text-[#8b949e]" />
                </div>
                <div className="w-10 h-10 rounded bg-[#58a6ff]/20 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-[#58a6ff]" />
                </div>
              </div>
            </div>
            <div className="text-xs text-[#6e7681] mt-2">
              Note: Mobile buttons are larger (44x44px min) for touch targets. Eye icon toggles to show My Jarvis App iframe.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
