import { NextResponse } from "next/server";

// NOTE: VK is an MCP server, not directly callable from Next.js
// This endpoint returns mock data matching VK structure
// TODO: Connect to VK database or create a proxy service for real data

interface VKTask {
  id: string;
  title: string;
  status: "todo" | "inprogress" | "inreview" | "done" | "cancelled";
  created_at: string;
  updated_at: string;
}

// Mock data reflecting current VK state
const mockTasks: VKTask[] = [
  {
    id: "196",
    title: "Session Memory Auto-Save with Hooks",
    status: "todo",
    created_at: "2026-01-12T22:15:00.000Z",
    updated_at: "2026-01-12T22:15:00.000Z",
  },
  {
    id: "195",
    title: "Memory System Architecture",
    status: "todo",
    created_at: "2026-01-12T15:22:00.000Z",
    updated_at: "2026-01-12T15:22:00.000Z",
  },
  {
    id: "e22eb14b",
    title: "Research Claude Code Hooks",
    status: "inreview",
    created_at: "2026-01-12T18:33:00.000Z",
    updated_at: "2026-01-12T18:44:00.000Z",
  },
  {
    id: "7b781e68",
    title: "Skills Page - Master-Detail Layout",
    status: "inreview",
    created_at: "2026-01-12T13:44:00.000Z",
    updated_at: "2026-01-12T13:52:00.000Z",
  },
  {
    id: "042cc50d",
    title: "Skills Page - Render Markdown",
    status: "done",
    created_at: "2026-01-12T12:39:00.000Z",
    updated_at: "2026-01-12T12:42:00.000Z",
  },
  {
    id: "9bd28da4",
    title: "Claude Code Skills Research",
    status: "done",
    created_at: "2026-01-12T09:02:00.000Z",
    updated_at: "2026-01-12T09:07:00.000Z",
  },
];

export async function GET() {
  return NextResponse.json({
    tasks: mockTasks,
    count: mockTasks.length,
    source: "mock", // Indicates this is mock data
  });
}
