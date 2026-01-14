import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

interface DocInfo {
  id: string;
  title: string;
  subtitle?: string;
  icon?: string;
  iconColor?: string;
  order?: number;
  content: string;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const folder = searchParams.get("folder"); // e.g., "roadmap"
  const docId = searchParams.get("id");

  if (!folder) {
    return NextResponse.json({ error: "folder parameter required" }, { status: 400 });
  }

  const docsDir = path.join(process.cwd(), "content", "docs", folder);

  try {
    if (!fs.existsSync(docsDir)) {
      return NextResponse.json([]);
    }

    const files = fs
      .readdirSync(docsDir)
      .filter((file) => file.endsWith(".md"));

    const docs: DocInfo[] = [];

    for (const file of files) {
      const filePath = path.join(docsDir, file);
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(fileContent);

      const doc: DocInfo = {
        id: data.id || file.replace(".md", ""),
        title: data.title || "",
        subtitle: data.subtitle,
        icon: data.icon,
        iconColor: data.iconColor,
        order: data.order,
        content: content,
      };

      // If requesting specific doc, return just that one
      if (docId && doc.id === docId) {
        return NextResponse.json(doc);
      }

      docs.push(doc);
    }

    // If specific doc requested but not found
    if (docId) {
      return NextResponse.json(null);
    }

    // Return all docs sorted by order
    return NextResponse.json(
      docs.sort((a, b) => (a.order || 999) - (b.order || 999))
    );
  } catch (error) {
    console.error("Error reading docs directory:", error);
    return NextResponse.json([]);
  }
}
