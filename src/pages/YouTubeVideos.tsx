"use client";

import { Link } from "react-router-dom";
import { Youtube, ExternalLink, Clock, User } from "lucide-react";

interface YouTubeVideo {
  href: string;
  externalUrl: string;
  title: string;
  description: string;
  guest?: string;
  host?: string;
  date: string;
  duration?: string;
  topics: string[];
}

const videos: YouTubeVideo[] = [
  {
    href: "/knowledge-base/youtube/open-code",
    externalUrl: "https://www.youtube.com/watch?v=kKGeOE641b0",
    title: "Open Code: Interview with Dax",
    description: "Deep dive into Open Code - the open source AI coding agent that works with any model. Covers terminal UI architecture, business model, Anthropic block incident, and advice for developers.",
    guest: "Dax Red (Anomaly / Open Code)",
    host: "Nuno (Laravel)",
    date: "January 2026",
    duration: "~45 min",
    topics: ["Open Code", "Claude Code", "Terminal UI", "Open Source", "AI Coding Agents"]
  },
];

export default function YouTubeVideos() {
  return (
    <div className="h-full overflow-y-auto bg-[#121212]">
      {/* Header */}
      <div className="p-6 border-b border-[#252525]">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[#ff0000]/20">
            <Youtube className="w-5 h-5 text-[#ff0000]" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#e6edf3]">YouTube Videos</h1>
            <p className="text-xs text-[#6e7681]">Transcripts and summaries from relevant videos</p>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-4xl">
        <div className="space-y-4">
          {videos.map((video) => (
            <div
              key={video.href}
              className="bg-[#1e1e1e] rounded-xl border border-[#333] overflow-hidden hover:border-[#444] transition-colors"
            >
              <div className="p-5">
                {/* Title row */}
                <div className="flex items-start justify-between gap-4 mb-3">
                  <Link
                    to={video.href}
                    className="text-lg font-semibold text-[#e6edf3] hover:text-[#58a6ff] transition-colors"
                  >
                    {video.title}
                  </Link>
                  <a
                    href={video.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-[#6e7681] hover:text-[#ff0000] transition-colors flex-shrink-0"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Watch
                  </a>
                </div>

                {/* Description */}
                <p className="text-sm text-[#8b949e] mb-4">{video.description}</p>

                {/* Meta info */}
                <div className="flex flex-wrap gap-4 text-xs text-[#6e7681] mb-4">
                  {video.guest && (
                    <span className="flex items-center gap-1.5">
                      <User className="w-3 h-3" />
                      Guest: <span className="text-[#e6edf3]">{video.guest}</span>
                    </span>
                  )}
                  {video.host && (
                    <span className="flex items-center gap-1.5">
                      Host: <span className="text-[#e6edf3]">{video.host}</span>
                    </span>
                  )}
                  {video.duration && (
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      {video.duration}
                    </span>
                  )}
                  <span>{video.date}</span>
                </div>

                {/* Topics */}
                <div className="flex flex-wrap gap-2">
                  {video.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-0.5 text-xs rounded-full bg-[#252525] text-[#8b949e]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action footer */}
              <Link
                to={video.href}
                className="block px-5 py-3 bg-[#252525] text-sm text-[#58a6ff] hover:bg-[#2d2d2d] transition-colors"
              >
                View transcript & summary →
              </Link>
            </div>
          ))}
        </div>

        {/* Empty state hint */}
        {videos.length === 1 && (
          <p className="text-center text-xs text-[#6e7681] mt-8">
            More videos will be added as we discover relevant content.
          </p>
        )}
      </div>
    </div>
  );
}
