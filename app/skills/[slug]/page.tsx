import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import matter from 'gray-matter';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, BookOpen } from 'lucide-react';
import type { Components } from 'react-markdown';

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getSkill(slug: string) {
  const skillsDir = path.join(process.cwd(), '..', '..', '.claude', 'skills');
  const skillFile = path.join(skillsDir, slug, 'SKILL.md');

  if (!fs.existsSync(skillFile)) {
    return null;
  }

  const content = fs.readFileSync(skillFile, 'utf-8');
  const { data, content: markdown } = matter(content);

  return {
    slug,
    frontmatter: data,
    content: markdown
  };
}

export async function generateStaticParams() {
  const skillsDir = path.join(process.cwd(), '..', '..', '.claude', 'skills');

  try {
    const folders = fs.readdirSync(skillsDir, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => ({ slug: dirent.name }));
    return folders;
  } catch {
    return [];
  }
}

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1 className="text-2xl font-bold text-[#60a5fa] mb-4 mt-6 first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-xl font-semibold text-[#60a5fa] mb-3 mt-6">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-lg font-medium text-[#60a5fa] mb-2 mt-4">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-[#e0e0e0] mb-4 leading-relaxed">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc list-inside mb-4 space-y-1 text-[#e0e0e0]">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside mb-4 space-y-1 text-[#e0e0e0]">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="text-[#e0e0e0]">
      {children}
    </li>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-[#58a6ff] hover:underline"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ),
  code: ({ className, children }) => {
    const isInline = !className;
    if (isInline) {
      return (
        <code className="bg-[#1e1e1e] text-[#e0e0e0] px-1.5 py-0.5 rounded text-sm font-mono">
          {children}
        </code>
      );
    }
    return (
      <code className="text-[#c9d1d9]">
        {children}
      </code>
    );
  },
  pre: ({ children }) => (
    <pre className="bg-[#0d1117] border border-[#333] rounded-lg p-4 mb-4 overflow-x-auto text-sm font-mono">
      {children}
    </pre>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-[#58a6ff] pl-4 my-4 text-[#8b949e] italic">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto mb-4">
      <table className="w-full border-collapse">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-[#252525]">
      {children}
    </thead>
  ),
  tbody: ({ children }) => (
    <tbody className="divide-y divide-[#333]">
      {children}
    </tbody>
  ),
  tr: ({ children }) => (
    <tr className="border-b border-[#333]">
      {children}
    </tr>
  ),
  th: ({ children }) => (
    <th className="px-4 py-2 text-left text-[#e0e0e0] font-medium border border-[#333]">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-2 text-[#8b949e] border border-[#333]">
      {children}
    </td>
  ),
  hr: () => (
    <hr className="border-[#333] my-6" />
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-white">
      {children}
    </strong>
  ),
  em: ({ children }) => (
    <em className="italic text-[#8b949e]">
      {children}
    </em>
  ),
};

export default async function SkillPage({ params }: PageProps) {
  const { slug } = await params;
  const skill = await getSkill(slug);

  if (!skill) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#1a1a1a] p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <Link
          href="/skills"
          className="inline-flex items-center gap-2 text-[#8b949e] hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Skills</span>
        </Link>

        {/* Skill Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-lg bg-[#1a3b5c] flex items-center justify-center text-[#58a6ff]">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white capitalize">
              {skill.frontmatter.title || slug.replace(/-/g, ' ')}
            </h1>
            {skill.frontmatter.description && (
              <p className="text-[#8b949e] text-sm mt-1">
                {skill.frontmatter.description}
              </p>
            )}
          </div>
        </div>

        {/* Markdown Content */}
        <div className="bg-[#252525] border border-[#333] rounded-lg p-6">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={markdownComponents}
          >
            {skill.content}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
