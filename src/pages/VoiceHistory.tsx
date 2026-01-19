import { useEffect, useState, useCallback } from "react";
import { Download, RefreshCw, Volume2 } from "lucide-react";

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
  const match = filename.match(/^jarvis_\d{8}_\d{6}_(.+)\.mp3$/);
  if (match) {
    return match[1].replace(/_/g, " ").slice(0, 60) + (match[1].length > 60 ? "..." : "");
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
  }, [fetchFiles]);

  return (
    <div className="min-h-screen bg-[#121212] p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-lg font-semibold text-[#e6edf3]">Voice History</h1>
          <p className="text-xs text-[#6e7681] mt-1">Last 10 voice messages</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={fetchFiles}
            className="flex items-center gap-2 px-3 py-1.5 text-xs bg-[#252525] hover:bg-[#333] text-[#8b949e] hover:text-[#e6edf3] rounded-lg transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            Refresh
          </button>
          <span className="text-xs text-[#6e7681]">
            {lastRefresh.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })}
          </span>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-[#6e7681]">Loading voice files...</div>
        </div>
      ) : files.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="w-16 h-16 rounded-full bg-[#252525] flex items-center justify-center mb-4">
            <Volume2 className="w-8 h-8 text-[#6e7681] opacity-40" />
          </div>
          <p className="text-[#6e7681]">No voice files found</p>
          <p className="text-xs text-[#6e7681] mt-1">Voice files will appear here after being generated</p>
        </div>
      ) : (
        <div className="space-y-2">
          {files.map((file, index) => (
            <div
              key={file.filename}
              className={`bg-[#1e1e1e] rounded-lg p-4 hover:bg-[#252525] transition-colors ${
                index === 0 ? "ring-1 ring-[#3fb950]/30" : ""
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Message Preview */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {index === 0 && (
                      <span className="px-1.5 py-0.5 text-[10px] uppercase tracking-wider bg-[#3fb950] text-[#0d1117] rounded font-medium">
                        Latest
                      </span>
                    )}
                    <span className="text-sm text-[#e6edf3] truncate">
                      {extractPreviewFromFilename(file.filename)}
                    </span>
                  </div>
                  <div className="text-[10px] text-[#6e7681] font-mono">
                    {formatTimestamp(file.timestamp)}
                  </div>
                </div>

                {/* Audio Player */}
                <div className="w-64 flex-shrink-0">
                  <audio
                    controls
                    preload="none"
                    className="w-full h-8 rounded"
                    style={{
                      colorScheme: "dark",
                    }}
                  >
                    <source src={file.path} type="audio/mpeg" />
                  </audio>
                </div>

                {/* Download */}
                <a
                  href={`/api/voice-files/download?file=${encodeURIComponent(file.filename)}`}
                  download={file.filename}
                  className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-[#333] transition-colors text-[#6e7681] hover:text-[#e6edf3]"
                  title="Download"
                >
                  <Download className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      {files.length > 0 && (
        <div className="mt-4 flex items-center justify-between text-xs text-[#6e7681]">
          <span>Showing {files.length} most recent</span>
          <span className="font-mono">.claude/skills/voice/output/</span>
        </div>
      )}
    </div>
  );
}
