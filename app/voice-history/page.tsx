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
    const interval = setInterval(fetchFiles, 5000);
    return () => clearInterval(interval);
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
          <span className="text-xs text-[#6e7681]">
            Auto-refresh: 5s
          </span>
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
