import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

interface TicketInfo {
  id: string;
  title: string;
  status: string;
  content: string;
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
        status: data.status || "todo",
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
