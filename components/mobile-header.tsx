"use client";

import { Menu, FileText } from "lucide-react";
import { useMobileNav } from "@/contexts/mobile-nav";
import { MobileDrawer } from "@/components/ui/mobile-drawer";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Box, Package, Users, Settings, BookOpen, Map, FileCode, Network, Volume2, Zap, Server } from "lucide-react";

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

// Pages that have a file list panel
const pagesWithFileList = [
  "/roadmap",
  "/skills",
  "/architecture",
  "/claudemd",
  "/product",
  "/users",
  "/jarvis-on-vk",
  "/jarvis-vk",
];

export function MobileHeader() {
  const { sidebarOpen, openSidebar, closeSidebar, openFileList } = useMobileNav();
  const pathname = usePathname();

  // Check if current page has a file list
  const hasFileList = pagesWithFileList.some(path => pathname.startsWith(path));

  // Get current page title
  const currentPage = navItems.find(item =>
    pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
  );
  const pageTitle = currentPage?.label || "Jarvis";

  return (
    <>
      {/* Mobile Header Bar */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-[#1a1a1a] border-b border-[#333]">
        {/* Hamburger menu */}
        <button
          onClick={openSidebar}
          className="p-2 rounded-lg text-[#6e7681] hover:bg-[#252525] hover:text-white transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Page Title */}
        <span className="text-sm font-medium text-[#e6edf3]">{pageTitle}</span>

        {/* File list button (only on pages with file lists) */}
        {hasFileList ? (
          <button
            onClick={openFileList}
            className="p-2 rounded-lg text-[#6e7681] hover:bg-[#252525] hover:text-white transition-colors"
            aria-label="Open file list"
          >
            <FileText className="w-6 h-6" />
          </button>
        ) : (
          <div className="w-10" />
        )}
      </header>

      {/* Sidebar Drawer for Mobile */}
      <MobileDrawer open={sidebarOpen} onClose={closeSidebar} side="left" title="Navigation">
        <nav className="py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                onClick={closeSidebar}
                className={`flex items-center gap-3 px-4 py-3 transition-colors ${
                  isActive
                    ? "bg-[#252525] text-white"
                    : "text-[#8b949e] hover:bg-[#252525] hover:text-white"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}

          {/* Settings at bottom */}
          <div className="border-t border-[#333] mt-4 pt-2">
            <Link
              href="/"
              prefetch={false}
              onClick={closeSidebar}
              className="flex items-center gap-3 px-4 py-3 text-[#8b949e] hover:bg-[#252525] hover:text-white transition-colors"
            >
              <Settings className="w-5 h-5" />
              <span className="text-sm">Settings</span>
            </Link>
          </div>
        </nav>
      </MobileDrawer>
    </>
  );
}
