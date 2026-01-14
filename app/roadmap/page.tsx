"use client";

import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Map, CheckCircle2, Rocket, Sparkles } from "lucide-react";
import type { Components } from "react-markdown";

interface DocInfo {
  id: string;
  title: string;
  subtitle?: string;
  icon?: string;
  iconColor?: string;
  order?: number;
  content: string;
}

const iconMap: Record<string, typeof CheckCircle2> = {
  CheckCircle2,
  Rocket,
  Sparkles,
  Map,
};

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
  strong: ({ children }) => (
    <strong className="font-semibold text-white">
      {children}
    </strong>
  ),
};

export default function RoadmapPage() {
  const [docs, setDocs] = useState<DocInfo[]>([]);
  const [selectedDoc, setSelectedDoc] = useState<DocInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDocs() {
      try {
        const response = await fetch("/api/docs?folder=roadmap");
        const data = await response.json();
        setDocs(data);
        if (data.length > 0) {
          setSelectedDoc(data[0]);
        }
      } catch (error) {
        console.error("Error fetching roadmap docs:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchDocs();
  }, []);

  // Count features from markdown content
  const countFeatures = (content: string) => {
    const checkboxes = content.match(/- \[[ x]\]/g) || [];
    const done = content.match(/- \[x\]/g) || [];
    return { total: checkboxes.length, done: done.length };
  };

  return (
    <div className="flex h-full">
      {/* Left Panel - Phase List */}
      <div className="w-80 border-r border-[#333] flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-[#333]">
          <h1 className="text-xl font-semibold text-[#e0e0e0]">Roadmap</h1>
          <p className="text-sm text-[#6e7681] mt-1">Product development phases</p>
        </div>

        {/* Phase List */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-[#8b949e]">Loading...</div>
          ) : docs.length === 0 ? (
            <div className="p-4 text-center">
              <Map className="w-8 h-8 text-[#6e7681] mx-auto mb-2" />
              <p className="text-[#8b949e] text-sm">No roadmap phases found</p>
            </div>
          ) : (
            <div>
              {docs.map((doc) => {
                const Icon = iconMap[doc.icon || "Map"] || Map;
                const { total, done } = countFeatures(doc.content);

                return (
                  <button
                    key={doc.id}
                    onClick={() => setSelectedDoc(doc)}
                    className={`w-full text-left p-4 border-b border-[#333] transition-colors ${
                      selectedDoc?.id === doc.id
                        ? "bg-[#252525]"
                        : "hover:bg-[#1e1e1e]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex items-center justify-center ${doc.iconColor || "text-[#6e7681]"}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-[#e6edf3]">
                          {doc.title}
                        </div>
                        {doc.subtitle && (
                          <div className="text-xs text-[#6e7681] mt-0.5">
                            {doc.subtitle}
                          </div>
                        )}
                        {total > 0 && (
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex-1 h-1.5 bg-[#333] rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${doc.iconColor?.replace("text-", "bg-") || "bg-[#6e7681]"}`}
                                style={{ width: `${(done / total) * 100}%` }}
                              />
                            </div>
                            <span className="text-xs text-[#6e7681]">
                              {done}/{total}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Right Panel - Phase Details */}
      <div className="flex-1 overflow-hidden">
        {selectedDoc ? (
          <div className="h-full overflow-y-auto p-8">
            <div className="max-w-4xl mx-auto">
              {/* Phase Header */}
              <div className="flex items-center gap-4 mb-6">
                {(() => {
                  const Icon = iconMap[selectedDoc.icon || "Map"] || Map;
                  return (
                    <div className={`p-3 rounded-lg bg-[#252525] ${selectedDoc.iconColor || "text-[#6e7681]"}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  );
                })()}
                <div>
                  <h1 className="text-2xl font-bold text-[#60a5fa]">
                    {selectedDoc.title}
                  </h1>
                  {selectedDoc.subtitle && (
                    <span className="text-sm text-[#6e7681]">{selectedDoc.subtitle}</span>
                  )}
                </div>
              </div>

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
              {loading ? "Loading..." : "Select a phase to view details"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
