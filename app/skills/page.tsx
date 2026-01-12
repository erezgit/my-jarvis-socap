"use client";

import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { BookOpen } from "lucide-react";
import type { Components } from "react-markdown";

interface SkillInfo {
  slug: string;
  name: string;
  description: string;
  content: string;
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

export default function SkillsPage() {
  const [skills, setSkills] = useState<SkillInfo[]>([]);
  const [selectedSkill, setSelectedSkill] = useState<SkillInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSkills() {
      try {
        const response = await fetch("/api/skills");
        const data = await response.json();
        setSkills(data);
        if (data.length > 0) {
          setSelectedSkill(data[0]);
        }
      } catch (error) {
        console.error("Error fetching skills:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchSkills();
  }, []);

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-[#1a1a1a]">
      {/* Fixed Header */}
      <div className="flex-shrink-0 px-5 py-4 border-b border-[#333]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Skills</h1>
      </div>

      {/* Main Content - Master Detail Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Skills List (1/3) */}
        <div className="w-1/3 border-r border-[#333] overflow-y-auto">
          {loading ? (
            <div className="p-4 text-[#8b949e]">Loading skills...</div>
          ) : skills.length === 0 ? (
            <div className="p-4 text-center">
              <BookOpen className="w-8 h-8 text-[#6e7681] mx-auto mb-2" />
              <p className="text-[#8b949e] text-sm">No skills found</p>
            </div>
          ) : (
            <div>
              {skills.map((skill) => (
                <button
                  key={skill.slug}
                  onClick={() => setSelectedSkill(skill)}
                  className={`w-full text-left p-4 border-b border-[#333] transition-colors ${
                    selectedSkill?.slug === skill.slug
                      ? "bg-[#252525]"
                      : "hover:bg-[#1e1e1e]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center">
                      <BookOpen className={`w-5 h-5 ${
                        selectedSkill?.slug === skill.slug
                          ? "text-[#58a6ff]"
                          : "text-[#6e7681]"
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className={`text-sm font-medium capitalize ${
                        selectedSkill?.slug === skill.slug
                          ? "text-[#e6edf3]"
                          : "text-[#e6edf3]"
                      }`}>
                        {skill.name}
                      </div>
                      <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded bg-[#1a3b5c] text-[#58a6ff]">
                        Skill
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Panel - Skill Content (2/3) */}
        <div className="flex-1 overflow-y-auto">
          {selectedSkill ? (
            <div className="p-6">
              {/* Skill Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-[#1a3b5c] flex items-center justify-center text-[#58a6ff]">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white capitalize">
                    {selectedSkill.name}
                  </h2>
                  {selectedSkill.description && (
                    <p className="text-[#8b949e] text-sm mt-1">
                      {selectedSkill.description}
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
                  {selectedSkill.content}
                </ReactMarkdown>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-[#8b949e]">
              {loading ? "Loading..." : "Select a skill to view its content"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
