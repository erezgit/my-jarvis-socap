import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

interface VoiceFile {
  filename: string;
  path: string;
  timestamp: string;
  createdAt: number;
}

export async function GET() {
  const voiceDir = path.join(
    process.cwd(),
    "..",
    "..",
    ".claude",
    "skills",
    "voice",
    "output"
  );

  try {
    if (!fs.existsSync(voiceDir)) {
      return NextResponse.json({ files: [] });
    }

    const files = fs
      .readdirSync(voiceDir)
      .filter((file) => file.endsWith(".mp3"))
      .map((filename) => {
        const filePath = path.join(voiceDir, filename);
        const stats = fs.statSync(filePath);
        return {
          filename,
          path: `/api/voice-files/stream?file=${encodeURIComponent(filename)}`,
          timestamp: stats.mtime.toISOString(),
          createdAt: stats.mtime.getTime(),
        };
      })
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 10);

    return NextResponse.json({ files });
  } catch (error) {
    console.error("Error reading voice directory:", error);
    return NextResponse.json({ files: [], error: "Failed to read voice files" });
  }
}
