"use client";

import { useState, useEffect } from "react";
import { FileText } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface DocInfo {
  id: string;
  title: string;
  order?: number;
  content: string;
}

const markdownComponents = {
  h1: ({ children }: { children?: React.ReactNode }) => (
    <h1 className="text-2xl font-bold text-[#60a5fa] mb-4">{children}</h1>
  ),
  h2: ({ children }: { children?: React.ReactNode }) => (
    <h2 className="text-xl font-semibold text-[#e6edf3] mt-6 mb-3 pb-2 border-b border-[#333]">{children}</h2>
  ),
  h3: ({ children }: { children?: React.ReactNode }) => (
    <h3 className="text-lg font-medium text-[#58a6ff] mt-4 mb-2">{children}</h3>
  ),
  h4: ({ children }: { children?: React.ReactNode }) => (
    <h4 className="text-base font-medium text-[#a78bfa] mt-3 mb-2">{children}</h4>
  ),
  p: ({ children }: { children?: React.ReactNode }) => (
    <p className="text-sm text-[#8b949e] mb-3 leading-relaxed">{children}</p>
  ),
  ul: ({ children }: { children?: React.ReactNode }) => (
    <ul className="text-sm text-[#8b949e] mb-3 ml-4 space-y-1">{children}</ul>
  ),
  ol: ({ children }: { children?: React.ReactNode }) => (
    <ol className="text-sm text-[#8b949e] mb-3 ml-4 space-y-1 list-decimal">{children}</ol>
  ),
  li: ({ children }: { children?: React.ReactNode }) => (
    <li className="text-[#8b949e]">
      <span className="text-[#6e7681] mr-2">•</span>
      {children}
    </li>
  ),
  strong: ({ children }: { children?: React.ReactNode }) => (
    <strong className="text-[#e6edf3] font-medium">{children}</strong>
  ),
  code: ({ children, className }: { children?: React.ReactNode; className?: string }) => {
    const isInline = !className;
    if (isInline) {
      return (
        <code className="bg-[#252525] text-[#f0883e] px-1.5 py-0.5 rounded text-xs font-mono">
          {children}
        </code>
      );
    }
    return (
      <code className="block bg-[#0d1117] text-[#8b949e] p-4 rounded-lg text-xs font-mono overflow-x-auto mb-3 whitespace-pre">
        {children}
      </code>
    );
  },
  pre: ({ children }: { children?: React.ReactNode }) => (
    <pre className="bg-[#0d1117] rounded-lg mb-3 overflow-x-auto">{children}</pre>
  ),
  table: ({ children }: { children?: React.ReactNode }) => (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-sm border-collapse">{children}</table>
    </div>
  ),
  thead: ({ children }: { children?: React.ReactNode }) => (
    <thead className="bg-[#1e1e1e]">{children}</thead>
  ),
  th: ({ children }: { children?: React.ReactNode }) => (
    <th className="text-left py-2 px-3 text-[#e6edf3] font-medium border-b border-[#333]">{children}</th>
  ),
  td: ({ children }: { children?: React.ReactNode }) => (
    <td className="py-2 px-3 text-[#8b949e] border-b border-[#333]/50">{children}</td>
  ),
  blockquote: ({ children }: { children?: React.ReactNode }) => (
    <blockquote className="border-l-4 border-[#58a6ff] pl-4 my-4 italic text-[#8b949e]">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="border-[#333] my-6" />,
};

export default function ClaudeMdPage() {
  const [docs, setDocs] = useState<DocInfo[]>([]);
  const [selectedDoc, setSelectedDoc] = useState<DocInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDocs() {
      try {
        const response = await fetch("/api/docs?folder=claudemd");
        const data = await response.json();
        if (Array.isArray(data)) {
          setDocs(data);
          if (data.length > 0) {
            setSelectedDoc(data[0]);
          }
        }
      } catch (error) {
        console.error("Error fetching docs:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchDocs();
  }, []);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-[#6e7681]">Loading...</div>
      </div>
    );
  }

  return (
    <div className="h-full flex">
      {/* Left Panel - Doc List */}
      <div className="w-80 border-r border-[#333] flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-[#333]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#252525] text-[#58a6ff]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#e6edf3]">CLAUDE.md</h1>
              <p className="text-xs text-[#6e7681]">Definition & Analysis</p>
            </div>
          </div>
        </div>

        {/* Doc List */}
        <div className="flex-1 overflow-y-auto p-2">
          {docs.map((doc) => (
            <button
              key={doc.id}
              onClick={() => setSelectedDoc(doc)}
              className={`w-full text-left p-3 rounded-lg mb-1 transition-colors ${
                selectedDoc?.id === doc.id
                  ? "bg-[#252525] border border-[#58a6ff]"
                  : "hover:bg-[#1e1e1e] border border-transparent"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="text-xs text-[#6e7681] w-6 text-center font-mono">
                  {doc.order || "-"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[#e6edf3] truncate">
                    {doc.title}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Panel - Doc Content */}
      <div className="flex-1 overflow-y-auto">
        {selectedDoc ? (
          <div className="p-8 max-w-4xl">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={markdownComponents}
            >
              {selectedDoc.content}
            </ReactMarkdown>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-[#6e7681]">
            Select a document to view
          </div>
        )}
      </div>
    </div>
  );
}
