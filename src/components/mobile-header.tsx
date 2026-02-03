import { Menu, FileText, Network, Search, Scale } from "lucide-react";
import { useMobileNav } from "../contexts/mobile-nav";
import { MobileDrawer } from "./ui/mobile-drawer";
import { Link, useLocation } from "react-router-dom";
import { Package, Settings } from "lucide-react";

const navItems = [
  { href: "/", icon: Package, label: "Product" },
  { href: "/research", icon: Search, label: "Research" },
  { href: "/legal", icon: Scale, label: "Legal Analysis" },
  { href: "/notes", icon: FileText, label: "Session Notes" },
];

// Pages that have a file list panel
const pagesWithFileList = [
  "/product",
];

export function MobileHeader() {
  const { sidebarOpen, openSidebar, closeSidebar, openFileList } = useMobileNav();
  const location = useLocation();
  const pathname = location.pathname;

  // Check if current page has a file list
  const hasFileList = pagesWithFileList.some(path => pathname.startsWith(path));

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

        {/* SoCap Logo & Title */}
        <div className="flex items-center gap-2">
          <Network className="w-5 h-5 text-[#7c3aed]" />
          <span className="text-sm font-medium text-[#e6edf3]">SoCap</span>
        </div>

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
      <MobileDrawer open={sidebarOpen} onClose={closeSidebar} side="left" title="SoCap">
        <nav className="py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={closeSidebar}
                className={`flex items-center gap-3 px-4 py-3 transition-colors ${
                  isActive
                    ? "bg-[#7c3aed]/20 text-[#7c3aed]"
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
              to="/"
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
