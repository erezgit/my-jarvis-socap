"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Box, Package, Users, Settings, BookOpen, Map, FileCode, Network, Volume2, Zap, Server, Terminal } from "lucide-react";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/agent-orchestration", icon: Network, label: "Agent Orchestration" },
  { href: "/jarvis-on-vk", icon: Zap, label: "Jarvis on VK Implementation" },
  { href: "/jarvis-vk", icon: Server, label: "Jarvis VK Architecture" },
  { href: "/roadmap", icon: Map, label: "Roadmap" },
  { href: "/claudemd", icon: FileCode, label: "CLAUDE.md" },
  { href: "/skills", icon: BookOpen, label: "Skills" },
  { href: "/voice-history", icon: Volume2, label: "Voice History" },
  { href: "/architecture", icon: Box, label: "Architecture" },
  { href: "/product", icon: Package, label: "Product" },
  { href: "/users", icon: Users, label: "Users" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex w-14 bg-[#1a1a1a] border-r border-[#333] flex-col items-center py-4 gap-2">
      {/* Logo */}
      <div className="w-9 h-9 rounded-lg bg-[#58a6ff] flex items-center justify-center text-white font-bold text-sm mb-4">
        J
      </div>

      {/* Nav Items */}
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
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

      {/* Bottom icons */}
      <Link
        href="/terminal"
        prefetch={false}
        className="w-10 h-10 rounded-lg flex items-center justify-center text-[#6e7681] hover:bg-[#252525] hover:text-white transition-colors"
        title="Terminal"
      >
        <Terminal className="w-5 h-5" />
      </Link>
      <Link
        href="/"
        prefetch={false}
        className="w-10 h-10 rounded-lg flex items-center justify-center text-[#6e7681] hover:bg-[#252525] hover:text-white transition-colors"
        title="Settings"
      >
        <Settings className="w-5 h-5" />
      </Link>
    </div>
  );
}
