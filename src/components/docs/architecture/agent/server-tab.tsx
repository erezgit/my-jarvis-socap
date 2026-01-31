"use client";

import { Server, Shield, Terminal, Box, Eye } from "lucide-react";

const authMiddlewareCode = `export const authMiddleware = createMiddleware<AuthContext>(async (c, next) => {
  // Check for JWT token in Authorization header or query params
  let token = c.req.query("token");
  if (!token) {
    const authHeader = c.req.header("Authorization");
    if (authHeader?.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    }
  }

  // Validate JWT and create session context
  const payload = jwt.verify(token, JWT_SECRET) as JWTPayload;
  c.set("userId", payload.userId);
  c.set("sessionId", sessionId);

  return next();
});`;

const dockerfileCode = `WORKDIR /app
COPY lib/claude-webui-server ./lib/claude-webui-server
COPY lib/terminal ./lib/terminal
COPY my-jarvis-app-basic /app/templates/my-jarvis-app-basic

# Build backend server
RUN npm run build:clean && npm run build:bundle

# Expose ports: API (10000), Terminal WS (3001)
# Note: Vite (5173) is internal-only, proxied via /preview/*
EXPOSE 10000 3001`;

const honoMiddlewareCode = `export function createApp(runtime: Runtime, config: AppConfig) {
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
}`;

export default function ServerTab() {
  return (
    <div className="space-y-6">
      {/* Express/Hono Runtime */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Express/Hono Runtime Environment</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Agent provides Claude SDK integration with comprehensive authentication middleware.
          Location: <code className="text-[#58a6ff] bg-[#252525] px-1 rounded">/my-jarvis-agent/lib/claude-webui-server/</code>
        </p>

        {/* Auth Middleware Code Example */}
        <div className="bg-[#252525] rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-4 h-4 text-[#3fb950]" />
            <span className="text-sm text-[#e6edf3]">Authentication Middleware</span>
            <code className="text-xs text-[#6e7681] ml-auto">/middleware/auth.ts</code>
          </div>
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {authMiddlewareCode}
          </pre>
        </div>
      </section>

      {/* Three-Service Architecture */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Three-Service Container Architecture</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Each agent container runs three services: API server, terminal WebSocket, and Vite dev server for live preview.
        </p>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#a78bfa]">
            <div className="flex items-center gap-2 mb-3">
              <Server className="w-5 h-5 text-[#a78bfa]" />
              <h3 className="text-sm font-medium text-[#e6edf3]">Claude WebUI Server</h3>
            </div>
            <p className="text-xs text-[#6e7681] mb-2">Hono-based API for AI interactions</p>
            <code className="text-xs text-[#58a6ff] font-mono">Port 10000</code>
            <p className="text-xs text-[#6e7681] mt-1">External (proxied from Next.js)</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#3fb950]">
            <div className="flex items-center gap-2 mb-3">
              <Terminal className="w-5 h-5 text-[#3fb950]" />
              <h3 className="text-sm font-medium text-[#e6edf3]">Terminal WebSocket</h3>
            </div>
            <p className="text-xs text-[#6e7681] mb-2">Interactive shell access</p>
            <code className="text-xs text-[#58a6ff] font-mono">Port 3001</code>
            <p className="text-xs text-[#6e7681] mt-1">External (WebSocket)</p>
          </div>
          <div className="bg-[#1e1e1e] rounded-lg p-4 border-l-2 border-[#f0883e]">
            <div className="flex items-center gap-2 mb-3">
              <Eye className="w-5 h-5 text-[#f0883e]" />
              <h3 className="text-sm font-medium text-[#e6edf3]">Vite Dev Server</h3>
            </div>
            <p className="text-xs text-[#6e7681] mb-2">Live preview with HMR</p>
            <code className="text-xs text-[#58a6ff] font-mono">Port 5173</code>
            <p className="text-xs text-[#6e7681] mt-1">Internal (via /preview/* proxy)</p>
          </div>
        </div>

        {/* Dockerfile Structure */}
        <div className="bg-[#252525] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Box className="w-4 h-4 text-[#79c0ff]" />
            <span className="text-sm text-[#e6edf3]">Dockerfile Structure</span>
          </div>
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {dockerfileCode}
          </pre>
        </div>
      </section>

      {/* Hono Middleware Stack */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Hono Middleware Stack</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Location: <code className="text-[#3fb950] bg-[#252525] px-1 rounded">/lib/claude-webui-server/app.ts</code>
        </p>

        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {honoMiddlewareCode}
          </pre>
        </div>
      </section>
    </div>
  );
}
