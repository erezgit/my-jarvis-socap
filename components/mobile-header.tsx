"use client";

import { Menu, FileText } from "lucide-react";
import { useMobileNav } from "@/contexts/mobile-nav";
import { MobileDrawer } from "@/components/ui/mobile-drawer";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Box, Package, Users, Settings, BookOpen, Map, FileCode } from "lucide-react";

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
  { href: "/claudemd", icon: FileCode, label: "CLAUDE.md" },
  { href: "/tickets/erez", icon: LetterE, label: "Erez Tickets" },
  { href: "/tickets/yaron", icon: LetterY, label: "Yaron Tickets" },
  { href: "/dashboard/lilah", icon: LetterL, label: "Lilah Dashboard" },
  { href: "/skills", icon: BookOpen, label: "Skills" },
  { href: "/architecture", icon: Box, label: "Architecture" },
  { href: "/product", icon: Package, label: "Product" },
  { href: "/users", icon: Users, label: "Users" },
];

// Pages that have a file list panel
const pagesWithFileList = [
  "/roadmap",
  "/tickets/erez",
  "/tickets/yaron",
  "/skills",
  "/architecture",
  "/claudemd",
  "/product",
  "/users",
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
            const isCustomIcon = Icon === LetterE || Icon === LetterY || Icon === LetterL;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeSidebar}
                className={`flex items-center gap-3 px-4 py-3 transition-colors ${
                  isActive
                    ? "bg-[#252525] text-white"
                    : "text-[#8b949e] hover:bg-[#252525] hover:text-white"
                }`}
              >
                {isCustomIcon ? <Icon /> : <Icon className="w-5 h-5" />}
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}

          {/* Settings at bottom */}
          <div className="border-t border-[#333] mt-4 pt-2">
            <Link
              href="/"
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
