"use client";

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Youtube,
  Sparkles,
  Play,
  Clock,
  User,
  ChevronRight,
  BookOpen,
  Target,
  Lightbulb,
} from "lucide-react";

interface LearningPath {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  progress: number;
  totalItems: number;
  items: LearningItem[];
}

interface LearningItem {
  id: string;
  title: string;
  type: "youtube" | "jarvis-lesson" | "article";
  duration?: string;
  creator?: string;
  completed: boolean;
  href?: string;
}

const learningPaths: LearningPath[] = [
  {
    id: "ai-coding-agents",
    title: "AI Coding Agents",
    description: "Understanding the landscape of AI-powered coding tools",
    icon: Sparkles,
    color: "#a78bfa",
    progress: 1,
    totalItems: 3,
    items: [
      {
        id: "open-code-interview",
        title: "Open Code: Interview with Dax",
        type: "youtube",
        duration: "45 min",
        creator: "Nuno (Laravel)",
        completed: true,
        href: "/knowledge-base/youtube/open-code",
      },
      {
        id: "claude-code-deep-dive",
        title: "Claude Code Deep Dive",
        type: "jarvis-lesson",
        duration: "10 min",
        completed: false,
      },
      {
        id: "cursor-vs-claude",
        title: "Cursor vs Claude Code vs Open Code",
        type: "jarvis-lesson",
        duration: "15 min",
        completed: false,
      },
    ],
  },
  {
    id: "building-ai-products",
    title: "Building AI Products",
    description: "From idea to paying users - the AI product journey",
    icon: Target,
    color: "#3fb950",
    progress: 0,
    totalItems: 4,
    items: [
      {
        id: "ai-pricing-models",
        title: "AI Product Pricing Models",
        type: "jarvis-lesson",
        duration: "12 min",
        completed: false,
      },
      {
        id: "token-economics",
        title: "Token Economics for AI Apps",
        type: "jarvis-lesson",
        duration: "8 min",
        completed: false,
      },
      {
        id: "user-onboarding",
        title: "Onboarding Users to AI Products",
        type: "jarvis-lesson",
        duration: "10 min",
        completed: false,
      },
      {
        id: "mvp-to-launch",
        title: "From MVP to Launch",
        type: "jarvis-lesson",
        duration: "15 min",
        completed: false,
      },
    ],
  },
  {
    id: "voice-interfaces",
    title: "Voice Interfaces",
    description: "Building natural voice-first experiences",
    icon: Lightbulb,
    color: "#f59e0b",
    progress: 0,
    totalItems: 3,
    items: [
      {
        id: "voice-ux-principles",
        title: "Voice UX Principles",
        type: "jarvis-lesson",
        duration: "10 min",
        completed: false,
      },
      {
        id: "tts-technologies",
        title: "Text-to-Speech Technologies",
        type: "jarvis-lesson",
        duration: "8 min",
        completed: false,
      },
      {
        id: "conversational-design",
        title: "Conversational Design Patterns",
        type: "jarvis-lesson",
        duration: "12 min",
        completed: false,
      },
    ],
  },
];

// Placeholder for creators you follow
const followedCreators = [
  { name: "Nuno (Laravel)", channel: "YouTube", topics: ["PHP", "Laravel", "AI Tools"] },
  { name: "Theo", channel: "YouTube", topics: ["TypeScript", "React", "Startups"] },
  { name: "Fireship", channel: "YouTube", topics: ["Web Dev", "AI", "Quick Tutorials"] },
];

export default function Learning() {
  const [selectedPath, setSelectedPath] = useState<string | null>(null);

  const totalProgress = learningPaths.reduce((acc, path) => acc + path.progress, 0);
  const totalItems = learningPaths.reduce((acc, path) => acc + path.totalItems, 0);

  return (
    <div className="h-full overflow-y-auto bg-[#121212]">
      {/* Header */}
      <div className="p-6 border-b border-[#252525]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#a78bfa]/20">
              <GraduationCap className="w-5 h-5 text-[#a78bfa]" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#e6edf3]">Learning</h1>
              <p className="text-xs text-[#6e7681]">Personalized learning paths curated by Jarvis</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-[#e6edf3]">{totalProgress}/{totalItems}</div>
            <div className="text-xs text-[#6e7681]">completed</div>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-5xl space-y-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#1e1e1e] rounded-xl p-4 border border-[#333]">
            <div className="flex items-center gap-2 text-[#ff0000] mb-2">
              <Youtube className="w-4 h-4" />
              <span className="text-xs font-medium">YouTube</span>
            </div>
            <div className="text-2xl font-bold text-[#e6edf3]">1</div>
            <div className="text-xs text-[#6e7681]">video analyzed</div>
          </div>
          <div className="bg-[#1e1e1e] rounded-xl p-4 border border-[#333]">
            <div className="flex items-center gap-2 text-[#58a6ff] mb-2">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-medium">Jarvis Lessons</span>
            </div>
            <div className="text-2xl font-bold text-[#e6edf3]">0</div>
            <div className="text-xs text-[#6e7681]">created for you</div>
          </div>
          <div className="bg-[#1e1e1e] rounded-xl p-4 border border-[#333]">
            <div className="flex items-center gap-2 text-[#3fb950] mb-2">
              <BookOpen className="w-4 h-4" />
              <span className="text-xs font-medium">Learning Paths</span>
            </div>
            <div className="text-2xl font-bold text-[#e6edf3]">{learningPaths.length}</div>
            <div className="text-xs text-[#6e7681]">active paths</div>
          </div>
        </div>

        {/* Learning Paths */}
        <section>
          <h2 className="text-sm font-semibold text-[#6e7681] uppercase tracking-wider mb-4">
            Learning Paths
          </h2>
          <div className="space-y-3">
            {learningPaths.map((path) => {
              const Icon = path.icon;
              const isExpanded = selectedPath === path.id;
              const progressPercent = Math.round((path.progress / path.totalItems) * 100);

              return (
                <div
                  key={path.id}
                  className="bg-[#1e1e1e] rounded-xl border border-[#333] overflow-hidden"
                >
                  {/* Path Header */}
                  <button
                    onClick={() => setSelectedPath(isExpanded ? null : path.id)}
                    className="w-full p-4 flex items-center gap-4 hover:bg-[#252525] transition-colors"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${path.color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: path.color }} />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-[#e6edf3]">{path.title}</span>
                        <span className="text-xs text-[#6e7681]">
                          {path.progress}/{path.totalItems}
                        </span>
                      </div>
                      <p className="text-xs text-[#6e7681]">{path.description}</p>
                    </div>
                    {/* Progress bar */}
                    <div className="w-24 h-2 bg-[#333] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${progressPercent}%`,
                          backgroundColor: path.color,
                        }}
                      />
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 text-[#6e7681] transition-transform ${
                        isExpanded ? "rotate-90" : ""
                      }`}
                    />
                  </button>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="border-t border-[#333] p-4 space-y-2">
                      {path.items.map((item) => (
                        <div
                          key={item.id}
                          className={`flex items-center gap-3 p-3 rounded-lg ${
                            item.completed
                              ? "bg-[#3fb950]/10"
                              : "bg-[#252525] hover:bg-[#2d2d2d]"
                          } transition-colors`}
                        >
                          {/* Type icon */}
                          <div className="flex-shrink-0">
                            {item.type === "youtube" ? (
                              <Youtube className="w-4 h-4 text-[#ff0000]" />
                            ) : item.type === "jarvis-lesson" ? (
                              <Sparkles className="w-4 h-4 text-[#58a6ff]" />
                            ) : (
                              <BookOpen className="w-4 h-4 text-[#6e7681]" />
                            )}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            {item.href ? (
                              <Link
                                to={item.href}
                                className="text-sm text-[#e6edf3] hover:text-[#58a6ff]"
                              >
                                {item.title}
                              </Link>
                            ) : (
                              <span className="text-sm text-[#e6edf3]">{item.title}</span>
                            )}
                            <div className="flex items-center gap-3 text-xs text-[#6e7681] mt-0.5">
                              {item.duration && (
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {item.duration}
                                </span>
                              )}
                              {item.creator && (
                                <span className="flex items-center gap-1">
                                  <User className="w-3 h-3" />
                                  {item.creator}
                                </span>
                              )}
                              {item.type === "jarvis-lesson" && !item.completed && (
                                <span className="text-[#f59e0b]">Coming soon</span>
                              )}
                            </div>
                          </div>

                          {/* Status */}
                          {item.completed ? (
                            <span className="text-xs text-[#3fb950] font-medium">Done</span>
                          ) : item.href ? (
                            <Play className="w-4 h-4 text-[#58a6ff]" />
                          ) : null}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Followed Creators */}
        <section>
          <h2 className="text-sm font-semibold text-[#6e7681] uppercase tracking-wider mb-4">
            Your Creators
          </h2>
          <div className="bg-[#1e1e1e] rounded-xl border border-[#333] p-4">
            <p className="text-xs text-[#6e7681] mb-4">
              Share your followed YouTube creators and I'll analyze their content for your learning paths.
            </p>
            <div className="flex flex-wrap gap-2">
              {followedCreators.map((creator) => (
                <div
                  key={creator.name}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#252525] text-sm"
                >
                  <User className="w-3 h-3 text-[#6e7681]" />
                  <span className="text-[#e6edf3]">{creator.name}</span>
                </div>
              ))}
              <button className="px-3 py-1.5 rounded-full border border-dashed border-[#333] text-sm text-[#6e7681] hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors">
                + Add creator
              </button>
            </div>
          </div>
        </section>

        {/* What Jarvis Can Create */}
        <section>
          <h2 className="text-sm font-semibold text-[#6e7681] uppercase tracking-wider mb-4">
            Ask Jarvis to Create
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-[#252525] rounded-xl p-4 border border-[#333] hover:border-[#58a6ff] transition-colors cursor-pointer">
              <div className="flex items-center gap-2 text-[#58a6ff] mb-2">
                <Play className="w-4 h-4" />
                <span className="font-medium">Video Lesson</span>
              </div>
              <p className="text-xs text-[#6e7681]">
                Remotion-generated video with voice narration explaining a topic
              </p>
            </div>
            <div className="bg-[#252525] rounded-xl p-4 border border-[#333] hover:border-[#a78bfa] transition-colors cursor-pointer">
              <div className="flex items-center gap-2 text-[#a78bfa] mb-2">
                <BookOpen className="w-4 h-4" />
                <span className="font-medium">Deep Dive Summary</span>
              </div>
              <p className="text-xs text-[#6e7681]">
                Comprehensive summary of a YouTube video or topic with key insights
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
