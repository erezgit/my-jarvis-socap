---
id: "backend"
title: "Backend Architecture"
subtitle: "Next.js backend domain and API infrastructure"
order: 3
---

# Backend Architecture

**Purpose:** Next.js backend domain design and API infrastructure
**Scope:** Server-side processing, authentication, proxy coordination, and static app routing
**Last Updated:** January 5, 2026

---

## Backend Domain Overview

The backend domain implements a **Static Apps proxy layer** built on Next.js 15 API Routes. The system serves as an intelligent gateway between the frontend client and pre-deployed agent instances, providing authentication, agent routing, and streaming proxy capabilities.

### Core Responsibilities

1. **User Authentication & Authorization:** JWT-based session management with Supabase Auth integration
2. **Static Apps Service:** User instance lookup and agent URL routing via single source of truth database
3. **Request Proxy & Streaming:** Direct forwarding to pre-deployed agents with streaming support
4. **Token Usage Tracking:** Real-time monitoring and persistence of AI API consumption
5. **Agent Communication:** Backend message processing for NDJSON stream handling

---

## API Architecture

### Request Processing Pipeline

The backend employs a **Static Apps proxy architecture** with simplified request routing:

```
Frontend Request → Next.js API Route → Authentication → Static Apps Service → Static Proxy → Pre-Deployed Agent
     ↓                    ↓                 ↓                    ↓                  ↓                  ↓
User Action         Route Handler      JWT Validation   Database Lookup    URL Forwarding      AI Processing
     ↑                    ↑                 ↑                    ↑                  ↑                  ↑
Response Stream ← Transform Stream ← Token Tracking ← NDJSON Processing ← Proxy Response ← Agent Response
```

### API Route Structure

The system uses **nested dynamic routing** to provide user-scoped API endpoints:

```
/api/
├── auth/                           # Authentication endpoints
├── waitlist/                       # Public signup flow
├── launch/                         # Public app launcher
├── admin/                          # Admin provisioning endpoints
│   ├── provision/                  # SSE streaming user provisioning
│   ├── users/                      # User list with passwords
│   └── reset-password/             # Password reset endpoint
└── desktop/[userId]/               # User-scoped endpoints
    ├── chat/                       # AI conversation proxy
    ├── abort/[requestId]/          # Request cancellation
    ├── voice/[filename]/           # Voice message serving
    └── projects/[projectId]/       # Project-specific operations
        ├── histories/              # Chat history management
        └── histories/[historyId]/  # Specific history operations
```

---

## Authentication & Authorization

### JWT-Based Session Management

**Pattern:** Short-lived agent tokens with pre-deployed instance routing

The backend implements a **Static Apps authentication system**:

#### Primary Authentication (Supabase)
- User registration and login through Supabase Auth
- Long-lived refresh tokens for session persistence
- Integration with frontend authentication state

#### Agent Authentication (JWT Bearer Tokens)
**Location:** `/lib/machines/static-apps-service.ts`
**Purpose:** Agent-specific access tokens

```typescript
// Core agent token generation - short-lived for security
generateAgentToken(userId: string, instanceId?: string, flyAppName?: string): string {
  return jwt.sign(
    {
      userId,
      instanceId: instanceId || flyAppName,
      flyAppName: flyAppName,
      iat: Math.floor(Date.now() / 1000)
    },
    this.jwtSecret,
    { expiresIn: '5m' }
  )
}
```

### Database Integration

**Service:** Unified database service with standardized client patterns
**Location:** `/app/lib/database/database-service.ts`

The system uses a **three-client architecture** for optimal authentication and connection handling:

- **Frontend Browser Client:** `/lib/supabase/client.ts`
- **Server-side Client:** `/lib/supabase/server.ts`
- **Database Service:** `/app/lib/database/database-service.ts` with retry logic

---

## Infrastructure Management

### Static Apps Service Architecture

**Core Function:** `getUserApp(userId: string)`
**Location:** `/lib/machines/static-apps-service.ts`
**Pattern:** Database-first static app lookup with single source of truth

#### Static App Resolution

The system implements a **pure database lookup pattern** for pre-deployed agent routing:

1. **Database Query:** Direct lookup in `user_instances` table
2. **URL Mapping:** Extract `fly_app_url` for target agent
3. **Token Generation:** Create short-lived JWT for authentication
4. **Proxy Routing:** Forward requests to pre-deployed static app

---

## Proxy Architecture

### Request Forwarding System

**Core Function:** Static proxy forwarding to pre-deployed agents
**Location:** `/lib/desktop/static-proxy.ts`
**Pattern:** URL-based routing with JWT authentication injection

```typescript
// Direct URL routing to pre-deployed static apps
const userApp = await staticAppsService.getUserApp(userId)
const targetUrl = `https://${userApp.appUrl}${endpoint}`

const headers: HeadersInit = {
  ...Object.fromEntries(request.headers),
  'X-User-Id': userId,
  'X-Session-Id': sessionId,
  'Authorization': `Bearer ${token}`,
  'duplex': 'half'  // CRITICAL: Enables request body streaming
}
```

### Response Streaming Architecture

The system provides **streaming response handling** for real-time AI interactions:

1. **Transform Stream:** Intercepts response chunks for processing
2. **Message Parsing:** NDJSON format handling for structured messages
3. **Token Extraction:** Real-time usage tracking from stream metadata
4. **Cache Invalidation:** File operation detection for frontend updates

---

## Message Processing System

### Backend Message Processor

**Class:** `BackendMessageProcessor`
**Location:** `/lib/backend/BackendMessageProcessor.ts`
**Purpose:** Real-time analysis of AI tool operations

#### Tool Operation Detection

The processor implements **intelligent file operation detection**:

```typescript
async processMessage(message: SDKMessage) {
  // Cache tool_use for correlation
  if (message.type === 'assistant' && message.content) {
    for (const item of message.content) {
      if (item.type === 'tool_use') {
        this.toolUseCache.set(item.id, { name: item.name, input: item.input })
      }
    }
  }

  // Detect file operations in tool_result
  if (message.type === 'result') {
    const fileOp = this.detectFileOperation(message.result)
    if (fileOp) {
      return { type: 'file_synced', path: fileOp.path }
    }
  }
}
```

---

## Token Usage Tracking

### Real-Time Token Monitoring

**Service:** `TokenUsageService`
**Location:** `/app/lib/token-tracking/token-usage-service.ts`
**Pattern:** Asynchronous usage persistence with retry logic

#### Token Processing Pipeline

1. **Stream Interception:** Transform stream captures token metadata
2. **Usage Calculation:** Cost calculation based on Claude pricing model
3. **Session Tracking:** Prevention of duplicate session creation
4. **Database Persistence:** Retry logic with exponential backoff

---

## Error Handling & Resilience

### Multi-Level Error Recovery

The backend implements **comprehensive error handling** across all operation layers:

#### Database Operations
- Retry logic with exponential backoff
- Connection pooling and health checking
- Graceful degradation for non-critical operations

#### Infrastructure Operations
- Container creation fallback mechanisms
- Machine resume error recovery
- Volume attachment validation and retry

#### Proxy Operations
- Connection timeout handling
- Response streaming error recovery
- Graceful service degradation

### Logging & Monitoring

**Pattern:** Structured logging with operation correlation

All backend operations include **comprehensive logging** for observability.

---

## Security Considerations

### Backend Security Model

1. **Authentication Validation:** All user-scoped routes validate JWT tokens
2. **Request Sanitization:** Input validation and sanitization on all endpoints
3. **Container Isolation:** User-specific containers with no cross-user access
4. **Token Rotation:** Short-lived ephemeral tokens with automatic expiration

### Data Protection Patterns

- **No Persistent User Data:** Files remain only on persistent volumes
- **Token Security:** Ephemeral JWT tokens with 5-minute expiration
- **Container Security:** Isolated execution environments per user
- **Database Security:** Service role authentication with Supabase RLS
