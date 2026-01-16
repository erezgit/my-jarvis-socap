import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const filename = searchParams.get("file");

  if (!filename) {
    return new NextResponse("Missing file parameter", { status: 400 });
  }

  // Sanitize filename to prevent directory traversal
  const sanitizedFilename = path.basename(filename);

  if (!sanitizedFilename.endsWith(".mp3")) {
    return new NextResponse("Invalid file type", { status: 400 });
  }

  const voiceDir = path.join(
    process.cwd(),
    "..",
    "..",
    ".claude",
    "skills",
    "voice",
    "output"
  );
  const filePath = path.join(voiceDir, sanitizedFilename);

  try {
    if (!fs.existsSync(filePath)) {
      return new NextResponse("File not found", { status: 404 });
    }

    const fileBuffer = fs.readFileSync(filePath);
    const stats = fs.statSync(filePath);

    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": stats.size.toString(),
        "Content-Disposition": `attachment; filename="${sanitizedFilename}"`,
      },
    });
  } catch (error) {
    console.error("Error downloading voice file:", error);
    return new NextResponse("Error reading file", { status: 500 });
  }
}
