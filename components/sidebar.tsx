"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Box, Package, Users, Settings, BookOpen, Map, BarChart3, Target, MessageSquare, FileCode } from "lucide-react";

// Custom letter icons for ticket owners
const LetterE = () => (
  <div className="w-5 h-5 rounded text-xs font-bold flex items-center justify-center bg-[#58a6ff] text-white">
    E
  </div>
);

const LetterY = () => (
  <div className="w-5 h-5 rounded text-xs font-bold flex items-center justify-center bg-[#a78bfa] text-white">
    Y
  </div>
);

const LetterL = () => (
  <div className="w-5 h-5 rounded text-xs font-bold flex items-center justify-center bg-[#f778ba] text-white">
    L
  </div>
);

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/roadmap", icon: Map, label: "Roadmap" },
  { href: "/use-cases", icon: Target, label: "Use Cases" },
  { href: "/conversation-flow", icon: MessageSquare, label: "Conversation Flow" },
  { href: "/claudemd-analysis", icon: FileCode, label: "CLAUDE.md Erez" },
  { href: "/claudemd-yaron", icon: FileCode, label: "CLAUDE.md Yaron" },
  { href: "/claudemd-v10", icon: FileCode, label: "CLAUDE.md v10" },
  { href: "/tickets/erez", icon: LetterE, label: "Erez Tickets" },
  { href: "/tickets/yaron", icon: LetterY, label: "Yaron Tickets" },
  { href: "/dashboard/lilah", icon: LetterL, label: "Lilah Dashboard" },
  { href: "/skills", icon: BookOpen, label: "Skills" },
  { href: "/analytics", icon: BarChart3, label: "User Analytics" },
  { href: "/architecture", icon: Box, label: "Architecture" },
  { href: "/product", icon: Package, label: "Product" },
  { href: "/users", icon: Users, label: "Users" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-14 bg-[#1a1a1a] border-r border-[#333] flex flex-col items-center py-4 gap-2">
      {/* Logo */}
      <div className="w-9 h-9 rounded-lg bg-[#58a6ff] flex items-center justify-center text-white font-bold text-sm mb-4">
        J
      </div>

      {/* Nav Items */}
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(item.href));

        // Check if it's a custom component (LetterE, LetterY, LetterL) or lucide icon
        const isCustomIcon = Icon === LetterE || Icon === LetterY || Icon === LetterL;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
              isActive
                ? "bg-[#333] text-white"
                : "text-[#6e7681] hover:bg-[#252525] hover:text-white"
            }`}
            title={item.label}
          >
            {isCustomIcon ? <Icon /> : <Icon className="w-5 h-5" />}
          </Link>
        );
      })}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom icon */}
      <Link
        href="/"
        className="w-10 h-10 rounded-lg flex items-center justify-center text-[#6e7681] hover:bg-[#252525] hover:text-white transition-colors"
        title="Settings"
      >
        <Settings className="w-5 h-5" />
      </Link>
    </div>
  );
}
