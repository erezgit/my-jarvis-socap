---
id: "agent"
title: "AI Agent Architecture"
subtitle: "Claude Agent SDK integration and Express/Hono server"
order: 4
---

# AI Agent Architecture

**Purpose:** My Jarvis Agent backend design and implementation on Fly.io
**Scope:** Claude Agent SDK integration, Express/Hono server, authentication middleware, and streaming responses
**Last Updated:** January 5, 2026

---

## My Jarvis Agent Domain Overview

The My Jarvis Agent domain implements **pre-deployed Express/Hono servers** running on Fly.io as static applications. Each user is assigned to a specific agent via the user_instances database table. Agents provide dedicated AI processing for authenticated users through Claude Agent SDK integration, streaming NDJSON responses, and JWT-based authentication middleware.

### Core Responsibilities

1. **Claude Agent SDK Integration:** Direct integration with Anthropic's Agent SDK for AI processing
2. **Authentication Middleware:** JWT token validation and session context management
3. **Streaming Response Handling:** NDJSON streaming with real-time AI output
4. **Automatic Voice Generation:** Backend-first voice generation for all assistant messages
5. **Composio Tool Router Integration:** Dynamic MCP sessions for 500+ app integrations
6. **File System Operations:** Direct manipulation of workspace files and directories
7. **Express/Hono Server:** HTTP server handling API routes and proxy communication

---

## Agent Server Architecture

### Express/Hono Runtime Environment

**Base Technology:** Express server with Hono middleware framework
**Location:** `/my-jarvis-agent/lib/claude-webui-server/`

#### Server Configuration

The agent provides a **Claude Agent SDK integration** with authentication middleware:

```typescript
// Authentication middleware for JWT token validation
// Location: /my-jarvis-agent/lib/claude-webui-server/middleware/auth.ts
export const authMiddleware = createMiddleware<AuthContext>(async (c, next) => {
  // Check for JWT token in Authorization header (API calls) or query params
  let token = c.req.query("token");

  if (!token) {
    const authHeader = c.req.header("Authorization");
    if (authHeader?.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    }
  }

  // Validate JWT and create session context
  const payload = jwt.verify(token, JWT_SECRET) as JWTPayload;

  // Set context variables for downstream handlers
  c.set("userId", payload.userId);
  c.set("sessionId", sessionId);

  return next();
});
```

#### Application Layer Architecture

The container runs a **dual-service architecture**:

1. **Claude WebUI Server:** Hono-based API server for AI interactions
2. **Development Environment:** Complete workspace with persistent volume mounting

```dockerfile
# Application structure
WORKDIR /app
COPY lib/claude-webui-server ./lib/claude-webui-server
COPY lib/terminal ./lib/terminal

# Build backend server
RUN npm run build:clean && npm run build:bundle

# Expose ports for API (10000) and terminal WebSocket (3001)
EXPOSE 10000 3001
```

---

## Claude SDK Integration

### Agent SDK Implementation

**Core Dependency:** `@anthropic-ai/claude-agent-sdk@^0.1.42`
**Integration Pattern:** WebUI server proxy to Claude CLI with streaming responses

#### CLI Validation & Path Detection

The system implements **dynamic Claude CLI detection** for flexible deployment:

**Location:** `/lib/claude-webui-server/cli/validation.ts`

```typescript
async function validateClaudeCli(runtime: NodeRuntime, providedPath?: string) {
  // Try provided path first, then search common locations
  const candidates = [
    providedPath,
    '/usr/local/bin/claude',
    'claude',
    await runtime.findExecutable('claude')
  ].filter(Boolean)

  for (const candidate of candidates) {
    const result = await runtime.runCommand(candidate, ['--version'])
    if (result.success && result.stdout.includes('claude-cli')) {
      return candidate
    }
  }

  throw new Error('Claude CLI not found - required for AI processing')
}
```

#### Hono Application Architecture

**Core Application:** Hono-based web server with middleware pipeline
**Location:** `/lib/claude-webui-server/app.ts`

The application implements a **comprehensive middleware stack**:

```typescript
export function createApp(runtime: Runtime, config: AppConfig) {
  const app = new Hono<ConfigContext>()

  // CORS middleware - accepts requests from Next.js proxy
  app.use("*", cors({
    origin: [
      "https://www.myjarvis.io",
      "https://my-jarvis-web.vercel.app",
      "http://localhost:3000"
    ],
    credentials: true
  }))

  // Configuration middleware - runtime context
  app.use("*", createConfigMiddleware({ runtime, cliPath: config.cliPath }))

  // Keepalive middleware - activity monitoring for auto-stop
  app.use("*", keepaliveMiddleware)

  // Authentication middleware - JWT validation
  app.use("*", authMiddleware)
}
```

---

## Automatic Voice Generation System

### Backend-First Voice Architecture

**Core Principle:** The agent ALWAYS generates voice for ALL assistant messages before streaming to frontend.
**Integration:** `/lib/claude-webui-server/handlers/chat.ts` lines 280-319

```typescript
// Voice generation happens BEFORE streaming message
const textToVoice = extractedText.trim();

// Backend WAITS for voice generation (CRITICAL: await)
const voiceResult = await generateVoiceResponse({
  text: textToVoice,
  voice: 'echo',
  speed: 1.0
});

// Attach audioUrl to message BEFORE streaming
if (voiceResult.success && voiceResult.audioPath) {
  const audioUrl = generateAudioUrl(voiceResult.audioPath);
  sdkMessage.message.audioUrl = audioUrl;
}

// ONLY THEN stream complete message with text+voice
yield sdkMessage;
```

### Voice Generation Flow

1. **Claude SDK Response:** Backend receives complete text from Claude
2. **Synchronous Voice Generation:** Backend awaits voice generation (OpenAI TTS)
3. **Message Enhancement:** Backend attaches audioUrl to message
4. **Unified Streaming:** Frontend receives complete text+voice message
5. **Automatic Playback:** VoicePlayer component auto-plays with controls

### Key Features

- **Backend-First:** Voice generation never happens in frontend
- **Unified Messages:** Every assistant message includes both text and audioUrl
- **Graceful Degradation:** VoicePlayer handles missing audioUrl without breaking
- **Auto-Play Once:** Intelligent tracking prevents voice replay on re-renders

---

## Request Processing Pipeline

### Authentication & Authorization

**Pattern:** JWT-based machine-specific authentication with user context validation

The container validates **ephemeral tokens** generated by the Next.js backend:

```typescript
// Authentication flow
const token = request.headers.get('Authorization')?.replace('Bearer ', '')
const decoded = jwt.verify(token, process.env.JWT_SECRET)

// Validate machine targeting
if (decoded.machineId !== expectedMachineId) {
  return unauthorizedResponse('Machine mismatch')
}
```

### Chat Request Handling

**Core Handler:** `/handlers/chat.ts`
**Pattern:** Streaming Claude SDK interaction with real-time token tracking

#### Chat Processing Architecture

The chat handler implements **streaming AI responses** with comprehensive monitoring:

1. **Request Validation:** JWT authentication and input sanitization
2. **Claude CLI Invocation:** Direct process spawning with streaming output
3. **Response Processing:** NDJSON parsing and token extraction
4. **Stream Forwarding:** Real-time response delivery to frontend

#### Token Usage Tracking Integration

The system extracts **real-time token usage** from Claude SDK responses:

```typescript
// Token extraction from Claude SDK stream
if (streamData.type === 'claude_json' && streamData.data?.usage) {
  const tokenUpdate = {
    type: 'token_update',
    sessionId: request.sessionId,
    usage: streamData.data.usage
  }

  // Stream token data back to Next.js for database persistence
  yield JSON.stringify(tokenUpdate) + '\n'
}
```

---

## MCP Tool System

### Model Context Protocol Implementation

**Integration:** MCP tools provide extensible AI capabilities through standardized protocol
**Architecture:** Tool registry with dynamic capability discovery

#### File System Tools

The container provides **direct file system access** through MCP tools:

- **Read/Write Operations:** Direct file content manipulation
- **Directory Navigation:** File tree traversal and organization
- **File Metadata:** Size, modification time, and permission information
- **Search Capabilities:** Content search across workspace files

#### Development Environment Tools

**Terminal Integration:** WebSocket-based terminal access for development workflows
**Location:** `/lib/terminal/`

The system provides **full terminal capabilities** through the container:

```typescript
// Terminal WebSocket handler
app.get('/terminal', upgradeWebSocket((c) => {
  const pty = spawn('bash', [], {
    cwd: '/home/node',
    env: process.env
  })

  // Bidirectional stream between WebSocket and terminal process
  return {
    onMessage: (event) => pty.write(event.data),
    onClose: () => pty.kill()
  }
}))
```

#### Voice Generation Tools

**Integration:** Python-based OpenAI TTS integration for voice responses
**Location:** `/utils/voiceGenerator.ts`

```python
# Voice generation workflow
openai_client = OpenAI(api_key=os.environ['OPENAI_API_KEY'])
response = openai_client.audio.speech.create(
    model="tts-1",
    voice="echo",
    input=text_content
)
```

---

## Persistent Storage Architecture

### Volume Mounting Strategy

**Pattern:** Direct volume mounting during machine creation for seamless persistence
**Mount Point:** `/home/node` (workspace root)
**Volume Size:** Configurable per user (default: persistent across sessions)

#### Workspace Organization

The container organizes user workspace with **standardized directory structure**:

```
/home/node/                    # Workspace root (volume-mounted)
├── .claude.json              # Claude CLI configuration
├── projects/                 # User project directories
├── .ssh/                     # SSH keys and configuration
└── workspace/                # Active development files
```

#### Permission Management

**Security Model:** Container runs as non-root user (`node:1000`) with proper volume permissions

```bash
# Docker entrypoint permission fixing
# Location: /scripts/docker-entrypoint.sh
if [ -d "/home/node" ] && [ "$(stat -c '%u' /home/node)" = "0" ]; then
    chown -R node:node /home/node
fi

# Drop privileges and execute as node user
exec gosu node "$@"
```

---

## Container Lifecycle Management

### Auto-Stop & Resume Architecture

**Pattern:** Automatic container suspension after inactivity with resume-on-demand

#### Keepalive Monitoring

**Location:** `/middleware/keepalive.ts`

The system tracks **user activity** to optimize resource usage:

```typescript
let lastActivityTime = Date.now()

export const keepaliveMiddleware: MiddlewareHandler = async (c, next) => {
  lastActivityTime = Date.now()
  await next()

  // Activity recorded - extends container lifetime
  c.header('X-Last-Activity', lastActivityTime.toString())
}
```

#### Container State Management

The container coordinates with Fly.io for **intelligent lifecycle management**:

1. **Active State:** Processing requests with full resource allocation
2. **Idle Detection:** 5-minute inactivity threshold
3. **Auto-Stop:** Graceful shutdown preserving all state to volume
4. **Resume-on-Demand:** Instant restart when new requests arrive

---

## Development Environment Features

### Complete Development Stack

The container provides **full development capabilities** including:

#### Language Support
- **Node.js 20:** Modern JavaScript/TypeScript runtime
- **Python 3:** Data processing and AI tool integration
- **Build Tools:** gcc, make, development headers for native compilation

#### Development Tools
- **Git:** Version control with SSH key support
- **Terminal Access:** Full bash shell through WebSocket
- **Package Managers:** npm, pip3 for dependency management
- **Claude CLI:** Direct access to Claude Code for development workflows

### SSH Access & Remote Development

**Fly.io Integration:** Native SSH access through `fly ssh` for direct container access
**Use Case:** Manual setup, debugging, and advanced configuration

```bash
# Direct SSH access to user container
fly ssh console -a my-jarvis-runtime -s {machine-id}

# Automatic environment setup in SSH sessions
source /etc/profile.d/node-env.sh
cd /home/node
```
