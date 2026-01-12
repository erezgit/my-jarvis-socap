"use client";

import { useState } from "react";
import { FileText, ExternalLink, Book, Clock, Tag } from "lucide-react";

// Architecture documents from spaces/my-jarvis/docs/architecture/
// Based on actual files: 01-system-overview.md, 02-frontend-architecture.md,
// 03-backend-architecture.md, 04-ai-agent-architecture.md, 05-vibe-kanban-architecture.md,
// 05-system-flows.html, 07-deployment.html

interface ArchitectureDoc {
  id: string;
  title: string;
  description: string;
  lastUpdated: string;
  status: "Current" | "Draft" | "Review";
  fileType: string;
  tags: string[];
  content: string;
}

const architectureDocs: ArchitectureDoc[] = [
  {
    id: "01-system-overview",
    title: "System Overview",
    description: "High-level architecture of My Jarvis - the mission, components, and design philosophy. Single responsibility architecture with persistent storage as truth.",
    lastUpdated: "Jan 5, 2026",
    status: "Current",
    fileType: "md",
    tags: ["Core", "Overview"],
    content: `# System Overview

## Mission
My Jarvis is a personal AI assistant system designed with a single responsibility architecture where persistent storage serves as the source of truth.

## Core Components
- **Frontend**: Next.js application with React 19 and TailwindCSS
- **Backend**: Next.js API routes with Static Apps proxy layer
- **AI Agent**: Claude Agent SDK integration on Fly.io
- **Orchestration**: Vibe Kanban system for agent task management

## Design Philosophy
1. **Single Responsibility**: Each component has one clear purpose
2. **Persistent Truth**: All state flows from durable storage
3. **Agent-First**: UI designed for AI agent interactions
4. **Observable**: Full visibility into system operations

## Architecture Decisions
- Chose Next.js for unified frontend/backend deployment
- Selected Fly.io for global edge deployment capabilities
- Implemented JWT for secure agent authentication
- Used SQLite for lightweight, embedded database needs`,
  },
  {
    id: "02-frontend-architecture",
    title: "Frontend Architecture",
    description: "Next.js frontend domain design - responsive layouts, component organization, state management with React 19 and TailwindCSS.",
    lastUpdated: "Jan 5, 2026",
    status: "Current",
    fileType: "md",
    tags: ["Frontend", "React"],
    content: `# Frontend Architecture

## Technology Stack
- **Framework**: Next.js 14 with App Router
- **UI Library**: React 19 with Server Components
- **Styling**: TailwindCSS with custom design system
- **State**: React hooks and context for local state

## Component Organization
\`\`\`
components/
├── ui/           # Reusable UI primitives
├── layout/       # Page layouts and navigation
├── features/     # Feature-specific components
└── pages/        # Page-level components
\`\`\`

## Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Fluid typography and spacing

## State Management
- Server state via API routes
- Client state with useState/useReducer
- URL state for navigation and filters`,
  },
  {
    id: "03-backend-architecture",
    title: "Backend Architecture",
    description: "Next.js API routes and infrastructure - Static Apps proxy layer, authentication, streaming proxy, and token tracking.",
    lastUpdated: "Jan 5, 2026",
    status: "Current",
    fileType: "md",
    tags: ["Backend", "API"],
    content: `# Backend Architecture

## API Layer
Next.js API routes provide the backend functionality:
- RESTful endpoints for CRUD operations
- Streaming endpoints for real-time updates
- Proxy routes for external service integration

## Authentication
- JWT-based authentication
- Token refresh mechanism
- Role-based access control

## Static Apps Proxy
Middleware layer that:
- Routes requests to appropriate services
- Handles CORS and security headers
- Manages rate limiting

## Token Tracking
- Usage monitoring per user
- Cost estimation
- Quota management`,
  },
  {
    id: "04-ai-agent-architecture",
    title: "AI Agent Architecture",
    description: "My Jarvis Agent backend on Fly.io - Claude Agent SDK integration, Express/Hono server, JWT auth, and Composio MCP router.",
    lastUpdated: "Jan 5, 2026",
    status: "Current",
    fileType: "md",
    tags: ["AI", "Agent", "Backend"],
    content: `# AI Agent Architecture

## Claude Agent SDK
Integration with Anthropic's Claude for:
- Natural language understanding
- Task decomposition
- Code generation and analysis

## Server Stack
- **Runtime**: Node.js with TypeScript
- **Framework**: Hono for lightweight HTTP handling
- **Hosting**: Fly.io for global edge deployment

## MCP Integration
Composio MCP Router enables:
- Tool discovery and registration
- Secure tool execution
- Result aggregation

## Authentication Flow
1. Client requests JWT from auth endpoint
2. JWT includes user context and permissions
3. Agent validates JWT on each request
4. Token refresh handled automatically`,
  },
  {
    id: "05-vibe-kanban-architecture",
    title: "Vibe Kanban Architecture",
    description: "Agent orchestration system - Rust backend with SQLite, MCP server integration, git worktrees for isolated execution, follow-up API.",
    lastUpdated: "Jan 2026",
    status: "Current",
    fileType: "md",
    tags: ["Orchestration", "Rust"],
    content: `# Vibe Kanban Architecture

## Overview
Vibe Kanban is the agent orchestration system that manages task execution across isolated environments.

## Technology Stack
- **Backend**: Rust for performance and safety
- **Database**: SQLite for embedded persistence
- **Integration**: MCP server protocol

## Git Worktrees
Isolated execution environments:
- Each task gets its own worktree
- Changes are isolated until merged
- Parallel task execution supported

## Follow-up API
Enables continuous agent interaction:
- Task status queries
- Result retrieval
- Iteration requests

## Task Lifecycle
1. Task created in Vibe Kanban
2. Worktree provisioned
3. Agent executes in isolation
4. Results committed to branch
5. Human review and merge`,
  },
  {
    id: "05-system-flows",
    title: "System Flows",
    description: "Visual Mermaid diagrams of key system flows - authentication, chat streaming, file operations, and agent lifecycle.",
    lastUpdated: "Jan 2026",
    status: "Current",
    fileType: "html",
    tags: ["Diagrams", "Flows"],
    content: `# System Flows

## Authentication Flow
\`\`\`mermaid
sequenceDiagram
    User->>Frontend: Login request
    Frontend->>Backend: POST /api/auth
    Backend->>Auth Service: Validate credentials
    Auth Service-->>Backend: JWT token
    Backend-->>Frontend: Set cookie
    Frontend-->>User: Redirect to dashboard
\`\`\`

## Chat Streaming Flow
\`\`\`mermaid
sequenceDiagram
    User->>Frontend: Send message
    Frontend->>Backend: POST /api/chat (stream)
    Backend->>AI Agent: Forward message
    AI Agent-->>Backend: Stream tokens
    Backend-->>Frontend: SSE events
    Frontend-->>User: Render response
\`\`\`

## Agent Task Flow
\`\`\`mermaid
sequenceDiagram
    User->>Vibe Kanban: Create task
    Vibe Kanban->>Git: Create worktree
    Vibe Kanban->>Agent: Dispatch task
    Agent->>Worktree: Execute changes
    Agent-->>Vibe Kanban: Report completion
    Vibe Kanban-->>User: Notify ready
\`\`\``,
  },
  {
    id: "07-deployment",
    title: "Deployment Procedure",
    description: "Fly.io deployment process - single golden image strategy, version management, Admin Panel operations, and troubleshooting.",
    lastUpdated: "Jan 11, 2026",
    status: "Current",
    fileType: "html",
    tags: ["Deployment", "DevOps"],
    content: `# Deployment Procedure

## Golden Image Strategy
Single Docker image deployed across all regions:
- Consistent environment everywhere
- Simplified rollback process
- Version pinning for stability

## Fly.io Deployment
\`\`\`bash
# Build and deploy
fly deploy --image registry.fly.io/my-jarvis:latest

# Check deployment status
fly status

# View logs
fly logs
\`\`\`

## Version Management
- Semantic versioning (MAJOR.MINOR.PATCH)
- Git tags for releases
- Changelog maintained in CHANGELOG.md

## Admin Panel Operations
- Deploy new versions
- Monitor health checks
- View deployment history
- Rollback if needed

## Troubleshooting
1. Check fly logs for errors
2. Verify environment variables
3. Test health endpoints
4. Review recent commits`,
  },
];

export default function ArchitecturePage() {
  const [selectedDoc, setSelectedDoc] = useState<ArchitectureDoc>(architectureDocs[0]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Current":
        return "bg-[#1a3b1a] text-[#3fb950]";
      case "Draft":
        return "bg-[#3b3b00] text-[#d29922]";
      case "Review":
        return "bg-[#3b1a3b] text-[#a371f7]";
      default:
        return "bg-[#333] text-[#8b949e]";
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Fixed Header */}
      <div className="flex-shrink-0 flex justify-between items-center px-5 py-4 border-b border-[#333] bg-[#161616]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Architecture</h1>
        <span className="text-xs text-[#6e7681]">Updated: Jan 12, 2026</span>
      </div>

      {/* Master-Detail Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Document List (1/3 width) */}
        <div className="w-1/3 border-r border-[#333] flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            <div className="p-3 space-y-1">
              {architectureDocs.map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDoc(doc)}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedDoc.id === doc.id
                      ? "bg-[#2a3f5f] border border-[#58a6ff]"
                      : "bg-card hover:bg-[#2a2a2a] border border-transparent"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded flex items-center justify-center flex-shrink-0 ${
                      selectedDoc.id === doc.id ? "bg-[#58a6ff]" : "bg-[#1a3b5c]"
                    }`}>
                      <FileText className={`w-4 h-4 ${
                        selectedDoc.id === doc.id ? "text-white" : "text-[#58a6ff]"
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`text-sm font-medium truncate ${
                        selectedDoc.id === doc.id ? "text-[#58a6ff]" : "text-[#e6edf3]"
                      }`}>
                        {doc.title}
                      </h3>
                      <p className="text-xs text-[#7d8590] mt-0.5 line-clamp-2">
                        {doc.description}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] ${getStatusColor(doc.status)}`}>
                          {doc.status}
                        </span>
                        <span className="text-[10px] text-[#6e7681]">{doc.lastUpdated}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel - Document Content (2/3 width) */}
        <div className="w-2/3 flex flex-col overflow-hidden">
          {/* Document Header */}
          <div className="flex-shrink-0 px-6 py-4 border-b border-[#333] bg-[#1a1a1a]">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold text-[#e6edf3]">{selectedDoc.title}</h2>
                <p className="text-sm text-[#7d8590] mt-1">{selectedDoc.description}</p>
              </div>
              <span className={`px-2 py-1 rounded text-xs ${getStatusColor(selectedDoc.status)}`}>
                {selectedDoc.status}
              </span>
            </div>
            <div className="flex items-center gap-4 mt-3 text-xs text-[#6e7681]">
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>Updated {selectedDoc.lastUpdated}</span>
              </div>
              <div className="flex items-center gap-1">
                <Book className="w-3 h-3" />
                <span>{selectedDoc.id}.{selectedDoc.fileType}</span>
              </div>
              <div className="flex items-center gap-1">
                <Tag className="w-3 h-3" />
                <div className="flex gap-1">
                  {selectedDoc.tags.map((tag) => (
                    <span key={tag} className="px-1.5 py-0.5 bg-[#333] rounded text-[10px]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Document Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6">
              <div className="prose prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-sm text-[#c9d1d9] leading-relaxed font-sans">
                  {selectedDoc.content}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
