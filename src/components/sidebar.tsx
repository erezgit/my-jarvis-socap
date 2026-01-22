import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Box, Package, Users, Settings, BookOpen, Map, FileCode, Volume2, Zap, Server, Megaphone, Brain, Sparkles, Grid3X3, Search, Rocket } from "lucide-react";
import { Orb, oceanDepthsPreset, galaxyPreset, emeraldPreset, goldenGlowPreset } from "react-ai-orb";

// Jarvis state for the sidebar orb - LIVE CANVAS: edit this to change orb state
type JarvisState = "idle" | "thinking" | "listening" | "talking";
const JARVIS_STATE: JarvisState = "idle";

// State configurations for the orb - Apple-inspired: subtle, understated
const stateConfigs: Record<JarvisState, { preset: typeof oceanDepthsPreset; speed: number }> = {
  idle: { preset: oceanDepthsPreset, speed: 0.15 },
  thinking: { preset: galaxyPreset, speed: 0.8 },
  listening: { preset: emeraldPreset, speed: 0.4 },
  talking: { preset: goldenGlowPreset, speed: 0.6 },
};

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/mission-control", icon: Grid3X3, label: "Mission Control" },
  { href: "/memory", icon: Brain, label: "Memory" },
  { href: "/jarvis-on-vk", icon: Zap, label: "Jarvis on VK Implementation" },
  { href: "/jarvis-vk", icon: Server, label: "Jarvis VK Architecture" },
  { href: "/roadmap", icon: Map, label: "Roadmap" },
  { href: "/claudemd", icon: FileCode, label: "CLAUDE.md" },
  { href: "/skills", icon: BookOpen, label: "Skills" },
  { href: "/voice-history", icon: Volume2, label: "Voice History" },
  { href: "/architecture", icon: Box, label: "Architecture" },
  { href: "/product", icon: Package, label: "Product" },
  { href: "/marketing", icon: Megaphone, label: "Marketing" },
  { href: "/expression", icon: Sparkles, label: "Expression" },
  { href: "/research", icon: Search, label: "Research" },
  { href: "/process-evolution", icon: Rocket, label: "Process Evolution" },
  { href: "/users", icon: Users, label: "Users" },
];

export function Sidebar() {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <div className="hidden md:flex w-14 bg-[#1a1a1a] flex-col items-center py-4 gap-2">
      {/* Jarvis Orb - LIVE CANVAS: controlled by JARVIS_STATE variable */}
      <div className="w-6 h-6 flex items-center justify-center mt-2 mb-4">
        <Orb
          {...stateConfigs[JARVIS_STATE].preset}
          size={0.28}
          animationSpeedBase={stateConfigs[JARVIS_STATE].speed}
        />
      </div>

      {/* Nav Items */}
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(item.href));

        return (
          <Link
            key={item.href}
            to={item.href}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
              isActive
                ? "bg-[#333] text-white"
                : "text-[#6e7681] hover:bg-[#252525] hover:text-white"
            }`}
            title={item.label}
          >
            <Icon className="w-5 h-5" />
          </Link>
        );
      })}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom icon */}
      <Link
        to="/"
        className="w-10 h-10 rounded-lg flex items-center justify-center text-[#6e7681] hover:bg-[#252525] hover:text-white transition-colors"
        title="Settings"
      >
        <Settings className="w-5 h-5" />
      </Link>
    </div>
  );
}
