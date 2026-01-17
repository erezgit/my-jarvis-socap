"use client";

import {
  Globe,
  Server,
  Database,
  ArrowRight,
  CheckCircle2,
  Cloud,
  Layout,
  Shield,
  ExternalLink,
} from "lucide-react";

// Deployment topology data
const deploymentTopology = {
  frontend: {
    name: "My Jarvis Web VK",
    platform: "Vercel",
    url: "https://my-jarvis-web-vk.vercel.app",
    color: "#3fb950",
    description: "React frontend deployed on Vercel's edge network",
  },
  backend: {
    name: "My Jarvis Agent VK",
    platform: "Fly.io",
    url: "https://my-jarvis-agent-vk.fly.dev",
    color: "#f0883e",
    description: "Rust/Axum backend deployed on Fly.io with persistent volume",
  },
};

// Data flow steps
const dataFlowSteps = [
  { step: "React Frontend", description: "User interacts with UI", color: "#3fb950" },
  { step: "REST API", description: "HTTP requests to backend", color: "#58a6ff" },
  { step: "Rust Backend", description: "Axum handles routing & logic", color: "#f0883e" },
  { step: "SQLite", description: "Persistent data storage", color: "#a78bfa" },
];

// CORS configuration details
const corsConfig = [
  { key: "Allowed Origin", value: "https://my-jarvis-web-vk.vercel.app" },
  { key: "Allowed Methods", value: "GET, POST, PUT, DELETE, OPTIONS" },
  { key: "Allowed Headers", value: "Content-Type, Authorization" },
  { key: "Credentials", value: "true" },
];

// Key architecture points
const architecturePoints = [
  {
    title: "Separation of Concerns",
    description: "Frontend handles UI/UX, backend handles data and business logic",
    icon: Layout,
    color: "#3fb950",
  },
  {
    title: "Cross-Origin Communication",
    description: "Vercel frontend communicates with Fly.io backend via CORS-enabled REST API",
    icon: Globe,
    color: "#58a6ff",
  },
  {
    title: "Persistent Storage",
    description: "SQLite database on Fly.io persistent volume at /data/agent/db.sqlite",
    icon: Database,
    color: "#a78bfa",
  },
  {
    title: "Environment Configuration",
    description: "Frontend uses VITE_API_BASE_URL to point to Fly.io backend",
    icon: Shield,
    color: "#f0883e",
  },
];

export default function SystemOverviewTab() {
  return (
    <div className="space-y-6">
      {/* Deployment Topology */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Deployment Topology</h2>
        <div className="flex items-center justify-center gap-8">
          {/* Frontend */}
          <div
            className="bg-[#252525] rounded-lg p-6 text-center w-64 border-t-2"
            style={{ borderColor: deploymentTopology.frontend.color }}
          >
            <Layout
              className="w-8 h-8 mx-auto mb-3"
              style={{ color: deploymentTopology.frontend.color }}
            />
            <h3
              className="text-md font-semibold mb-1"
              style={{ color: deploymentTopology.frontend.color }}
            >
              {deploymentTopology.frontend.name}
            </h3>
            <div className="text-xs text-[#6e7681] mb-3">
              {deploymentTopology.frontend.platform}
            </div>
            <p className="text-xs text-[#8b949e] mb-3">
              {deploymentTopology.frontend.description}
            </p>
            <a
              href={deploymentTopology.frontend.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[#58a6ff] hover:underline"
            >
              <ExternalLink className="w-3 h-3" />
              View Site
            </a>
          </div>

          {/* Arrow */}
          <div className="flex flex-col items-center gap-2">
            <ArrowRight className="w-6 h-6 text-[#6e7681]" />
            <span className="text-xs text-[#6e7681]">REST API</span>
          </div>

          {/* Backend */}
          <div
            className="bg-[#252525] rounded-lg p-6 text-center w-64 border-t-2"
            style={{ borderColor: deploymentTopology.backend.color }}
          >
            <Server
              className="w-8 h-8 mx-auto mb-3"
              style={{ color: deploymentTopology.backend.color }}
            />
            <h3
              className="text-md font-semibold mb-1"
              style={{ color: deploymentTopology.backend.color }}
            >
              {deploymentTopology.backend.name}
            </h3>
            <div className="text-xs text-[#6e7681] mb-3">
              {deploymentTopology.backend.platform}
            </div>
            <p className="text-xs text-[#8b949e] mb-3">
              {deploymentTopology.backend.description}
            </p>
            <a
              href={deploymentTopology.backend.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[#58a6ff] hover:underline"
            >
              <ExternalLink className="w-3 h-3" />
              View API
            </a>
          </div>
        </div>
      </section>

      {/* Key Architecture Points */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Architecture Principles</h2>
        <div className="grid grid-cols-2 gap-4">
          {architecturePoints.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="bg-[#252525] rounded-lg p-4 border-l-2"
                style={{ borderColor: point.color }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="p-2 rounded-lg flex-shrink-0"
                    style={{ backgroundColor: `${point.color}20` }}
                  >
                    <Icon className="w-4 h-4" style={{ color: point.color }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-[#e6edf3] mb-1">{point.title}</h3>
                    <p className="text-xs text-[#8b949e]">{point.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Data Flow */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Data Flow</h2>
        <div className="flex items-center justify-center gap-4">
          {dataFlowSteps.map((item, index) => (
            <div key={item.step} className="flex items-center gap-4">
              <div
                className="rounded-lg p-4 text-center w-36"
                style={{ backgroundColor: `${item.color}10` }}
              >
                <div className="text-sm font-medium mb-1" style={{ color: item.color }}>
                  {item.step}
                </div>
                <div className="text-xs text-[#6e7681]">{item.description}</div>
              </div>
              {index < dataFlowSteps.length - 1 && (
                <ArrowRight className="w-5 h-5 text-[#6e7681]" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CORS Configuration */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">CORS Configuration</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          The backend is configured to accept requests from the Vercel-hosted frontend.
        </p>
        <div className="bg-[#252525] rounded-lg overflow-hidden">
          <table className="w-full">
            <tbody>
              {corsConfig.map((item, index) => (
                <tr
                  key={item.key}
                  className={index !== corsConfig.length - 1 ? "border-b border-[#333]" : ""}
                >
                  <td className="px-4 py-3 text-sm text-[#6e7681] w-40">{item.key}</td>
                  <td className="px-4 py-3 text-sm font-mono text-[#e6edf3]">{item.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* URLs Quick Reference */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Quick Reference URLs</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Cloud className="w-4 h-4 text-[#3fb950]" />
              <span className="text-sm font-medium text-[#3fb950]">Frontend (Vercel)</span>
            </div>
            <code className="text-xs text-[#8b949e] break-all">
              https://my-jarvis-web-vk.vercel.app
            </code>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Server className="w-4 h-4 text-[#f0883e]" />
              <span className="text-sm font-medium text-[#f0883e]">Backend (Fly.io)</span>
            </div>
            <code className="text-xs text-[#8b949e] break-all">
              https://my-jarvis-agent-vk.fly.dev
            </code>
          </div>
        </div>
      </section>
    </div>
  );
}
