"use client";

import { Heart, FileText, TrendingUp, Lightbulb, Calendar, BookOpen } from "lucide-react";

// Lilah's workspace data
const lilahData = {
  name: "Lilah",
  profession: "Therapist",
  status: "Exploring",
  docs: 8,
  workspaceSize: "145MB",
  lastActivity: "Jan 8",
  recentWork: "מעקב-והתפתחות-מתמשך.md",
};

// Session tracking data based on Hebrew document theme
const sessionProgress = [
  { client: "Client A", sessions: 12, trend: "improving", lastNote: "Jan 8" },
  { client: "Client B", sessions: 8, trend: "stable", lastNote: "Jan 6" },
  { client: "Client C", sessions: 15, trend: "improving", lastNote: "Jan 5" },
];

// Research themes from therapist workflow
const researchTopics = [
  { topic: "Continuous Development Methods", status: "active", docs: 3 },
  { topic: "Progress Tracking Frameworks", status: "active", docs: 2 },
  { topic: "Therapeutic Techniques", status: "planned", docs: 0 },
];

// Upcoming focus areas
const upcomingFocus = [
  { item: "Session notes synthesis", priority: "high" },
  { item: "Progress report preparation", priority: "medium" },
  { item: "New technique research", priority: "low" },
];

export default function LilahDashboard() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#f778ba] flex items-center justify-center text-white text-sm font-medium">
            L
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e0e0e0]">Lilah&apos;s Dashboard</h1>
            <span className="text-xs text-[#6e7681]">Therapist Workspace</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-2 py-1 rounded-full text-xs bg-[#1a3b5c] text-[#58a6ff]">
            {lilahData.status}
          </span>
          <span className="text-xs text-[#6e7681]">Last active: {lilahData.lastActivity}</span>
        </div>
      </div>

      {/* 3x2 Grid */}
      <div className="p-5 h-[calc(100vh-65px)]">
        <div className="grid grid-cols-3 grid-rows-2 gap-[1px] h-full bg-[#333]">

          {/* Block 1: Session Tracking */}
          <div className="bg-background p-4 overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-4 h-4 text-[#f778ba]" />
              <span className="text-xs uppercase tracking-wider text-[#6e7681]">Session Tracking</span>
            </div>
            <div className="space-y-3">
              {sessionProgress.map((session, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-[#e6edf3]">{session.client}</div>
                    <div className="text-xs text-[#6e7681]">{session.sessions} sessions</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      session.trend === "improving"
                        ? "bg-[#1a3b1a] text-[#3fb950]"
                        : "bg-[#333] text-[#8b949e]"
                    }`}>
                      {session.trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Block 2: Recent Documents */}
          <div className="bg-background p-4 overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-[#58a6ff]" />
              <span className="text-xs uppercase tracking-wider text-[#6e7681]">Recent Documents</span>
            </div>
            <div className="space-y-2">
              <div className="p-2 rounded bg-[#252525] border border-[#333]">
                <div className="text-sm text-[#e6edf3] truncate" dir="rtl">
                  {lilahData.recentWork}
                </div>
                <div className="text-xs text-[#6e7681] mt-1">
                  Tracking and Continuous Development
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[#333]">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#6e7681]">Total documents</span>
                  <span className="text-lg font-bold text-[#e6edf3]">{lilahData.docs}</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-[#6e7681]">Workspace size</span>
                  <span className="text-sm text-[#8b949e]">{lilahData.workspaceSize}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Block 3: Development Progress */}
          <div className="bg-background p-4 overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-[#3fb950]" />
              <span className="text-xs uppercase tracking-wider text-[#6e7681]">Development Progress</span>
            </div>
            <div className="flex flex-col items-center justify-center h-[calc(100%-2rem)]">
              <div className="text-4xl font-bold text-[#3fb950]">8</div>
              <div className="text-xs text-[#6e7681] mt-1">Documents Created</div>
              <div className="w-full mt-4 pt-4 border-t border-[#333]">
                <div className="flex justify-between text-xs">
                  <span className="text-[#6e7681]">Journey Stage</span>
                  <span className="text-[#58a6ff]">Exploring</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-[#333]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#58a6ff] to-[#f778ba]"
                    style={{ width: "35%" }}
                  />
                </div>
                <div className="text-xs text-[#6e7681] mt-1 text-right">
                  Ready to create first ticket
                </div>
              </div>
            </div>
          </div>

          {/* Block 4: Research & Learning */}
          <div className="bg-background p-4 overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-4 h-4 text-[#a78bfa]" />
              <span className="text-xs uppercase tracking-wider text-[#6e7681]">Research & Learning</span>
            </div>
            <div className="space-y-2">
              {researchTopics.map((topic, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 rounded bg-[#252525]">
                  <div className="flex-1">
                    <div className="text-sm text-[#e6edf3]">{topic.topic}</div>
                    <div className="text-xs text-[#6e7681]">{topic.docs} docs</div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    topic.status === "active"
                      ? "bg-[#1a3b1a] text-[#3fb950]"
                      : "bg-[#333] text-[#6e7681]"
                  }`}>
                    {topic.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Block 5: Focus Areas */}
          <div className="bg-background p-4 overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-[#d29922]" />
              <span className="text-xs uppercase tracking-wider text-[#6e7681]">Focus Areas</span>
            </div>
            <div className="space-y-2">
              {upcomingFocus.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-2 rounded bg-[#252525]">
                  <div className={`w-2 h-2 rounded-full ${
                    item.priority === "high" ? "bg-[#f85149]" :
                    item.priority === "medium" ? "bg-[#d29922]" : "bg-[#6e7681]"
                  }`} />
                  <span className="text-sm text-[#e6edf3]">{item.item}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-[#333]">
              <div className="text-xs text-[#6e7681]">
                Suggested next step: Create your first ticket to organize a session or research task
              </div>
            </div>
          </div>

          {/* Block 6: Quick Actions */}
          <div className="bg-background p-4 overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-4 h-4 text-[#f778ba]" />
              <span className="text-xs uppercase tracking-wider text-[#6e7681]">Quick Actions</span>
            </div>
            <div className="space-y-2">
              <button className="w-full p-3 rounded-lg bg-gradient-to-r from-[#f778ba]/10 to-[#a78bfa]/10 border border-[#f778ba]/20 text-left hover:border-[#f778ba]/40 transition-colors">
                <div className="text-sm font-medium text-[#f778ba]">New Session Note</div>
                <div className="text-xs text-[#6e7681]">Document a client session</div>
              </button>
              <button className="w-full p-3 rounded-lg bg-gradient-to-r from-[#58a6ff]/10 to-[#3fb950]/10 border border-[#58a6ff]/20 text-left hover:border-[#58a6ff]/40 transition-colors">
                <div className="text-sm font-medium text-[#58a6ff]">Progress Report</div>
                <div className="text-xs text-[#6e7681]">Generate client progress summary</div>
              </button>
              <button className="w-full p-3 rounded-lg bg-[#252525] border border-[#333] text-left hover:border-[#6e7681] transition-colors">
                <div className="text-sm font-medium text-[#e6edf3]">Research Topic</div>
                <div className="text-xs text-[#6e7681]">Explore new therapeutic methods</div>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
