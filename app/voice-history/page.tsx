"use client";

import { useEffect, useState, useCallback } from "react";

interface VoiceFile {
  filename: string;
  path: string;
  timestamp: string;
  createdAt: number;
}

function formatTimestamp(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

function extractPreviewFromFilename(filename: string): string {
  // Format: jarvis_20260112_133055_Push_blocked_Theres_a_creden.mp3
  const match = filename.match(/^jarvis_\d{8}_\d{6}_(.+)\.mp3$/);
  if (match) {
    return match[1].replace(/_/g, " ").slice(0, 50) + (match[1].length > 50 ? "..." : "");
  }
  return filename;
}

export default function VoiceHistoryPage() {
  const [files, setFiles] = useState<VoiceFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());

  const fetchFiles = useCallback(async () => {
    try {
      const res = await fetch("/api/voice-files");
      if (res.ok) {
        const data = await res.json();
        setFiles(data.files || []);
      }
    } catch (error) {
      console.error("Error fetching voice files:", error);
    } finally {
      setLoading(false);
      setLastRefresh(new Date());
    }
  }, []);

  useEffect(() => {
    fetchFiles();
    // Removed 5-second polling - use manual refresh instead
  }, [fetchFiles]);

  return (
    <div className="min-h-screen bg-[#121212]">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <div>
          <h1 className="text-lg font-bold text-[#e0e0e0]">Voice History</h1>
          <p className="text-xs text-[#6e7681] mt-1">Last 10 voice messages</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={fetchFiles}
            className="px-3 py-1.5 text-xs bg-[#1a1a1a] hover:bg-[#252525] text-[#8b949e] hover:text-[#e6edf3] rounded-md border border-[#333] transition-colors"
          >
            Refresh
          </button>
          <span className="text-xs text-[#8b949e]">
            Updated: {lastRefresh.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-[#6e7681]">Loading voice files...</div>
          </div>
        ) : files.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-4">
              <span className="text-2xl opacity-40">🔇</span>
            </div>
            <p className="text-[#6e7681]">No voice files found</p>
            <p className="text-xs text-[#6e7681] mt-1">Voice files will appear here after being generated</p>
          </div>
        ) : (
          <div className="bg-[#1a1a1a] rounded-lg overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#333]">
                  <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-[#6e7681] font-medium">
                    Message Preview
                  </th>
                  <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-[#6e7681] font-medium w-40">
                    Created
                  </th>
                  <th className="text-left px-4 py-3 text-xs uppercase tracking-wider text-[#6e7681] font-medium w-80">
                    Player
                  </th>
                  <th className="text-center px-4 py-3 text-xs uppercase tracking-wider text-[#6e7681] font-medium w-16">
                    Save
                  </th>
                </tr>
              </thead>
              <tbody>
                {files.map((file, index) => (
                  <tr
                    key={file.filename}
                    className={`border-b border-[#252525] hover:bg-[#252525] transition-colors ${
                      index === 0 ? "bg-[#1f2937]" : ""
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {index === 0 && (
                          <span className="px-1.5 py-0.5 text-[10px] uppercase tracking-wider bg-[#3fb950] text-[#0d1117] rounded font-medium">
                            Latest
                          </span>
                        )}
                        <span className="text-sm text-[#e6edf3]">
                          {extractPreviewFromFilename(file.filename)}
                        </span>
                      </div>
                      <div className="text-[10px] text-[#6e7681] font-mono mt-1">
                        {file.filename}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-[#8b949e]">
                      {formatTimestamp(file.timestamp)}
                    </td>
                    <td className="px-4 py-3">
                      <audio
                        controls
                        preload="none"
                        className="w-full h-8"
                        style={{
                          filter: "invert(1) hue-rotate(180deg)",
                        }}
                      >
                        <source src={file.path} type="audio/mpeg" />
                        Your browser does not support audio playback.
                      </audio>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <a
                        href={`/api/voice-files/download?file=${encodeURIComponent(file.filename)}`}
                        download={file.filename}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-md hover:bg-[#333] transition-colors text-[#8b949e] hover:text-[#e6edf3]"
                        title="Download voice file"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7 10 12 15 17 10" />
                          <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Stats */}
        {files.length > 0 && (
          <div className="mt-4 flex items-center justify-between text-xs text-[#6e7681]">
            <span>Showing {files.length} most recent voice files</span>
            <span className="font-mono">
              Source: .claude/skills/voice/output/
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
