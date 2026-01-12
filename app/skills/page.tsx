import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import matter from 'gray-matter';
import { BookOpen } from 'lucide-react';

interface SkillInfo {
  slug: string;
  name: string;
  description: string;
}

async function getSkills(): Promise<SkillInfo[]> {
  const skillsDir = path.join(process.cwd(), '..', '..', '.claude', 'skills');

  try {
    const folders = fs.readdirSync(skillsDir, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);

    const skills: SkillInfo[] = [];

    for (const folder of folders) {
      const skillFile = path.join(skillsDir, folder, 'SKILL.md');

      if (fs.existsSync(skillFile)) {
        const content = fs.readFileSync(skillFile, 'utf-8');
        const { data, content: markdown } = matter(content);

        // Extract first paragraph as description if no frontmatter description
        const lines = markdown.trim().split('\n');
        const titleLine = lines.find(l => l.startsWith('# '));
        const descLine = lines.find(l => l.trim() && !l.startsWith('#'));

        skills.push({
          slug: folder,
          name: data.title || titleLine?.replace('# ', '') || folder.replace(/-/g, ' '),
          description: data.description || descLine || ''
        });
      }
    }

    return skills.sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    console.error('Error reading skills directory:', error);
    return [];
  }
}

export default async function SkillsPage() {
  const skills = await getSkills();

  return (
    <div className="min-h-screen bg-[#1a1a1a] p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Skills</h1>
          <p className="text-[#8b949e]">
            Available Claude Code skills in this workspace
          </p>
        </div>

        {/* Skills Grid */}
        {skills.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen className="w-12 h-12 text-[#6e7681] mx-auto mb-4" />
            <p className="text-[#8b949e]">No skills found</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {skills.map((skill) => (
              <Link
                key={skill.slug}
                href={`/skills/${skill.slug}`}
                className="block bg-[#252525] border border-[#333] rounded-lg p-5 hover:border-[#58a6ff] transition-colors group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1a3b5c] flex items-center justify-center text-[#58a6ff] group-hover:bg-[#58a6ff] group-hover:text-white transition-colors">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-white font-medium capitalize mb-1">
                      {skill.name}
                    </h2>
                    <p className="text-[#8b949e] text-sm line-clamp-2">
                      {skill.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
