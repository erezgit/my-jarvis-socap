import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface TicketInfo {
  id: string;
  title: string;
  status: string;
  statusColor: string;
  summary: string;
  decisions?: { label: string; value: string }[];
  implementationSteps?: { text: string; done: boolean }[];
  technicalNotes?: string[];
  architectureFlow?: { from: string; action: string; to: string }[];
  codeSnippets?: { title: string; language: string; code: string }[];
  rootCause?: { title: string; description: string };
  solution?: { title: string; description: string; steps?: string[] };
  prompts?: { title: string; userPrompt: string; why: string; code?: string }[];
  testingPlan?: { prompt: string; expected: string; result: string }[];
  streamingFix?: { current: string; fix: string }[];
  files: string[];
  nextSteps: string[];
  content: string; // Raw markdown content
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ticketId = searchParams.get("id");

  const ticketsDir = path.join(process.cwd(), "content", "tickets");

  try {
    if (!fs.existsSync(ticketsDir)) {
      return NextResponse.json([]);
    }

    const files = fs
      .readdirSync(ticketsDir)
      .filter((file) => file.endsWith(".md"));

    const tickets: TicketInfo[] = [];

    for (const file of files) {
      const filePath = path.join(ticketsDir, file);
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(fileContent);

      const ticket: TicketInfo = {
        id: data.id || file.replace(".md", ""),
        title: data.title || "",
        status: data.status || "Todo",
        statusColor: data.statusColor || "bg-[#6e7681] text-white",
        summary: data.summary || "",
        decisions: data.decisions,
        implementationSteps: data.implementationSteps,
        technicalNotes: data.technicalNotes,
        architectureFlow: data.architectureFlow,
        codeSnippets: data.codeSnippets,
        rootCause: data.rootCause,
        solution: data.solution,
        prompts: data.prompts,
        testingPlan: data.testingPlan,
        streamingFix: data.streamingFix,
        files: data.files || [],
        nextSteps: data.nextSteps || [],
        content: content,
      };

      // If requesting specific ticket, return just that one
      if (ticketId && ticket.id === ticketId) {
        return NextResponse.json(ticket);
      }

      tickets.push(ticket);
    }

    // If specific ticket requested but not found
    if (ticketId) {
      return NextResponse.json(null);
    }

    // Return all tickets sorted by ID (descending - newest first)
    return NextResponse.json(
      tickets.sort((a, b) => parseInt(b.id) - parseInt(a.id))
    );
  } catch (error) {
    console.error("Error reading tickets directory:", error);
    return NextResponse.json([]);
  }
}
