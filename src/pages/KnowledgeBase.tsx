import { Link } from "react-router-dom";
import { BookOpen, Package, Megaphone, Sparkles, Search, Rocket, Volume2, FolderArchive, Grid3X3, Zap, Server, Youtube } from "lucide-react";

interface KBItem {
  href: string;
  icon: React.ElementType;
  label: string;
  description: string;
  status: "active" | "archived";
  color: string;
}

const kbItems: KBItem[] = [
  // Active knowledge
  { href: "/skills", icon: BookOpen, label: "Skills", description: "Claude Code skills and capabilities", status: "active", color: "#58a6ff" },
  { href: "/product", icon: Package, label: "Product", description: "Product vision and strategy", status: "active", color: "#3fb950" },
  { href: "/marketing", icon: Megaphone, label: "Marketing", description: "Marketing plans and positioning", status: "active", color: "#f0883e" },
  { href: "/expression", icon: Sparkles, label: "Expression", description: "Brand voice and expression", status: "active", color: "#a78bfa" },
  { href: "/research", icon: Search, label: "Research", description: "Research findings and discoveries", status: "active", color: "#f59e0b" },
  { href: "/process-evolution", icon: Rocket, label: "Process Evolution", description: "How we work and improve", status: "active", color: "#ec4899" },
  { href: "/voice-history", icon: Volume2, label: "Voice History", description: "Voice interaction history (needs work)", status: "active", color: "#6e7681" },
  // Archived
  { href: "/mission-control", icon: Grid3X3, label: "Mission Control", description: "Agent orchestration experiments", status: "archived", color: "#6e7681" },
  { href: "/jarvis-on-vk", icon: Zap, label: "Jarvis on VK", description: "VK implementation notes (archived)", status: "archived", color: "#6e7681" },
  { href: "/jarvis-vk", icon: Server, label: "Jarvis VK Architecture", description: "VK architecture docs (archived)", status: "archived", color: "#6e7681" },
];

interface YouTubeVideo {
  href: string;
  title: string;
  description: string;
  guest?: string;
  date: string;
}

const youtubeVideos: YouTubeVideo[] = [
  {
    href: "/knowledge-base/youtube/open-code",
    title: "Open Code: Interview with Dax",
    description: "Open source AI coding agent - the Claude Code alternative that works with any model",
    guest: "Dax Red (Anomaly)",
    date: "January 2026"
  },
];

export default function KnowledgeBase() {
  const activeItems = kbItems.filter(item => item.status === "active");
  const archivedItems = kbItems.filter(item => item.status === "archived");

  return (
    <div className="h-full bg-[#121212]">
      {/* Header */}
      <div className="p-6 border-b border-[#252525]">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[#58a6ff]/20">
            <BookOpen className="w-5 h-5 text-[#58a6ff]" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e6edf3]">Knowledge Base</h1>
            <p className="text-xs text-[#6e7681]">Documentation & reference</p>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-4xl">
        {/* Active Knowledge */}
        <section className="mb-8">
          <div className="mb-4">
            <span className="text-xs font-semibold text-[#6e7681] uppercase tracking-wider">
              Active
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {activeItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className="flex items-center gap-4 px-4 py-4 rounded-lg transition-all hover:bg-[#1e1e1e] group"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors flex-shrink-0"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: item.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-sm text-[#e6edf3] group-hover:text-white font-medium">
                      {item.label}
                    </span>
                    <p className="text-xs text-[#6e7681] truncate">{item.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* YouTube Videos */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Youtube className="w-4 h-4 text-[#ff0000]" />
            <span className="text-xs font-semibold text-[#6e7681] uppercase tracking-wider">
              YouTube Videos
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {youtubeVideos.map((video) => (
              <Link
                key={video.href}
                to={video.href}
                className="flex items-center gap-4 px-4 py-4 rounded-lg transition-all hover:bg-[#1e1e1e] group"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#ff0000]/20 flex-shrink-0">
                  <Youtube className="w-5 h-5 text-[#ff0000]" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-sm text-[#e6edf3] group-hover:text-white font-medium">
                    {video.title}
                  </span>
                  <p className="text-xs text-[#6e7681] truncate">{video.description}</p>
                  {video.guest && (
                    <p className="text-xs text-[#8b949e] mt-0.5">{video.guest} | {video.date}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Archived */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <FolderArchive className="w-4 h-4 text-[#6e7681]" />
            <span className="text-xs font-semibold text-[#6e7681] uppercase tracking-wider">
              Archived
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 opacity-60">
            {archivedItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className="flex items-center gap-4 px-4 py-4 rounded-lg transition-all hover:bg-[#1e1e1e]/50 hover:opacity-100"
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#252525] flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#6e7681]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-sm text-[#8b949e]">{item.label}</span>
                    <p className="text-xs text-[#6e7681] truncate">{item.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
