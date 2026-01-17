"use client";

import {
  Server,
  Database,
  Code,
  Route,
  Shield,
  HardDrive,
  CheckCircle2,
  FileCode,
  Package,
  Globe,
} from "lucide-react";

// Tech stack
const techStack = [
  { name: "Rust", description: "Systems programming language", color: "#dea584" },
  { name: "Axum", description: "Async web framework", color: "#3fb950" },
  { name: "SQLite", description: "Embedded database", color: "#003b57" },
  { name: "SQLx", description: "Async SQL toolkit", color: "#58a6ff" },
  { name: "Tower", description: "Middleware stack", color: "#a78bfa" },
  { name: "Tokio", description: "Async runtime", color: "#ff6b6b" },
];

// API Routes
const apiRoutes = [
  { method: "GET", path: "/api/projects", description: "List all projects" },
  { method: "POST", path: "/api/projects", description: "Create a new project" },
  { method: "GET", path: "/api/tasks", description: "List tasks for a project" },
  { method: "POST", path: "/api/tasks", description: "Create a new task" },
  { method: "GET", path: "/api/repos", description: "List repositories" },
  { method: "GET", path: "/api/info", description: "Server info and health check" },
];

// Database details
const databaseInfo = {
  path: "/data/agent/db.sqlite",
  tables: [
    { name: "projects", description: "Project definitions", color: "#58a6ff" },
    { name: "tasks", description: "Tasks/tickets per project", color: "#3fb950" },
    { name: "repos", description: "Git repositories", color: "#f0883e" },
    { name: "sessions", description: "Agent conversation sessions", color: "#a78bfa" },
  ],
};

// CORS configuration
const corsConfig = {
  origin: "https://my-jarvis-web-vk.vercel.app",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  headers: ["Content-Type", "Authorization"],
  credentials: true,
};

// Project structure
const projectStructure = [
  { path: "src/", description: "Rust source code", type: "folder" },
  { path: "src/main.rs", description: "Application entry point", type: "file" },
  { path: "src/routes/", description: "API route handlers", type: "folder" },
  { path: "src/db/", description: "Database operations", type: "folder" },
  { path: "src/models/", description: "Data structures", type: "folder" },
  { path: "Cargo.toml", description: "Rust dependencies", type: "file" },
  { path: "fly.toml", description: "Fly.io configuration", type: "file" },
];

// Deployment info
const deploymentInfo = {
  platform: "Fly.io",
  region: "Primary region",
  volume: "/data",
  port: 8080,
};

export default function AgentArchitectureTab() {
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

      {/* API Routes */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">API Routes</h2>
        <div className="bg-[#252525] rounded-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="px-4 py-3 text-left text-xs font-medium text-[#6e7681] uppercase">
                  Method
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#6e7681] uppercase">
                  Endpoint
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#6e7681] uppercase">
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              {apiRoutes.map((route, index) => (
                <tr
                  key={route.path + route.method}
                  className={index !== apiRoutes.length - 1 ? "border-b border-[#333]" : ""}
                >
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs font-mono px-2 py-1 rounded ${
                        route.method === "GET"
                          ? "bg-[#3fb950]/20 text-[#3fb950]"
                          : "bg-[#58a6ff]/20 text-[#58a6ff]"
                      }`}
                    >
                      {route.method}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <code className="text-sm font-mono text-[#e6edf3]">{route.path}</code>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#8b949e]">{route.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Database */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Database</h2>
        <div className="bg-[#252525] rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Database className="w-4 h-4 text-[#a78bfa]" />
            <code className="text-sm font-mono text-[#a78bfa]">{databaseInfo.path}</code>
          </div>
          <p className="text-xs text-[#8b949e]">
            SQLite database stored on Fly.io persistent volume
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {databaseInfo.tables.map((table) => (
            <div
              key={table.name}
              className="bg-[#252525] rounded-lg p-3 border-l-2"
              style={{ borderColor: table.color }}
            >
              <code className="text-sm font-mono" style={{ color: table.color }}>
                {table.name}
              </code>
              <p className="text-xs text-[#6e7681] mt-1">{table.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CORS Configuration */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">CORS Configuration</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs font-mono text-[#8b949e] overflow-x-auto">
{`// Axum CORS layer configuration
CorsLayer::new()
    .allow_origin("${corsConfig.origin}".parse::<HeaderValue>()?)
    .allow_methods([${corsConfig.methods.map(m => `Method::${m}`).join(', ')}])
    .allow_headers([${corsConfig.headers.map(h => `"${h}"`).join(', ')}])
    .allow_credentials(${corsConfig.credentials})`}
          </pre>
        </div>
        <div className="mt-4 bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-3">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#3fb950]" />
            <span className="text-sm text-[#3fb950]">
              Configured for Vercel frontend domain
            </span>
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
              {item.type === "folder" ? (
                <Package className="w-4 h-4 text-[#f0883e]" />
              ) : (
                <FileCode className="w-4 h-4 text-[#58a6ff]" />
              )}
              <code className="text-sm font-mono text-[#58a6ff] w-40">{item.path}</code>
              <span className="text-xs text-[#8b949e]">{item.description}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Deployment */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Fly.io Deployment</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Server className="w-4 h-4 text-[#f0883e]" />
              <span className="text-sm font-medium text-[#f0883e]">Platform</span>
            </div>
            <p className="text-sm text-[#e6edf3]">{deploymentInfo.platform}</p>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <HardDrive className="w-4 h-4 text-[#a78bfa]" />
              <span className="text-sm font-medium text-[#a78bfa]">Volume Mount</span>
            </div>
            <code className="text-sm font-mono text-[#e6edf3]">{deploymentInfo.volume}</code>
          </div>
        </div>
        <div className="mt-4 bg-[#252525] rounded-lg p-4">
          <h3 className="text-sm font-medium text-[#e6edf3] mb-2">fly.toml Example</h3>
          <pre className="text-xs font-mono text-[#8b949e] overflow-x-auto">
{`[http_service]
  internal_port = 8080
  force_https = true

[mounts]
  source = "agent_data"
  destination = "/data"`}
          </pre>
        </div>
      </section>
    </div>
  );
}
