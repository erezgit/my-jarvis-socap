"use client";

import {
  Layout,
  Database,
  Code,
  Layers,
  Settings,
  FileCode,
  CheckCircle2,
  ArrowRight,
  Package,
} from "lucide-react";

// Tech stack items
const techStack = [
  { name: "Vite", description: "Fast build tool and dev server", color: "#646cff" },
  { name: "React", description: "UI component library", color: "#61dafb" },
  { name: "TypeScript", description: "Type-safe JavaScript", color: "#3178c6" },
  { name: "TanStack Query", description: "Data fetching and caching", color: "#ff4154" },
  { name: "TanStack Form", description: "Form state management", color: "#ff4154" },
  { name: "Tailwind CSS", description: "Utility-first styling", color: "#38bdf8" },
];

// Key hooks
const keyHooks = [
  {
    name: "useProjectRepos",
    purpose: "Fetch repositories for a project",
    file: "src/hooks/useProjectRepos.ts",
  },
  {
    name: "useRepoBranchSelection",
    purpose: "Manage branch selection state",
    file: "src/hooks/useRepoBranchSelection.ts",
  },
  {
    name: "useUserSystem",
    purpose: "User authentication and system info",
    file: "src/hooks/useUserSystem.ts",
  },
];

// API layer details
const apiLayer = {
  file: "src/api/api.ts",
  functions: [
    { name: "makeRequest", description: "Generic fetch wrapper with error handling" },
    { name: "buildApiUrl", description: "Constructs full API URL from endpoint" },
  ],
  envVar: "VITE_API_BASE_URL",
  example: "https://my-jarvis-agent-vk.fly.dev",
};

// State management approach
const stateManagement = [
  {
    type: "Server State",
    tool: "TanStack Query",
    description: "All API data fetched via useQuery hooks, automatic caching and refetching",
    color: "#ff4154",
  },
  {
    type: "Form State",
    tool: "TanStack Form",
    description: "Form validation and submission state managed declaratively",
    color: "#ff4154",
  },
  {
    type: "UI State",
    tool: "React useState",
    description: "Local component state for modals, selections, toggles",
    color: "#61dafb",
  },
];

// Project structure
const projectStructure = [
  { path: "src/", description: "Source code root", type: "folder" },
  { path: "src/api/", description: "API layer and request utilities", type: "folder" },
  { path: "src/components/", description: "Reusable UI components", type: "folder" },
  { path: "src/hooks/", description: "Custom React hooks", type: "folder" },
  { path: "src/pages/", description: "Page components", type: "folder" },
  { path: "src/types/", description: "TypeScript type definitions", type: "folder" },
];

export default function WebArchitectureTab() {
  return (
    <div className="space-y-6">
      {/* Tech Stack */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Tech Stack</h2>
        <div className="grid grid-cols-3 gap-4">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="bg-[#252525] rounded-lg p-4 border-t-2"
              style={{ borderColor: tech.color }}
            >
              <h3 className="text-sm font-medium mb-1" style={{ color: tech.color }}>
                {tech.name}
              </h3>
              <p className="text-xs text-[#8b949e]">{tech.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* State Management */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">State Management</h2>
        <div className="space-y-3">
          {stateManagement.map((item) => (
            <div
              key={item.type}
              className="bg-[#252525] rounded-lg p-4 flex items-start gap-4"
            >
              <div
                className="px-3 py-1 rounded-full text-xs font-medium flex-shrink-0"
                style={{ backgroundColor: `${item.color}20`, color: item.color }}
              >
                {item.type}
              </div>
              <div className="flex-1">
                <div className="text-sm text-[#e6edf3] font-medium mb-1">{item.tool}</div>
                <p className="text-xs text-[#8b949e]">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Hooks */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Key Hooks</h2>
        <div className="space-y-3">
          {keyHooks.map((hook) => (
            <div key={hook.name} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <code className="text-sm font-mono text-[#58a6ff]">{hook.name}()</code>
                <code className="text-xs text-[#6e7681]">{hook.file}</code>
              </div>
              <p className="text-xs text-[#8b949e]">{hook.purpose}</p>
            </div>
          ))}
        </div>
      </section>

      {/* API Layer */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">API Layer</h2>
        <div className="bg-[#252525] rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <FileCode className="w-4 h-4 text-[#58a6ff]" />
            <code className="text-sm font-mono text-[#58a6ff]">{apiLayer.file}</code>
          </div>
          <div className="space-y-2">
            {apiLayer.functions.map((fn) => (
              <div key={fn.name} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3fb950] mt-0.5 flex-shrink-0" />
                <div>
                  <code className="text-xs font-mono text-[#e6edf3]">{fn.name}</code>
                  <span className="text-xs text-[#6e7681] ml-2">- {fn.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Environment Configuration */}
        <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Settings className="w-4 h-4 text-[#f59e0b]" />
            <span className="text-sm font-medium text-[#f59e0b]">Environment Variable</span>
          </div>
          <div className="flex items-center gap-3">
            <code className="text-xs font-mono bg-[#252525] px-2 py-1 rounded text-[#e6edf3]">
              {apiLayer.envVar}
            </code>
            <ArrowRight className="w-4 h-4 text-[#6e7681]" />
            <code className="text-xs font-mono text-[#8b949e]">{apiLayer.example}</code>
          </div>
        </div>
      </section>

      {/* Project Structure */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Project Structure</h2>
        <div className="bg-[#252525] rounded-lg overflow-hidden">
          {projectStructure.map((item, index) => (
            <div
              key={item.path}
              className={`flex items-center gap-3 px-4 py-3 ${
                index !== projectStructure.length - 1 ? "border-b border-[#333]" : ""
              }`}
            >
              <Package className="w-4 h-4 text-[#f0883e]" />
              <code className="text-sm font-mono text-[#58a6ff] w-40">{item.path}</code>
              <span className="text-xs text-[#8b949e]">{item.description}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Data Fetching Pattern */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Data Fetching Pattern</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs font-mono text-[#8b949e] overflow-x-auto">
{`// Example: Fetching projects with TanStack Query
import { useQuery } from '@tanstack/react-query';
import { getProjects } from '../api/api';

export function useProjects() {
  return useQuery({
    queryKey: ['projects'],
    queryFn: getProjects,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}`}
          </pre>
        </div>
      </section>
    </div>
  );
}
