import { Link, useLocation } from "react-router-dom";
import { Package, Settings, Network, Search, Scale, FileText } from "lucide-react";

const navItems = [
  { href: "/", icon: Package, label: "Product" },
  { href: "/research", icon: Search, label: "Research" },
  { href: "/legal", icon: Scale, label: "Legal Analysis" },
  { href: "/notes", icon: FileText, label: "Session Notes" },
];

export function Sidebar() {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <div className="hidden md:flex w-14 bg-[#1a1a1a] flex-col items-center py-4 gap-2">
      {/* SoCap Logo */}
      <div className="w-8 h-8 flex items-center justify-center mt-2 mb-4 rounded-lg bg-[#7c3aed]/20">
        <Network className="w-5 h-5 text-[#7c3aed]" />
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
                ? "bg-[#7c3aed]/20 text-[#7c3aed]"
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
