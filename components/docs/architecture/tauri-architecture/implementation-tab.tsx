'use client';

interface PhaseCardProps {
  phase: number;
  title: string;
  duration: string;
  tasks: string[];
  files: string[];
  deliverable: string;
  risk?: string;
}

function PhaseCard({ phase, title, duration, tasks, files, deliverable, risk }: PhaseCardProps) {
  const phaseColors = ['text-[#60a5fa]', 'text-[#3fb950]', 'text-[#f0883e]', 'text-[#a371f7]'];
  const color = phaseColors[(phase - 1) % phaseColors.length];

  return (
    <div className="bg-[#252525] rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <span className={color}>Phase {phase}:</span> {title}
        </h3>
        <span className="text-xs bg-[#1a1a1a] px-3 py-1 rounded text-gray-300">{duration}</span>
      </div>

      <div className="space-y-3 text-sm">
        <div>
          <div className="text-gray-400 mb-2">Tasks</div>
          <ul className="text-gray-300 space-y-1">
            {tasks.map((task, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-gray-500 mt-1">&#9679;</span>
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-gray-400 mb-2">Key Files</div>
          <div className="flex flex-wrap gap-2">
            {files.map((file, i) => (
              <code key={i} className="text-xs bg-[#1a1a1a] px-2 py-1 rounded text-[#f0883e]">{file}</code>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-[#333]">
          <span className="text-gray-400">Deliverable:</span>
          <span className={color}>{deliverable}</span>
        </div>

        {risk && (
          <div className="bg-[#f0883e]/10 p-3 rounded text-xs text-gray-300">
            <span className="text-[#f0883e]">&#9888; Risk:</span> {risk}
          </div>
        )}
      </div>
    </div>
  );
}

export function ImplementationTab() {
  return (
    <div className="space-y-8">
      {/* Recommended Approach */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#60a5fa]">Recommended Approach</h2>
        <div className="bg-gradient-to-r from-[#60a5fa]/20 to-[#252525] rounded-lg p-6 border border-[#60a5fa]/30">
          <h3 className="text-lg font-semibold text-white mb-3">Sidecar Architecture</h3>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            Package the existing Node.js backend as a <strong>Tauri sidecar</strong> - a bundled binary that Tauri
            spawns and manages. The React frontend runs in Tauri's WebView and communicates with the sidecar over localhost.
          </p>

          <div className="bg-[#1a1a1a] p-4 rounded-lg">
            <div className="flex items-center justify-center gap-4 text-sm">
              <div className="text-center">
                <div className="bg-[#60a5fa]/20 border border-[#60a5fa]/40 rounded-lg p-3 mb-2">
                  <span className="text-[#60a5fa]">React UI</span>
                </div>
                <div className="text-xs text-gray-400">WebView</div>
              </div>
              <div className="text-gray-500">&#8594;</div>
              <div className="text-center">
                <div className="bg-[#1a1a1a] border border-[#333] rounded-lg p-3 mb-2">
                  <span className="text-gray-300">localhost:10000</span>
                </div>
                <div className="text-xs text-gray-400">HTTP/WebSocket</div>
              </div>
              <div className="text-gray-500">&#8594;</div>
              <div className="text-center">
                <div className="bg-[#3fb950]/20 border border-[#3fb950]/40 rounded-lg p-3 mb-2">
                  <span className="text-[#3fb950]">Node.js Backend</span>
                </div>
                <div className="text-xs text-gray-400">Sidecar Process</div>
              </div>
              <div className="text-gray-500">&#8594;</div>
              <div className="text-center">
                <div className="bg-[#a371f7]/20 border border-[#a371f7]/40 rounded-lg p-3 mb-2">
                  <span className="text-[#a371f7]">Claude CLI</span>
                </div>
                <div className="text-xs text-gray-400">Local System</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Phases */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#60a5fa]">Implementation Phases</h2>

        <div className="space-y-4">
          <PhaseCard
            phase={1}
            title="Tauri Shell Setup"
            duration="3-5 days"
            tasks={[
              'Initialize Tauri project in my-jarvis-desktop/',
              'Configure tauri.conf.json with window settings',
              'Set up sidecar configuration for Node.js backend',
              'Build frontend with Vite for Tauri bundling',
              'Test basic window + sidecar spawn',
            ]}
            files={[
              'tauri.conf.json',
              'src-tauri/main.rs',
              'vite.config.ts',
            ]}
            deliverable="Tauri app launches, spawns backend, loads React UI"
          />

          <PhaseCard
            phase={2}
            title="Backend Bundling"
            duration="3-5 days"
            tasks={[
              'Use pkg or nexe to create single Node.js binary',
              'Bundle all dependencies including node-pty',
              'Configure environment detection (Tauri vs Docker)',
              'Set up local file paths (~/.jarvis/) instead of /home/node',
              'Test backend runs standalone outside Docker',
            ]}
            files={[
              'lib/claude-webui-server/cli/node.ts',
              'package.json (pkg config)',
              'middleware/auth.ts',
            ]}
            deliverable="backend-darwin/backend-win.exe runs standalone"
            risk="node-pty native module compilation can be tricky cross-platform"
          />

          <PhaseCard
            phase={3}
            title="Database Abstraction"
            duration="4-6 days"
            tasks={[
              'Create DatabaseAdapter interface',
              'Implement SQLiteAdapter using better-sqlite3',
              'Migrate Supabase queries to adapter pattern',
              'Create local SQLite schema matching Postgres',
              'Add database migration on first run',
            ]}
            files={[
              'lib/database/adapter.ts',
              'lib/database/sqlite-adapter.ts',
              'lib/database/supabase-adapter.ts',
              'lib/database/schema.sql',
            ]}
            deliverable="App works with either SQLite or Supabase based on env"
          />

          <PhaseCard
            phase={4}
            title="Config & API Keys"
            duration="3-4 days"
            tasks={[
              'Create settings UI for API key entry',
              'Use Tauri plugin-store for secure storage',
              'Add first-run setup wizard',
              'Implement config file at ~/.jarvis/config.json',
              'Test voice generation with user-provided key',
            ]}
            files={[
              'src/components/Settings.tsx',
              'src-tauri/tauri.conf.json (plugins)',
              'lib/config/desktop-config.ts',
            ]}
            deliverable="User can enter API keys, keys are stored securely"
          />

          <PhaseCard
            phase={5}
            title="Distribution"
            duration="5-7 days"
            tasks={[
              'Set up Apple Developer account ($99/yr)',
              'Configure code signing with Tauri',
              'Set up Apple notarization workflow',
              'Build DMG for macOS, MSI for Windows',
              'Configure Tauri auto-updater',
              'Create GitHub release workflow',
            ]}
            files={[
              'tauri.conf.json',
              '.github/workflows/release.yml',
              'Entitlements.plist',
            ]}
            deliverable="Signed, notarized .dmg downloadable from GitHub"
            risk="Apple notarization can reject builds for various reasons - budget extra time"
          />
        </div>
      </section>

      {/* Timeline Summary */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#60a5fa]">Timeline Summary</h2>
        <div className="bg-[#252525] rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <span className="text-gray-400">Total Estimated Duration</span>
            <span className="text-2xl font-bold text-[#3fb950]">4-6 weeks</span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <div className="w-32 text-sm text-gray-400">Phase 1-2</div>
              <div className="flex-1 bg-[#1a1a1a] rounded-full h-3">
                <div className="bg-[#60a5fa] h-3 rounded-full" style={{ width: '35%' }}></div>
              </div>
              <div className="w-24 text-sm text-gray-400">Week 1-2</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-32 text-sm text-gray-400">Phase 3</div>
              <div className="flex-1 bg-[#1a1a1a] rounded-full h-3">
                <div className="bg-[#3fb950] h-3 rounded-full" style={{ width: '25%' }}></div>
              </div>
              <div className="w-24 text-sm text-gray-400">Week 2-3</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-32 text-sm text-gray-400">Phase 4</div>
              <div className="flex-1 bg-[#1a1a1a] rounded-full h-3">
                <div className="bg-[#f0883e] h-3 rounded-full" style={{ width: '20%' }}></div>
              </div>
              <div className="w-24 text-sm text-gray-400">Week 3-4</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-32 text-sm text-gray-400">Phase 5</div>
              <div className="flex-1 bg-[#1a1a1a] rounded-full h-3">
                <div className="bg-[#a371f7] h-3 rounded-full" style={{ width: '30%' }}></div>
              </div>
              <div className="w-24 text-sm text-gray-400">Week 4-6</div>
            </div>
          </div>
        </div>
      </section>

      {/* Risks & Mitigations */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#60a5fa]">Risks & Mitigations</h2>
        <div className="space-y-3">
          <div className="bg-[#252525] rounded-lg p-4 flex items-start gap-4">
            <div className="text-[#f85149] text-xl">&#9888;</div>
            <div>
              <div className="text-white font-medium">node-pty Cross-Platform Compilation</div>
              <div className="text-gray-400 text-sm mt-1">Native modules need platform-specific builds.</div>
              <div className="text-[#3fb950] text-sm mt-2">&#10003; Mitigation: Use prebuild-install or build in CI for each platform.</div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4 flex items-start gap-4">
            <div className="text-[#f85149] text-xl">&#9888;</div>
            <div>
              <div className="text-white font-medium">Apple Notarization Rejections</div>
              <div className="text-gray-400 text-sm mt-1">Apple can reject notarization for undocumented reasons.</div>
              <div className="text-[#3fb950] text-sm mt-2">&#10003; Mitigation: Budget extra time, use hardened runtime, test early.</div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4 flex items-start gap-4">
            <div className="text-[#f0883e] text-xl">&#9888;</div>
            <div>
              <div className="text-white font-medium">Binary Size</div>
              <div className="text-gray-400 text-sm mt-1">Node.js + dependencies + Tauri could exceed 200MB.</div>
              <div className="text-[#3fb950] text-sm mt-2">&#10003; Mitigation: Tree-shake dependencies, use esbuild for smaller bundles.</div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4 flex items-start gap-4">
            <div className="text-[#f0883e] text-xl">&#9888;</div>
            <div>
              <div className="text-white font-medium">Claude CLI Dependency</div>
              <div className="text-gray-400 text-sm mt-1">User must have Claude CLI installed separately.</div>
              <div className="text-[#3fb950] text-sm mt-2">&#10003; Mitigation: Add setup wizard, detect CLI, provide installation guide.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative Approaches */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#60a5fa]">Alternative Approaches Considered</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#252525] rounded-lg p-4 space-y-2">
            <h4 className="text-white font-medium">Electron</h4>
            <div className="text-gray-400 text-xs">Previously used</div>
            <div className="text-gray-300 text-sm">Larger bundle (300MB+), higher memory usage. Tauri is modern, leaner alternative.</div>
            <div className="text-[#f85149] text-xs">&#10005; Not recommended</div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4 space-y-2">
            <h4 className="text-white font-medium">WebView2 (Windows)</h4>
            <div className="text-gray-400 text-xs">Windows-only</div>
            <div className="text-gray-300 text-sm">Great for Windows, but we need cross-platform. Tauri uses WebView2 on Windows anyway.</div>
            <div className="text-[#f0883e] text-xs">&#8776; Partial solution</div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4 space-y-2">
            <h4 className="text-white font-medium">Neutralinojs</h4>
            <div className="text-gray-400 text-xs">Lightweight alternative</div>
            <div className="text-gray-300 text-sm">Even smaller than Tauri, but less mature ecosystem and fewer plugins.</div>
            <div className="text-[#f0883e] text-xs">&#8776; Could work</div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#60a5fa]">Immediate Next Steps</h2>
        <div className="bg-gradient-to-r from-[#3fb950]/20 to-[#252525] rounded-lg p-6 border border-[#3fb950]/30">
          <ol className="list-decimal list-inside space-y-3 text-gray-300">
            <li><strong className="text-white">Validate sidecar approach</strong> - Create minimal Tauri + Node.js proof-of-concept (2 days)</li>
            <li><strong className="text-white">Test pkg bundling</strong> - Bundle backend with node-pty, verify it runs (1 day)</li>
            <li><strong className="text-white">Decision checkpoint</strong> - Review POC, confirm Tauri approach works before full implementation</li>
            <li><strong className="text-white">Apple Developer setup</strong> - Register account, generate certificates (can parallel with #1-2)</li>
          </ol>
        </div>
      </section>
    </div>
  );
}
