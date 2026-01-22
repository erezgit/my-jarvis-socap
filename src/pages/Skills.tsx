import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  BookOpen,
  Bot,
  Volume2,
  Brain,
  LayoutDashboard,
  Rocket,
  Server,
  TestTube,
  Plug,
  Code2,
  Palette,
  Terminal,
  Video
} from "lucide-react";
import type { Components } from "react-markdown";
import { useMobileNav } from "../contexts/mobile-nav";
import { MobileSheet } from "../components/ui/mobile-sheet";

// Map skill slugs to appropriate icons
const skillIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'jarvis': Bot,
  'voice': Volume2,
  'memory': Brain,
  'my-jarvis-app': LayoutDashboard,
  'my-jarvis-deployment': Rocket,
  'fly-io-operations': Server,
  'testing-strategies': TestTube,
  'composio-integrations': Plug,
  'hook-development': Code2,
  'algorithmic-art': Palette,
  'local-vibe-kanban': Terminal,
  'skill-development': BookOpen,
  'remotion-best-practices': Video,
};

function getSkillIcon(slug: string) {
  return skillIcons[slug] || BookOpen;
}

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
    <pre className="bg-[#1a1a1a] border border-[#333] rounded-lg p-4 mb-4 overflow-x-auto text-sm font-mono">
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
// Skills list component - reused in sidebar and sheet
function SkillsList({
  skills,
  selectedSkill,
  onSelect,
  loading
}: {
  skills: SkillInfo[];
  selectedSkill: SkillInfo | null;
  onSelect: (skill: SkillInfo) => void;
  loading: boolean;
}) {
  if (loading) {
    return <div className="p-4 text-[#8b949e]">Loading skills...</div>;
  }
  if (skills.length === 0) {
    return (
      <div className="p-4 text-center">
        <BookOpen className="w-8 h-8 text-[#6e7681] mx-auto mb-2" />
        <p className="text-[#8b949e] text-sm">No skills found</p>
      </div>
    );
  }
  return (
    <div className="space-y-1 p-2">
      {skills.map((skill) => (
        <button
          key={skill.slug}
          onClick={() => onSelect(skill)}
          className={`w-full text-left p-3 rounded-lg mb-1 transition-all ${
            selectedSkill?.slug === skill.slug
              ? "bg-[#1e1e1e] border border-[#333]"
              : "hover:bg-[#1e1e1e]/50"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center">
              {(() => {
                const Icon = getSkillIcon(skill.slug);
                return (
                  <Icon className={`w-5 h-5 ${
                    selectedSkill?.slug === skill.slug
                      ? "text-[#58a6ff]"
                      : "text-[#6e7681]"
                  }`} />
                );
              })()}
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium capitalize text-[#e6edf3]">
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
  );
}
export default function SkillsPage() {
  const [skills, setSkills] = useState<SkillInfo[]>([]);
  const [selectedSkill, setSelectedSkill] = useState<SkillInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const { fileListOpen, closeFileList } = useMobileNav();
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
  const handleSelectSkill = (skill: SkillInfo) => {
    setSelectedSkill(skill);
    closeFileList();
  };
  return (
    <div className="flex h-full">
      {/* Left Panel - Skills List - hidden on mobile */}
      <div className="hidden md:flex w-80 bg-[#161616] flex-col">
        {/* Sidebar Header */}
        <div className="p-4">
          <h1 className="text-xl font-semibold text-[#e0e0e0]">Skills</h1>
          <p className="text-sm text-[#6e7681] mt-1">Claude Code skill definitions</p>
        </div>
        {/* Skills List */}
        <div className="flex-1 overflow-y-auto">
          <SkillsList
            skills={skills}
            selectedSkill={selectedSkill}
            onSelect={setSelectedSkill}
            loading={loading}
          />
        </div>
      </div>
      {/* Right Panel - Skill Content */}
      <div className="flex-1 overflow-hidden bg-[#121212]">
        {selectedSkill ? (
          <div className="h-full overflow-y-auto p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
              {/* Skill Header */}
              <h1 className="text-2xl font-bold text-[#60a5fa] capitalize mb-2">
                {selectedSkill.name}
              </h1>
              {selectedSkill.description && (
                <p className="text-[#8b949e] mb-6">
                  {selectedSkill.description}
                </p>
              )}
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
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <p className="text-[#8b949e]">
              {loading ? "Loading..." : "Select a skill to view its content"}
            </p>
          </div>
        )}
      </div>
      {/* Mobile Sheet for Skill Selection */}
      <MobileSheet open={fileListOpen} onClose={closeFileList} title="Select Skill">
        <SkillsList
          skills={skills}
          selectedSkill={selectedSkill}
          onSelect={handleSelectSkill}
          loading={loading}
        />
      </MobileSheet>
    </div>
  );
}
