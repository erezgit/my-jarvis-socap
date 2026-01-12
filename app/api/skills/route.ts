import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

interface SkillInfo {
  slug: string;
  name: string;
  description: string;
  content: string;
}

export async function GET() {
  const skillsDir = path.join(process.cwd(), "..", "..", ".claude", "skills");

  try {
    if (!fs.existsSync(skillsDir)) {
      return NextResponse.json([]);
    }

    const folders = fs
      .readdirSync(skillsDir, { withFileTypes: true })
      .filter((dirent) => dirent.isDirectory())
      .map((dirent) => dirent.name);

    const skills: SkillInfo[] = [];

    for (const folder of folders) {
      const skillFile = path.join(skillsDir, folder, "SKILL.md");

      if (fs.existsSync(skillFile)) {
        const fileContent = fs.readFileSync(skillFile, "utf-8");
        const { data, content: markdown } = matter(fileContent);

        // Extract first paragraph as description if no frontmatter description
        const lines = markdown.trim().split("\n");
        const titleLine = lines.find((l) => l.startsWith("# "));
        const descLine = lines.find((l) => l.trim() && !l.startsWith("#"));

        skills.push({
          slug: folder,
          name:
            data.title ||
            titleLine?.replace("# ", "") ||
            folder.replace(/-/g, " "),
          description: data.description || descLine || "",
          content: markdown,
        });
      }
    }

    return NextResponse.json(skills.sort((a, b) => a.name.localeCompare(b.name)));
  } catch (error) {
    console.error("Error reading skills directory:", error);
    return NextResponse.json([]);
  }
}
