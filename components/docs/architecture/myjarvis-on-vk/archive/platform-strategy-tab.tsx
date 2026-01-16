"use client";

import {
  Monitor,
  Globe,
  Smartphone,
  Check,
  X,
  AlertTriangle,
  Zap,
  DollarSign,
  Clock,
  Users,
  Code,
  ArrowRight,
  Star,
  Package,
} from "lucide-react";

// Platform options data
const desktopOptions = [
  {
    name: "Tauri",
    description: "Rust-based framework using native OS webview",
    pros: [
      "Tiny app size (3-10MB vs 150MB+ for Electron)",
      "Low memory usage (30-50MB idle vs 150-300MB)",
      "Fast startup (<0.5s vs 1-2s)",
      "Built-in security with capability-based permissions",
      "Tauri 2.x supports iOS/Android from same codebase",
    ],
    cons: [
      "Requires Rust knowledge for native features",
      "Smaller ecosystem than Electron",
      "WebView varies by OS (potential inconsistencies)",
      "Less mature tooling",
    ],
    effort: "Medium (2-3 weeks)",
    recommendation: "RECOMMENDED",
    color: "#3fb950",
  },
  {
    name: "Electron",
    description: "Chromium-based framework, industry standard",
    pros: [
      "Massive ecosystem and documentation",
      "Full Node.js access",
      "Proven at scale (VS Code, Slack, Discord)",
      "Consistent rendering across all platforms",
      "Team already knows JavaScript/React",
    ],
    cons: [
      "Large app size (150MB+ minimum)",
      "High memory usage (150-300MB idle)",
      "Slower startup (1-2 seconds)",
      "Security concerns (full Node access by default)",
    ],
    effort: "Low (1-2 weeks)",
    recommendation: "VIABLE",
    color: "#58a6ff",
  },
  {
    name: "Wrap Web App",
    description: "Deploy web app as desktop via Tauri/Electron wrapper",
    pros: [
      "Fastest path to desktop (days, not weeks)",
      "100% code sharing with web",
      "Single codebase to maintain",
      "Can add native features incrementally",
    ],
    cons: [
      "No offline capability without extra work",
      "Limited native integrations initially",
      "Feels like wrapped website if not polished",
    ],
    effort: "Very Low (days)",
    recommendation: "MVP PATH",
    color: "#a78bfa",
  },
];

const webOptions = [
  {
    name: "Current: Next.js SPA",
    description: "VK frontend is already a React SPA with Vite",
    status: "EXISTS",
    pros: [
      "Already built and working",
      "Responsive design possible with Tailwind",
      "No app store approval needed",
      "Instant updates for all users",
      "SEO benefits (if needed)",
    ],
    cons: [
      "No offline support without PWA features",
      "Less 'app-like' feel on mobile",
      "Browser chrome takes screen space",
    ],
    color: "#3fb950",
  },
  {
    name: "PWA Enhancement",
    description: "Add PWA capabilities to existing web app",
    status: "ADDITIVE",
    pros: [
      "Home screen installable on all platforms",
      "Offline capability with Service Workers",
      "Push notifications (limited on iOS)",
      "App-like experience in browser",
      "No app store fees or approval",
    ],
    cons: [
      "iOS PWA support still limited",
      "No access to all native APIs",
      "Still feels like web on some devices",
    ],
    color: "#58a6ff",
  },
];

const mobileOptions = [
  {
    name: "React Native",
    description: "JavaScript-based native mobile development",
    pros: [
      "Team knows React already",
      "Large ecosystem and community",
      "Powers 12.57% of top 500 US apps",
      "Good native API access",
      "Expo makes development faster",
    ],
    cons: [
      "Separate codebase from web",
      "Performance overhead vs pure native",
      "Bridge architecture adds complexity",
      "Some native features need custom modules",
    ],
    effort: "High (6-8 weeks)",
    recommendation: "IF NEEDED",
    color: "#58a6ff",
  },
  {
    name: "Flutter",
    description: "Dart-based cross-platform framework by Google",
    pros: [
      "Higher performance (custom rendering engine)",
      "Beautiful, consistent UI across platforms",
      "Most used cross-platform framework (46%)",
      "Single codebase for mobile, web, desktop",
    ],
    cons: [
      "Requires learning Dart",
      "Separate codebase from React web app",
      "Larger app size than React Native",
      "Team has no Dart experience",
    ],
    effort: "High (8-10 weeks)",
    recommendation: "NOT RECOMMENDED",
    color: "#f0883e",
  },
  {
    name: "PWA (Mobile)",
    description: "Progressive Web App accessed via mobile browser",
    pros: [
      "ZERO additional development",
      "Same codebase as desktop web",
      "Instant updates",
      "No app store approval/fees",
      "Works on any mobile device",
    ],
    cons: [
      "iOS Safari limitations (notifications, etc.)",
      "Less 'native' feel",
      "Can't access all device APIs",
      "No app store discoverability",
    ],
    effort: "Very Low (add PWA to existing)",
    recommendation: "MVP PATH",
    color: "#3fb950",
  },
  {
    name: "Capacitor + Existing Web",
    description: "Wrap existing web app in native container",
    pros: [
      "Uses existing React codebase",
      "App store distribution",
      "Access to native APIs via plugins",
      "Capacitor by Ionic is well-maintained",
    ],
    cons: [
      "Still WebView-based (not truly native)",
      "Some performance limitations",
      "Plugin ecosystem smaller than RN",
    ],
    effort: "Medium (3-4 weeks)",
    recommendation: "HYBRID OPTION",
    color: "#a78bfa",
  },
];

// Shared code analysis
const codeShareMatrix = [
  { layer: "UI Components", web: "100%", desktop: "100%", mobile: "0-100%*", note: "React web shares fully; mobile varies by approach" },
  { layer: "State Management", web: "100%", desktop: "100%", mobile: "70-100%", note: "Zustand/Redux can share with RN; Flutter needs rewrite" },
  { layer: "API Client", web: "100%", desktop: "100%", mobile: "90-100%", note: "HTTP layer highly shareable" },
  { layer: "Business Logic", web: "100%", desktop: "100%", mobile: "80-100%", note: "TypeScript logic can share" },
  { layer: "Native Features", web: "N/A", desktop: "Via bridge", mobile: "Platform specific", note: "Always requires platform work" },
];

// Recommended sequence
const developmentSequence = [
  {
    phase: "Phase 1 (Now)",
    title: "Web-First MVP",
    items: [
      "Complete VK React app with auth",
      "Add responsive design for mobile browsers",
      "Add basic PWA manifest + service worker",
    ],
    platforms: "Web (Desktop + Mobile Browsers)",
    effort: "Already in progress",
    color: "#3fb950",
  },
  {
    phase: "Phase 2 (Month 2)",
    title: "Desktop Wrapper",
    items: [
      "Wrap web app in Tauri",
      "Add system tray icon",
      "Enable desktop notifications",
      "Optional: auto-launch on startup",
    ],
    platforms: "macOS, Windows, Linux",
    effort: "1-2 weeks",
    color: "#58a6ff",
  },
  {
    phase: "Phase 3 (Month 3+)",
    title: "Mobile Strategy",
    items: [
      "Evaluate if mobile app is needed (users will tell us)",
      "If yes: Start with Capacitor wrapper",
      "If high demand: Consider React Native for native feel",
    ],
    platforms: "iOS, Android",
    effort: "2-8 weeks depending on approach",
    color: "#a78bfa",
  },
];

export default function PlatformStrategyTab() {
  return (
    <div className="space-y-6">
      {/* Executive Summary */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Star className="w-5 h-5 text-[#f0883e]" />
          Executive Summary
        </h2>
        <div className="bg-[#3fb950]/10 rounded-lg p-4 mb-4">
          <p className="text-[#e6edf3] font-medium mb-2">Recommendation: Web-First with Progressive Enhancement</p>
          <p className="text-[#6e7681] text-sm">
            Build the web app first (already happening), make it responsive, add PWA capabilities.
            Desktop comes cheap via Tauri wrapper. Native mobile only if users demand it.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-[#252525] rounded-lg p-4">
            <Globe className="w-8 h-8 text-[#3fb950] mx-auto mb-2" />
            <div className="text-[#e6edf3] font-medium">Web (Priority 1)</div>
            <div className="text-xs text-[#6e7681]">Responsive PWA</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <Monitor className="w-8 h-8 text-[#58a6ff] mx-auto mb-2" />
            <div className="text-[#e6edf3] font-medium">Desktop (Priority 2)</div>
            <div className="text-xs text-[#6e7681]">Tauri Wrapper</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <Smartphone className="w-8 h-8 text-[#a78bfa] mx-auto mb-2" />
            <div className="text-[#e6edf3] font-medium">Mobile (Priority 3)</div>
            <div className="text-xs text-[#6e7681]">PWA → Capacitor if needed</div>
          </div>
        </div>
      </section>

      {/* Desktop Options */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Monitor className="w-5 h-5 text-[#58a6ff]" />
          Desktop App Options
        </h2>
        <div className="space-y-4">
          {desktopOptions.map((option) => (
            <div key={option.name} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-[#e6edf3] font-medium">{option.name}</h3>
                  <p className="text-xs text-[#6e7681]">{option.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#6e7681] bg-[#1a1a1a] px-2 py-1 rounded">
                    <Clock className="w-3 h-3 inline mr-1" />
                    {option.effort}
                  </span>
                  <span
                    className="text-xs px-2 py-1 rounded font-medium"
                    style={{ backgroundColor: `${option.color}20`, color: option.color }}
                  >
                    {option.recommendation}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[#3fb950] mb-1 font-medium">Pros</p>
                  <ul className="space-y-1">
                    {option.pros.map((pro, i) => (
                      <li key={i} className="text-xs text-[#6e7681] flex items-start gap-1">
                        <Check className="w-3 h-3 text-[#3fb950] mt-0.5 flex-shrink-0" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs text-[#f85149] mb-1 font-medium">Cons</p>
                  <ul className="space-y-1">
                    {option.cons.map((con, i) => (
                      <li key={i} className="text-xs text-[#6e7681] flex items-start gap-1">
                        <X className="w-3 h-3 text-[#f85149] mt-0.5 flex-shrink-0" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Web Options */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Globe className="w-5 h-5 text-[#3fb950]" />
          Web App Strategy
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {webOptions.map((option) => (
            <div key={option.name} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[#e6edf3] font-medium">{option.name}</h3>
                <span
                  className="text-xs px-2 py-1 rounded font-medium"
                  style={{ backgroundColor: `${option.color}20`, color: option.color }}
                >
                  {option.status}
                </span>
              </div>
              <p className="text-xs text-[#6e7681] mb-3">{option.description}</p>
              <div className="space-y-2">
                <p className="text-xs text-[#3fb950] font-medium">Pros</p>
                <ul className="space-y-1">
                  {option.pros.slice(0, 3).map((pro, i) => (
                    <li key={i} className="text-xs text-[#6e7681] flex items-start gap-1">
                      <Check className="w-3 h-3 text-[#3fb950] mt-0.5 flex-shrink-0" />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mobile Options */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-[#a78bfa]" />
          Mobile App Options
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {mobileOptions.map((option) => (
            <div key={option.name} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[#e6edf3] font-medium text-sm">{option.name}</h3>
                <span
                  className="text-xs px-2 py-1 rounded font-medium"
                  style={{ backgroundColor: `${option.color}20`, color: option.color }}
                >
                  {option.recommendation}
                </span>
              </div>
              <p className="text-xs text-[#6e7681] mb-2">{option.description}</p>
              <div className="text-xs text-[#6e7681] bg-[#1a1a1a] px-2 py-1 rounded inline-block mb-2">
                <Clock className="w-3 h-3 inline mr-1" />
                {option.effort}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <ul className="space-y-0.5">
                    {option.pros.slice(0, 2).map((pro, i) => (
                      <li key={i} className="text-[#6e7681] flex items-start gap-1">
                        <Check className="w-3 h-3 text-[#3fb950] mt-0.5 flex-shrink-0" />
                        <span className="line-clamp-1">{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <ul className="space-y-0.5">
                    {option.cons.slice(0, 2).map((con, i) => (
                      <li key={i} className="text-[#6e7681] flex items-start gap-1">
                        <X className="w-3 h-3 text-[#f85149] mt-0.5 flex-shrink-0" />
                        <span className="line-clamp-1">{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Code Sharing Matrix */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-[#f0883e]" />
          Code Sharing Potential
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[#6e7681] border-b border-[#333]">
                <th className="py-2 pr-4">Layer</th>
                <th className="py-2 px-4">Web</th>
                <th className="py-2 px-4">Desktop</th>
                <th className="py-2 px-4">Mobile</th>
                <th className="py-2 pl-4">Note</th>
              </tr>
            </thead>
            <tbody>
              {codeShareMatrix.map((row) => (
                <tr key={row.layer} className="border-b border-[#252525]">
                  <td className="py-2 pr-4 text-[#e6edf3]">{row.layer}</td>
                  <td className="py-2 px-4 text-[#3fb950]">{row.web}</td>
                  <td className="py-2 px-4 text-[#58a6ff]">{row.desktop}</td>
                  <td className="py-2 px-4 text-[#a78bfa]">{row.mobile}</td>
                  <td className="py-2 pl-4 text-[#6e7681] text-xs">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[#6e7681] mt-3">
          * Mobile code sharing depends heavily on framework choice. PWA = 100% sharing. React Native = 70-80%. Flutter = 0%.
        </p>
      </section>

      {/* Development Sequence */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#f0883e]" />
          Recommended Development Sequence
        </h2>
        <div className="space-y-4">
          {developmentSequence.map((phase, i) => (
            <div key={phase.phase} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{ backgroundColor: `${phase.color}20`, color: phase.color }}
                >
                  {i + 1}
                </div>
                {i < developmentSequence.length - 1 && (
                  <div className="w-0.5 h-full bg-[#333] my-1" />
                )}
              </div>
              <div className="flex-1 bg-[#252525] rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-xs text-[#6e7681]">{phase.phase}</span>
                    <h3 className="text-[#e6edf3] font-medium">{phase.title}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-[#6e7681]">{phase.platforms}</div>
                    <div className="text-xs" style={{ color: phase.color }}>{phase.effort}</div>
                  </div>
                </div>
                <ul className="space-y-1">
                  {phase.items.map((item, j) => (
                    <li key={j} className="text-xs text-[#6e7681] flex items-center gap-2">
                      <ArrowRight className="w-3 h-3" style={{ color: phase.color }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Decision */}
      <section className="bg-[#a78bfa]/10 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-[#a78bfa] flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-[#e6edf3] font-semibold mb-2">Key Decision: Web-First, Wrapper Later</h3>
            <p className="text-[#6e7681] text-sm mb-3">
              Don&apos;t build native apps until you have users asking for them. The web app serves 90% of use cases.
              Desktop wrapper via Tauri is cheap insurance. Native mobile is expensive and should be demand-driven.
            </p>
            <div className="flex gap-4 text-xs">
              <div className="flex items-center gap-1">
                <DollarSign className="w-4 h-4 text-[#3fb950]" />
                <span className="text-[#6e7681]">Web-first saves $50k+ in initial dev</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4 text-[#58a6ff]" />
                <span className="text-[#6e7681]">Let user demand drive mobile investment</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Package className="w-5 h-5 text-[#f85149]" />
          Platform Comparison Summary
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[#6e7681] border-b border-[#333]">
                <th className="py-2">Criteria</th>
                <th className="py-2 text-center">Web (PWA)</th>
                <th className="py-2 text-center">Desktop (Tauri)</th>
                <th className="py-2 text-center">Mobile (RN)</th>
                <th className="py-2 text-center">Mobile (PWA)</th>
              </tr>
            </thead>
            <tbody className="text-[#e6edf3]">
              <tr className="border-b border-[#252525]">
                <td className="py-2 text-[#6e7681]">Development Effort</td>
                <td className="py-2 text-center text-[#3fb950]">✓ Exists</td>
                <td className="py-2 text-center text-[#3fb950]">1-2 weeks</td>
                <td className="py-2 text-center text-[#f0883e]">6-8 weeks</td>
                <td className="py-2 text-center text-[#3fb950]">Days</td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-2 text-[#6e7681]">Code Sharing</td>
                <td className="py-2 text-center">100%</td>
                <td className="py-2 text-center">100%</td>
                <td className="py-2 text-center">70-80%</td>
                <td className="py-2 text-center">100%</td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-2 text-[#6e7681]">Native Features</td>
                <td className="py-2 text-center text-[#f0883e]">Limited</td>
                <td className="py-2 text-center text-[#3fb950]">Full</td>
                <td className="py-2 text-center text-[#3fb950]">Full</td>
                <td className="py-2 text-center text-[#f0883e]">Limited</td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-2 text-[#6e7681]">App Store Needed</td>
                <td className="py-2 text-center text-[#3fb950]">No</td>
                <td className="py-2 text-center text-[#f0883e]">Optional</td>
                <td className="py-2 text-center text-[#f85149]">Yes</td>
                <td className="py-2 text-center text-[#3fb950]">No</td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-2 text-[#6e7681]">Maintenance Cost</td>
                <td className="py-2 text-center text-[#3fb950]">Low</td>
                <td className="py-2 text-center text-[#3fb950]">Low</td>
                <td className="py-2 text-center text-[#f85149]">High</td>
                <td className="py-2 text-center text-[#3fb950]">Low</td>
              </tr>
              <tr>
                <td className="py-2 text-[#6e7681]">Recommendation</td>
                <td className="py-2 text-center text-[#3fb950] font-medium">DO NOW</td>
                <td className="py-2 text-center text-[#58a6ff] font-medium">DO SOON</td>
                <td className="py-2 text-center text-[#6e7681] font-medium">IF NEEDED</td>
                <td className="py-2 text-center text-[#3fb950] font-medium">DO NOW</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
