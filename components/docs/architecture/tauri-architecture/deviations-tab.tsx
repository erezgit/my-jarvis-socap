'use client';

interface DeviationRowProps {
  layer: string;
  saas: string;
  desktop: string;
  effort: 'Low' | 'Medium' | 'High';
  status: 'ready' | 'needs-work' | 'blocker';
}

function DeviationRow({ layer, saas, desktop, effort, status }: DeviationRowProps) {
  const effortColors = {
    Low: 'text-[#3fb950] bg-[#3fb950]/10',
    Medium: 'text-[#f0883e] bg-[#f0883e]/10',
    High: 'text-[#f85149] bg-[#f85149]/10',
  };

  const statusIcons = {
    ready: { icon: '✓', color: 'text-[#3fb950]' },
    'needs-work': { icon: '○', color: 'text-[#f0883e]' },
    blocker: { icon: '✗', color: 'text-[#f85149]' },
  };

  return (
    <tr className="border-b border-[#333]">
      <td className="py-3 px-4">
        <span className={statusIcons[status].color}>{statusIcons[status].icon}</span>
        <span className="ml-2 text-white font-medium">{layer}</span>
      </td>
      <td className="py-3 px-4 text-gray-400 text-sm">{saas}</td>
      <td className="py-3 px-4 text-gray-300 text-sm">{desktop}</td>
      <td className="py-3 px-4">
        <span className={`text-xs px-2 py-1 rounded ${effortColors[effort]}`}>{effort}</span>
      </td>
    </tr>
  );
}

export function DeviationsTab() {
  return (
    <div className="space-y-8">
      {/* Summary Table */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#60a5fa]">Layer-by-Layer Deviations</h2>
        <div className="bg-[#252525] rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#1a1a1a]">
              <tr className="text-left text-sm text-gray-400">
                <th className="py-3 px-4">Layer</th>
                <th className="py-3 px-4">SaaS (Current)</th>
                <th className="py-3 px-4">Desktop (Tauri)</th>
                <th className="py-3 px-4">Effort</th>
              </tr>
            </thead>
            <tbody>
              <DeviationRow
                layer="Authentication"
                saas="Supabase Auth + JWT"
                desktop="Local-only / PIN / Skip"
                effort="Low"
                status="ready"
              />
              <DeviationRow
                layer="Frontend"
                saas="Next.js on Vercel"
                desktop="Same React in WebView"
                effort="Low"
                status="ready"
              />
              <DeviationRow
                layer="Backend"
                saas="Docker on Fly.io"
                desktop="Sidecar Node.js"
                effort="Medium"
                status="needs-work"
              />
              <DeviationRow
                layer="Database"
                saas="Supabase Postgres"
                desktop="SQLite file"
                effort="Medium"
                status="needs-work"
              />
              <DeviationRow
                layer="Terminal/Claude"
                saas="Remote containers"
                desktop="Local CLI"
                effort="Low"
                status="ready"
              />
              <DeviationRow
                layer="File System"
                saas="Fly.io volumes"
                desktop="Local FS via Tauri"
                effort="Low"
                status="ready"
              />
              <DeviationRow
                layer="Voice/TTS"
                saas="OpenAI API"
                desktop="Same (user API key)"
                effort="Low"
                status="ready"
              />
              <DeviationRow
                layer="Environment"
                saas="Vercel/Fly env vars"
                desktop="Config file / Tauri store"
                effort="Medium"
                status="needs-work"
              />
              <DeviationRow
                layer="Updates"
                saas="CI/CD deploy"
                desktop="Tauri auto-updater"
                effort="Medium"
                status="needs-work"
              />
              <DeviationRow
                layer="Distribution"
                saas="N/A"
                desktop="Code signing + notarization"
                effort="High"
                status="needs-work"
              />
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed Analysis */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-[#60a5fa]">Detailed Analysis</h2>

        {/* 1. Authentication */}
        <div className="bg-[#252525] rounded-lg p-6 space-y-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="text-[#3fb950]">1.</span> Authentication
            <span className="text-xs bg-[#3fb950]/10 text-[#3fb950] px-2 py-1 rounded ml-auto">Low Effort</span>
          </h3>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-400 mb-2">SaaS Implementation</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li><code className="text-[#f0883e]">@supabase/ssr</code> browser client</li>
                <li>JWT tokens with 5-min expiry</li>
                <li>Session cookies in backend</li>
                <li>Multi-user with user_instances table</li>
              </ul>
            </div>
            <div>
              <div className="text-gray-400 mb-2">Desktop Changes</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>Set <code className="text-[#3fb950]">DISABLE_AUTH=true</code></li>
                <li>Or simple local PIN/password</li>
                <li>Single-user mode by default</li>
                <li>No Supabase dependency</li>
              </ul>
            </div>
          </div>

          <div className="bg-[#1a1a1a] p-4 rounded font-mono text-xs">
            <div className="text-gray-400">// middleware/auth.ts - Already supports this!</div>
            <div className="text-gray-300">if (DISABLE_AUTH && NODE_ENV === "development") {'{'}</div>
            <div className="text-gray-300 pl-4">c.set("userId", "local-user");</div>
            <div className="text-gray-300 pl-4">return next();</div>
            <div className="text-gray-300">{'}'}</div>
          </div>

          <div className="text-sm text-gray-400">
            <strong>Files:</strong> <code>lib/claude-webui-server/middleware/auth.ts</code>
          </div>
        </div>

        {/* 2. Frontend */}
        <div className="bg-[#252525] rounded-lg p-6 space-y-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="text-[#3fb950]">2.</span> Frontend (React)
            <span className="text-xs bg-[#3fb950]/10 text-[#3fb950] px-2 py-1 rounded ml-auto">Low Effort</span>
          </h3>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-400 mb-2">SaaS Implementation</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>Next.js with SSR on Vercel</li>
                <li>API routes proxy to Fly.io</li>
                <li>Environment vars for URLs</li>
                <li>Vite build for agent UI</li>
              </ul>
            </div>
            <div>
              <div className="text-gray-400 mb-2">Desktop Changes</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>Same React, bundled with Tauri</li>
                <li>Point to localhost:10000</li>
                <li>Detect Tauri via <code className="text-[#3fb950]">window.__TAURI__</code></li>
                <li>Use Tauri API for native features</li>
              </ul>
            </div>
          </div>

          <div className="bg-[#1a1a1a] p-4 rounded font-mono text-xs">
            <div className="text-gray-400">// config/deployment.ts - Add Tauri detection</div>
            <div className="text-gray-300">export const isTauriMode = typeof window !== 'undefined' && '__TAURI__' in window;</div>
            <div className="text-gray-300">export const API_BASE = isTauriMode ? 'http://localhost:10000' : '/api';</div>
          </div>

          <div className="text-sm text-gray-400">
            <strong>Files:</strong> <code>app/config/deployment.ts</code>, <code>app/config/api.ts</code>
          </div>
        </div>

        {/* 3. Backend */}
        <div className="bg-[#252525] rounded-lg p-6 space-y-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="text-[#f0883e]">3.</span> Backend (Express/Hono)
            <span className="text-xs bg-[#f0883e]/10 text-[#f0883e] px-2 py-1 rounded ml-auto">Medium Effort</span>
          </h3>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-400 mb-2">SaaS Implementation</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>Docker container on Fly.io</li>
                <li>Hono server on port 10000</li>
                <li>node-pty for terminal</li>
                <li>Claude Agent SDK integration</li>
              </ul>
            </div>
            <div>
              <div className="text-gray-400 mb-2">Desktop Changes</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>Bundle as Tauri sidecar</li>
                <li>Use <code className="text-[#3fb950]">pkg</code> to create single binary</li>
                <li>Same port, same API surface</li>
                <li>Local file paths instead of volumes</li>
              </ul>
            </div>
          </div>

          <div className="bg-[#1a1a1a] p-4 rounded font-mono text-xs">
            <div className="text-gray-400">// Tauri sidecar approach</div>
            <div className="text-gray-300">// 1. Build backend with: npx pkg dist/cli/node.js -o backend</div>
            <div className="text-gray-300">// 2. Configure in tauri.conf.json:</div>
            <div className="text-gray-300">{'{'} "externalBin": ["../backend/backend-x86_64-apple-darwin"] {'}'}</div>
          </div>

          <div className="text-sm text-gray-400">
            <strong>Files:</strong> <code>lib/claude-webui-server/cli/node.ts</code>, <code>Dockerfile</code>
          </div>
        </div>

        {/* 4. Database */}
        <div className="bg-[#252525] rounded-lg p-6 space-y-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="text-[#f0883e]">4.</span> Database
            <span className="text-xs bg-[#f0883e]/10 text-[#f0883e] px-2 py-1 rounded ml-auto">Medium Effort</span>
          </h3>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-400 mb-2">SaaS Implementation</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>Supabase Postgres</li>
                <li>Tables: token_usage_*, user_instances</li>
                <li>Service role key for backend</li>
                <li>RLS policies for security</li>
              </ul>
            </div>
            <div>
              <div className="text-gray-400 mb-2">Desktop Changes</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>SQLite with <code className="text-[#3fb950]">better-sqlite3</code></li>
                <li>Same schema, different driver</li>
                <li>Store in <code>~/.jarvis/data.db</code></li>
                <li>No network required</li>
              </ul>
            </div>
          </div>

          <div className="bg-[#1a1a1a] p-4 rounded font-mono text-xs">
            <div className="text-gray-400">// Create database abstraction layer</div>
            <div className="text-gray-300">interface DatabaseAdapter {'{'}</div>
            <div className="text-gray-300 pl-4">getTokenUsage(userId: string): Promise&lt;TokenUsage&gt;;</div>
            <div className="text-gray-300 pl-4">saveTokenUsage(data: TokenUsage): Promise&lt;void&gt;;</div>
            <div className="text-gray-300">{'}'}</div>
            <div className="text-gray-300 mt-2">// SupabaseAdapter for SaaS, SQLiteAdapter for Desktop</div>
          </div>

          <div className="text-sm text-gray-400">
            <strong>Files:</strong> <code>app/lib/database/supabase-client.ts</code> → add <code>sqlite-adapter.ts</code>
          </div>
        </div>

        {/* 5. Terminal/Claude */}
        <div className="bg-[#252525] rounded-lg p-6 space-y-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="text-[#3fb950]">5.</span> Terminal / Claude Code Integration
            <span className="text-xs bg-[#3fb950]/10 text-[#3fb950] px-2 py-1 rounded ml-auto">Low Effort</span>
          </h3>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-400 mb-2">SaaS Implementation</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>Claude CLI installed in Docker</li>
                <li>node-pty spawns shells</li>
                <li>WebSocket for terminal I/O</li>
                <li>Agent SDK for chat streaming</li>
              </ul>
            </div>
            <div>
              <div className="text-gray-400 mb-2">Desktop Changes</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>Uses LOCAL Claude CLI</li>
                <li>Same node-pty code</li>
                <li>Access user's real terminal</li>
                <li>User provides own API key</li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#3fb950]/10 to-transparent p-4 rounded border-l-2 border-[#3fb950]">
            <div className="text-[#3fb950] text-sm font-medium">&#10003; This is the KEY advantage of Desktop mode!</div>
            <div className="text-gray-300 text-sm mt-1">User gets full access to their local environment - git repos, SSH keys, Docker, everything Claude can touch.</div>
          </div>

          <div className="text-sm text-gray-400">
            <strong>Files:</strong> <code>lib/claude-webui-server/terminal/terminal-websocket-server.ts</code>
          </div>
        </div>

        {/* 6. Voice/TTS */}
        <div className="bg-[#252525] rounded-lg p-6 space-y-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="text-[#3fb950]">6.</span> Voice / TTS
            <span className="text-xs bg-[#3fb950]/10 text-[#3fb950] px-2 py-1 rounded ml-auto">Low Effort</span>
          </h3>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-400 mb-2">SaaS Implementation</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>OpenAI TTS API call</li>
                <li>API key from env vars</li>
                <li>Audio saved to /home/node/voice</li>
                <li>Served via /api/voice/:filename</li>
              </ul>
            </div>
            <div>
              <div className="text-gray-400 mb-2">Desktop Changes</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>Same OpenAI TTS call</li>
                <li>User provides their API key</li>
                <li>Store key securely (Tauri plugin)</li>
                <li>Local cache in ~/.jarvis/voice</li>
              </ul>
            </div>
          </div>

          <div className="text-sm text-gray-400">
            <strong>Files:</strong> <code>lib/claude-webui-server/utils/voiceGenerator.ts</code>
          </div>
        </div>

        {/* 7. Environment & Config */}
        <div className="bg-[#252525] rounded-lg p-6 space-y-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="text-[#f0883e]">7.</span> Environment Variables / Config
            <span className="text-xs bg-[#f0883e]/10 text-[#f0883e] px-2 py-1 rounded ml-auto">Medium Effort</span>
          </h3>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-400 mb-2">SaaS Environment Vars</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>SUPABASE_URL, SUPABASE_SERVICE_KEY</li>
                <li>JWT_SECRET</li>
                <li>ANTHROPIC_API_KEY, OPENAI_API_KEY</li>
                <li>FLY_API_TOKEN</li>
                <li>USER_ID (per container)</li>
              </ul>
            </div>
            <div>
              <div className="text-gray-400 mb-2">Desktop Config</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>No Supabase vars needed</li>
                <li>No JWT_SECRET (local auth)</li>
                <li>User enters their API keys</li>
                <li>Store in Tauri secure storage</li>
                <li>Config in ~/.jarvis/config.json</li>
              </ul>
            </div>
          </div>

          <div className="bg-[#1a1a1a] p-4 rounded font-mono text-xs">
            <div className="text-gray-400">// ~/.jarvis/config.json</div>
            <div className="text-gray-300">{'{'}</div>
            <div className="text-gray-300 pl-4">"anthropic_api_key": "***encrypted***",</div>
            <div className="text-gray-300 pl-4">"openai_api_key": "***encrypted***",</div>
            <div className="text-gray-300 pl-4">"voice_enabled": true,</div>
            <div className="text-gray-300 pl-4">"default_model": "claude-sonnet-4"</div>
            <div className="text-gray-300">{'}'}</div>
          </div>
        </div>

        {/* 8. Distribution */}
        <div className="bg-[#252525] rounded-lg p-6 space-y-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="text-[#f85149]">8.</span> Build & Distribution
            <span className="text-xs bg-[#f85149]/10 text-[#f85149] px-2 py-1 rounded ml-auto">High Effort</span>
          </h3>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-400 mb-2">SaaS Deployment</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>CI/CD to Vercel + Fly.io</li>
                <li>Docker image builds</li>
                <li>No user installation needed</li>
              </ul>
            </div>
            <div>
              <div className="text-gray-400 mb-2">Desktop Distribution</div>
              <ul className="text-gray-300 space-y-1 list-disc list-inside">
                <li>Build for macOS/Windows/Linux</li>
                <li>Apple code signing ($99/yr)</li>
                <li>Apple notarization</li>
                <li>Windows code signing (optional)</li>
                <li>Tauri auto-updater setup</li>
                <li>DMG/MSI/AppImage packages</li>
              </ul>
            </div>
          </div>

          <div className="bg-[#f85149]/10 p-4 rounded border-l-2 border-[#f85149]">
            <div className="text-[#f85149] text-sm font-medium">&#9888; Highest effort item</div>
            <div className="text-gray-300 text-sm mt-1">
              Code signing and notarization are required for macOS. Without it, users will see "unidentified developer" warnings.
              Budget $99/year for Apple Developer account and significant setup time.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
