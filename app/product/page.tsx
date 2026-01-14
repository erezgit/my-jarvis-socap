"use client";

import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Package, BookOpen, Map, Brain, FileText, Lightbulb, Atom } from "lucide-react";
import type { Components } from "react-markdown";

interface DocInfo {
  id: string;
  title: string;
  subtitle?: string;
  order?: number;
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
    <h3 className="text-lg font-medium text-[#a78bfa] mb-2 mt-4">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-base font-medium text-white mb-2 mt-3">
      {children}
    </h4>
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

const iconMap: Record<string, React.ReactNode> = {
  methodology: <BookOpen className="w-4 h-4" />,
  roadmap: <Map className="w-4 h-4" />,
  "co-intelligence": <Brain className="w-4 h-4" />,
  "project-overview": <FileText className="w-4 h-4" />,
  "use-cases": <Lightbulb className="w-4 h-4" />,
  "quantum-machine": <Atom className="w-4 h-4" />,
};

export default function ProductPage() {
  const [docs, setDocs] = useState<DocInfo[]>([]);
  const [selectedDoc, setSelectedDoc] = useState<DocInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDocs() {
      try {
        const response = await fetch("/api/docs?folder=product");
        const data = await response.json();
        setDocs(data);
        if (data.length > 0) {
          setSelectedDoc(data[0]);
        }
      } catch (error) {
        console.error("Error fetching docs:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchDocs();
  }, []);

  return (
    <div className="flex h-full">
      {/* Left Panel - Doc List */}
      <div className="w-80 border-r border-[#333] flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-[#333]">
          <h1 className="text-xl font-semibold text-[#e0e0e0]">Product</h1>
          <p className="text-sm text-[#6e7681] mt-1">Vision, Strategy & Documentation</p>
        </div>

        {/* Doc List */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-[#8b949e]">Loading...</div>
          ) : docs.length === 0 ? (
            <div className="p-4 text-center">
              <Package className="w-8 h-8 text-[#6e7681] mx-auto mb-2" />
              <p className="text-[#8b949e] text-sm">No documents found</p>
            </div>
          ) : (
            <div>
              {docs.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => setSelectedDoc(doc)}
                  className={`w-full text-left p-4 border-b border-[#333] transition-colors ${
                    selectedDoc?.id === doc.id
                      ? "bg-[#252525]"
                      : "hover:bg-[#1e1e1e]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`flex items-center justify-center mt-1 ${
                      selectedDoc?.id === doc.id
                        ? "text-[#58a6ff]"
                        : "text-[#6e7681]"
                    }`}>
                      {iconMap[doc.id] || <Package className="w-4 h-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-[#e6edf3] truncate">
                        {doc.title}
                      </div>
                      {doc.subtitle && (
                        <div className="text-xs text-[#6e7681] mt-0.5 truncate">
                          {doc.subtitle}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Panel - Doc Content */}
      <div className="flex-1 overflow-hidden">
        {selectedDoc ? (
          <div className="h-full overflow-y-auto p-8">
            <div className="max-w-4xl mx-auto">
              {/* Markdown Content */}
              <div className="bg-[#252525] border border-[#333] rounded-lg p-6">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={markdownComponents}
                >
                  {selectedDoc.content}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <p className="text-[#8b949e]">
              {loading ? "Loading..." : "Select a document to view"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
