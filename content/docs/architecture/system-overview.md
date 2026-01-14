---
id: "system-overview"
title: "System Overview"
subtitle: "Architecture mental model and design philosophy"
order: 1
---

# System Overview

**Purpose:** Architectural mental model and system design philosophy
**Audience:** AI agents, architects, and technical stakeholders
**Last Updated:** January 5, 2026

---

## System Philosophy

My Jarvis is designed as a **distributed AI-powered development environment** with a core architectural principle: **simplicity through separation of concerns**. The system eliminates unnecessary complexity by maintaining clear boundaries between presentation, processing, and persistence layers.

### Design Principles

1. **Single Responsibility Architecture:** Each component has one clear purpose
2. **Persistent Storage as Truth:** Volumes are the single source of data integrity
3. **Cost-Conscious Design:** Architecture optimized for economic sustainability
4. **User Isolation:** Each user operates in a completely isolated environment
5. **Stateless Services:** Components can be destroyed and recreated without data loss

---

## System Architecture

My Jarvis operates as a **Static Apps per-user architecture** with pre-deployed agent instances:

```
┌─────────────────────────────────────────────────────────────────┐
│                  MY JARVIS STATIC APPS ARCHITECTURE             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │   NEXT.JS       │  │   NEXT.JS       │  │   MY JARVIS     │ │
│  │   FRONTEND      │  │   BACKEND       │  │   AGENT         │ │
│  │                 │  │                 │  │                 │ │
│  │ • React UI      │◄─┤ • API Routes    │◄─┤ • Claude Agent  │ │
│  │ • TanStack      │  │ • Supabase DB   │  │   SDK           │ │
│  │ • Responsive    │  │ • JWT Auth      │  │ • Express/Hono  │ │
│  │ • State Mgmt    │  │ • Static Proxy  │  │ • Pre-deployed  │ │
│  │                 │  │                 │  │ • User-specific │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
│         │                       │                       │      │
│    localhost:3000         API Gateway            my-jarvis-    │
│                                                 dev.fly.dev   │
└─────────────────────────────────────────────────────────────────┘
```

### Technology Foundation

- **Frontend:** React 19 + Next.js 15 + TailwindCSS + shadcn/ui
- **Backend:** Next.js API Routes + Supabase + JWT Authentication + Unified Database Service
- **AI Processing:** Claude Agent SDK + Express/Hono + Streaming NDJSON + Automatic Voice Generation + Composio Tool Router Integration
- **External Integrations:** Composio Tool Router + Dynamic MCP Sessions + 500+ App Access via OAuth
- **Infrastructure:** Pre-deployed Fly.io Apps + Direct HTTP Communication
- **Deployment:** Vercel (Frontend) + Fly.io Pre-deployed Agents (user-specific URLs from database)

---

## Core System Concepts

### Static Apps Resource Model

Each authenticated user is assigned a pre-deployed agent instance:

- **User-Specific Agent:** Each user assigned to a specific Fly.io app via user_instances database lookup
- **Direct HTTP Communication:** JWT-authenticated requests via static proxy to user's assigned agent
- **Dynamic Routing:** Agent URL determined from fly_app_url field in user's database record
- **Persistent Agent State:** Agent maintains session context across requests

### Request Processing Architecture

My Jarvis uses a **Static Apps proxy pattern** where the Next.js backend routes to pre-deployed agents:

1. **Client Request:** User interaction triggers frontend state change
2. **Static Proxy:** Next.js backend validates user and generates JWT token
3. **Database Lookup:** System queries user_instances table for user's specific fly_app_url
4. **Dynamic Routing:** Request proxied to user's assigned agent with `Authorization: Bearer {token}`
5. **Streaming Response:** Agent processes with Claude SDK and streams NDJSON back

### Data Flow Strategy

The system maintains data consistency through a **agent-first architecture**:

- **Agent File System:** Single source of truth for user project files
- **Database Records:** User authentication and agent assignments only
- **Client Caching:** TanStack Query provides responsive UI with stale-while-revalidate
- **Direct Agent Communication:** No complex machine orchestration needed

---

## Service Boundaries

### Next.js Frontend Domain
**Responsibility:** User interface and client-side state management

- Responsive layout system (desktop three-panel, mobile tabbed)
- Real-time chat interface with streaming AI responses
- File tree navigation and preview functionality
- Client-side caching and optimistic updates

### Next.js Backend Domain
**Responsibility:** Authentication, authorization, and static proxy routing

- User authentication via Supabase Auth with unified client pattern
- JWT token generation for agent communication
- Static Apps service for agent instance lookup via single source of truth database
- Request proxying with `duplex: 'half'` for streaming and retry logic

### My Jarvis Agent Domain
**Responsibility:** Claude AI processing and development environment

- Claude Agent SDK integration with streaming NDJSON responses
- Express/Hono server with authentication middleware
- File system operations and project management
- Session context management for authenticated users

---

## Architectural Decisions

### Persistent Volumes as Primary Storage
**Decision:** Use Fly.io persistent volumes as the single data store
**Rationale:** Eliminates synchronization complexity while ensuring data persistence
**Trade-offs:** Slight startup latency vs. simplified architecture and cost reduction

### Auto-Scaling Container Model
**Decision:** Containers auto-stop after 5 minutes of inactivity, auto-resume on demand
**Rationale:** Optimizes infrastructure costs while maintaining responsive user experience
**Trade-offs:** 2-second resume delay vs. 90% cost reduction in compute resources

### Proxy-Based Communication
**Decision:** Next.js backend proxies all requests to user-specific AI containers
**Rationale:** Leverages Vercel's global edge network while maintaining user isolation
**Trade-offs:** Additional network hop vs. simplified authentication and global performance

### Volume-First Data Architecture
**Decision:** Files live only on persistent volumes, not duplicated to database
**Rationale:** Eliminates sync complexity, reduces costs, improves reliability
**Trade-offs:** Cannot query file metadata vs. simplified consistency model

---

## Performance Characteristics

### Response Time Optimization
- **Frontend Caching:** 5-minute stale-time for file operations
- **Streaming Responses:** Real-time AI output via NDJSON
- **Container Warmup:** Recently used machines stay warm for instant access
- **Global Edge Delivery:** Frontend served from Vercel's global CDN

### Cost Optimization (92% Reduction Achieved)
- **Auto-Stop Containers:** Pay only for active compute time
- **Cache-Optimized AI:** Intelligent conversation caching reduces API costs
- **Single Storage Layer:** No duplicate storage charges
- **Efficient Resource Allocation:** Right-sized containers with 2GB memory

### Scalability Pattern
- **Horizontal User Scaling:** Each user gets isolated resources
- **Auto-Infrastructure Scaling:** Fly.io handles container orchestration
- **Stateless Service Design:** Frontend and backend can scale independently
- **Volume Persistence:** User data scales with storage, not compute

---

## Integration Points

The system integrates with external services through well-defined interfaces:

- **Supabase:** Authentication and infrastructure metadata
- **Anthropic:** Claude AI processing via Agent SDK
- **Composio:** Universal app integration layer (Gmail, Calendar, Slack, GitHub, 500+ apps)
  - Tool Router architecture with ephemeral MCP sessions
  - User isolation via Supabase UUID entities
  - OAuth popup window authentication flows
  - Dynamic session-based MCP URLs with automatic lifecycle management
- **Fly.io:** Container orchestration, persistent storage, and automated provisioning
  - Machines API for programmatic app/volume/machine creation
  - GraphQL API for IP allocation
  - Production image registry (my-jarvis-prod) for stable deployments
- **Vercel:** Global frontend delivery and edge functions

---

## Success Metrics

### System Health Indicators
- **User Response Time:** < 2 seconds for file operations, instant for cached data
- **AI Response Latency:** Real-time streaming with < 500ms first token
- **Container Reliability:** 99.9% uptime for active user sessions
- **Data Durability:** Zero data loss through persistent volume architecture

### Economic Efficiency
- **Cost Per User:** $2-3 daily operational cost with current usage patterns
- **Resource Utilization:** 90% cost reduction through auto-scaling architecture
- **Scaling Economics:** Linear cost scaling with user growth
