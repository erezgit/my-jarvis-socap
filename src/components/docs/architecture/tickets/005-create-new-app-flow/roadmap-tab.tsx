import React from 'react';

/**
 * TK005: Create New App Flow - Complete Fix
 *
 * Goal: When we run "Create New User" from Admin Panel, the result should be:
 * 1. App provisions successfully (all 11 steps pass)
 * 2. Chat loads and works (Claude Code functional)
 * 3. Iframe shows my-jarvis-app correctly
 * 4. HMR works - edits to my-jarvis-app update instantly without blinking
 */

interface Phase {
  id: string;
  title: string;
  status: 'completed' | 'current' | 'pending';
  tasks: Array<{
    name: string;
    done: boolean;
    notes?: string;
  }>;
}

interface IterationCycle {
  version: string;
  date: string;
  issue: string;
  fix: string;
  result: string;
  files_changed: string[];
}

const BASELINE = {
  app: 'my-jarvis-erezdev',
  version: '2.0.12',
  status: 'WORKING',
  description: 'This is our golden reference. HMR works, iframe shows app, no blinking.',
  key_characteristics: [
    'Vite proxy handler converts Buffer to string (prevents HMR blinking)',
    '.claude folder exists and chat works',
    'my-jarvis-app exists with node_modules installed',
    'Vite dev server runs on port 5173',
    '/preview/* routes proxy to Vite correctly',
  ],
};

const GOAL = {
  description: 'Create New App flow produces identical working state to erezdev baseline',
  acceptance_criteria: [
    'Run "Create New User" from Admin Panel - all 11 steps succeed',
    'Navigate to app URL - WebUI loads',
    'Start new chat - Claude Code responds',
    'Click "App Preview" tab - iframe shows my-jarvis-app',
    'SSH into container and edit a file - iframe updates instantly via HMR',
    'No blinking, no full page reload - true hot module replacement',
  ],
};

const ITERATION_HISTORY: IterationCycle[] = [
  {
    version: '2.0.19',
    date: '2026-01-30',
    issue: 'HMR causes full page reload instead of hot update (blinking)',
    fix: 'Buffer-to-string conversion in vite-proxy-handler.ts - Vite sends JSON text but ws library delivers as Buffer',
    result: 'HMR blinking fixed on existing apps',
    files_changed: ['lib/claude-webui-server/vite/vite-proxy-handler.ts'],
  },
  {
    version: '2.0.20',
    date: '2026-01-30',
    issue: 'my-jarvis-app not provisioned on new apps - Vite has nothing to serve',
    fix: 'docker-entrypoint.sh auto-provisions my-jarvis-app if directory missing',
    result: 'Insufficient - checked directory existence, but empty directory was created by failed provisioning',
    files_changed: ['scripts/docker-entrypoint.sh'],
  },
  {
    version: '2.0.21',
    date: '2026-01-30',
    issue: 'Auto-provision check failed when empty directory existed',
    fix: 'Changed to check if package.json exists instead of directory; rm -rf before copying',
    result: 'my-jarvis-app now provisions correctly',
    files_changed: ['scripts/docker-entrypoint.sh'],
  },
  {
    version: '2.0.22',
    date: '2026-01-31',
    issue: '.claude folder not created - setup script timeout during npm install',
    fix: 'Moved .claude config creation to happen BEFORE npm install in setup-new-app.sh',
    result: '.claude folder now created - chat should work. But iframe still not showing app.',
    files_changed: ['scripts/setup-new-app.sh'],
  },
  {
    version: '2.0.23',
    date: '2026-01-31',
    issue: 'Vite running in production mode - NODE_ENV=production caused React Refresh to be disabled',
    fix: 'Explicitly set NODE_ENV=development when starting Vite in both docker-entrypoint.sh and setup-new-app.sh',
    result: 'PARTIAL - Iframe shows app (NODE_ENV fix works), but HMR still not working.',
    files_changed: ['scripts/docker-entrypoint.sh', 'scripts/setup-new-app.sh'],
  },
];

// Test credentials for Playwright testing
const TEST_CREDENTIALS = {
  url: 'https://my-jarvis-web-dev.vercel.app/',
  accounts: [
    { email: 'yaronapp@myjarvis.io', password: '&cX8Kx9d5L#i', status: 'HMR broken', version: '2.0.23' },
    { email: 'erezdev@myjarvis.io', password: 'e^v6BqRIXRn2', status: 'HMR working', version: '2.0.17' },
  ],
};

const CURRENT_STATE = {
  test_app: 'my-jarvis-yaronapp',
  version: '2.0.23',
  date: '2026-01-31',
  status: 'ROOT CAUSE: VITE 6 WEBSOCKET TOKEN NOT FORWARDED',
  what_works: [
    'Provisioning completes (all 11 steps)',
    'Machine env vars correct: NODE_ENV=development, DISABLE_AUTH=true (provisioning fix worked!)',
    'Vite dev server running on port 5173',
    '/preview/ endpoint returns 200 with HTML',
    'React Refresh injected into page HTML',
    'Vite client script included (/preview/@vite/client)',
    'Iframe renders the app correctly',
    'Agent responds to messages',
    'Vite DETECTS file changes (log shows: hmr update /src/pages/Home.tsx)',
    'ViteProxy WebSocket handler registered',
    'Browser WebSocket connection reaches our server',
    'voice-log.json returns 404 (not 302) - DISABLE_AUTH working',
  ],
  what_broken: [
    'HMR NOT WORKING - Proxy cannot connect to Vite internal WebSocket',
    'Missing "Connected to Vite HMR server" log - Vite rejects the connection',
    'Browser changes require full page refresh to see updates',
  ],
  ssh_investigation: [
    'VERIFIED: Machine env vars now correct after provisioning fix:',
    '  NODE_ENV=development',
    '  DISABLE_AUTH=true',
    '  ANTHROPIC_API_KEY=set',
    '',
    'Vite log: "VITE v6.4.1 ready, Local: http://localhost:5173/preview/"',
    'Vite detects changes: "[vite] (client) hmr update /src/pages/Home.tsx"',
    '',
    'Server receives WebSocket: "[ViteProxy] New WebSocket connection"',
    'But NEVER logs: "[ViteProxy] Connected to Vite HMR server"',
    'This means proxy-to-Vite connection fails silently',
  ],
  root_cause: [
    '**VITE 6.x SECURITY TOKEN REQUIREMENT**',
    '',
    'Vite 6.x introduced WebSocket authentication tokens (CVE security fix)',
    'to prevent Cross-Site WebSocket Hijacking attacks.',
    '',
    'Browser sends: wss://fly.dev:443/preview/vite-ws?token=rNy630SBqAzQ',
    'Proxy connects: ws://localhost:5173 (NO TOKEN!)',
    'Vite rejects the proxy connection because token is missing.',
    '',
    'Evidence in @vite/client script:',
    '  const wsToken = "rNy630SBqAzQ";',
    '  createConnection: () => new WebSocket(',
    '    `${socketProtocol}://${socketHost}?token=${wsToken}`,',
    '    "vite-hmr"',
    '  )',
    '',
    'Our vite-proxy-handler.ts line 59:',
    '  const viteWs = new WSWebSocket(VITE_WS_URL, "vite-hmr");',
    '  // VITE_WS_URL = ws://localhost:5173 - NO TOKEN!',
  ],
  proposed_fix: [
    '**FIX: Forward the token from browser to Vite**',
    '',
    'In vite-proxy-handler.ts handleViteWebSocket():',
    '',
    '1. Extract token from incoming request URL:',
    '   const url = new URL(request.url, "http://localhost");',
    '   const token = url.searchParams.get("token");',
    '',
    '2. Append token to Vite connection URL:',
    '   const viteUrl = token ? `${VITE_WS_URL}?token=${token}` : VITE_WS_URL;',
    '   const viteWs = new WSWebSocket(viteUrl, "vite-hmr");',
    '',
    'This forwards the browser token to Vite, authenticating the proxy.',
  ],
};

const PHASES: Phase[] = [
  {
    id: 'phase-1',
    title: 'Phase 1: Basic Provisioning',
    status: 'completed',
    tasks: [
      { name: 'Auto-provision my-jarvis-app from template', done: true, notes: 'v2.0.21' },
      { name: 'Create .claude folder early', done: true, notes: 'v2.0.22' },
      { name: 'Vite dev server starts', done: true },
      { name: '/preview/ endpoint accessible', done: true },
    ],
  },
  {
    id: 'phase-2',
    title: 'Phase 2: Iframe Rendering',
    status: 'current',
    tasks: [
      { name: 'HTML loads in iframe', done: true },
      { name: 'JavaScript files load', done: true },
      { name: 'NODE_ENV=development set', done: true, notes: 'v2.0.23' },
      { name: 'React Refresh injected', done: true, notes: 'v2.0.23' },
      { name: 'jsx-dev-runtime used', done: true, notes: 'v2.0.23' },
      { name: 'React app mounts and renders', done: false, notes: 'Need user confirmation' },
      { name: 'App content visible in iframe', done: false, notes: 'Need user confirmation' },
    ],
  },
  {
    id: 'phase-3',
    title: 'Phase 3: HMR Functionality',
    status: 'pending',
    tasks: [
      { name: 'WebSocket HMR connection established', done: false },
      { name: 'File edits trigger HMR updates', done: false },
      { name: 'Updates apply without blinking', done: false },
      { name: 'Match erezdev baseline behavior', done: false },
    ],
  },
];

const KEY_FILES = {
  provisioning: [
    {
      file: 'my-jarvis-web/lib/admin/provisioning.ts',
      purpose: '11-step Create New User orchestration',
      key_lines: 'Step 9 runs setup-new-app.sh with 60s timeout',
    },
    {
      file: 'my-jarvis-agent/scripts/setup-new-app.sh',
      purpose: 'Initialize workspace on new app',
      key_lines: 'Creates .claude, copies template, runs npm install, starts Vite',
    },
    {
      file: 'my-jarvis-agent/scripts/docker-entrypoint.sh',
      purpose: 'Container startup - auto-provisions if needed',
      key_lines: 'Checks package.json, copies template, starts Vite',
    },
  ],
  vite_proxy: [
    {
      file: 'my-jarvis-agent/lib/claude-webui-server/vite/vite-proxy-handler.ts',
      purpose: 'Proxies /preview/* to Vite, handles HMR WebSocket',
      key_lines: 'Buffer-to-string conversion on line 72-79',
    },
  ],
  template: [
    {
      file: 'my-jarvis-agent/my-jarvis-app-basic/',
      purpose: 'Template copied to /home/node/my-jarvis-app',
      key_lines: 'Basic React app with Vite, serves at /preview/',
    },
  ],
};

export const Roadmap: React.FC = () => {
  return (
    <div className="space-y-8 p-6 bg-[#1a1a1a] text-gray-200">
      {/* Header */}
      <div className="border-b border-gray-700 pb-4">
        <h1 className="text-2xl font-bold text-[#60a5fa]">TK005: Create New App Flow - Complete Fix</h1>
        <p className="text-gray-400 mt-2">Iterative debugging until Create New App produces fully working state</p>
      </div>

      {/* Goal */}
      <section className="bg-[#252525] rounded-lg p-4">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-3">Goal</h2>
        <p className="text-gray-300 mb-3">{GOAL.description}</p>
        <ul className="space-y-1">
          {GOAL.acceptance_criteria.map((criteria, i) => (
            <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
              <span className="text-gray-600">○</span>
              {criteria}
            </li>
          ))}
        </ul>
      </section>

      {/* Baseline */}
      <section className="bg-[#252525] rounded-lg p-4">
        <h2 className="text-lg font-semibold text-[#60a5fa] mb-3">Baseline: {BASELINE.app} v{BASELINE.version}</h2>
        <p className="text-[#3fb950] font-medium mb-2">{BASELINE.status}</p>
        <p className="text-gray-300 mb-3">{BASELINE.description}</p>
        <ul className="space-y-1">
          {BASELINE.key_characteristics.map((char, i) => (
            <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
              <span className="text-[#3fb950]">✓</span>
              {char}
            </li>
          ))}
        </ul>
      </section>

      {/* Current State */}
      <section className="bg-[#252525] rounded-lg p-4">
        <h2 className="text-lg font-semibold text-[#f0883e] mb-3">
          Current State: {CURRENT_STATE.test_app} v{CURRENT_STATE.version}
        </h2>
        <p className="text-yellow-500 font-medium mb-3">{CURRENT_STATE.status}</p>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-sm font-medium text-[#3fb950] mb-2">Working</h3>
            <ul className="space-y-1">
              {CURRENT_STATE.what_works.map((item, i) => (
                <li key={i} className="text-gray-400 text-xs flex items-start gap-2">
                  <span className="text-[#3fb950]">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium text-[#f85149] mb-2">Broken</h3>
            <ul className="space-y-1">
              {CURRENT_STATE.what_broken.map((item, i) => (
                <li key={i} className="text-gray-400 text-xs flex items-start gap-2">
                  <span className="text-[#f85149]">✗</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-4">
          <h3 className="text-sm font-medium text-[#a78bfa] mb-2">SSH Investigation</h3>
          <ul className="space-y-1">
            {CURRENT_STATE.ssh_investigation.map((item: string, i: number) => (
              <li key={i} className="text-gray-400 text-xs flex items-start gap-2">
                <span className="text-[#a78bfa]">•</span>
                <span className="whitespace-pre-wrap">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4">
          <h3 className="text-sm font-medium text-[#f0883e] mb-2">Root Cause</h3>
          <ul className="space-y-1">
            {CURRENT_STATE.root_cause.map((item: string, i: number) => (
              <li key={i} className="text-gray-400 text-xs flex items-start gap-2">
                <span className="text-[#f0883e]">⚡</span>
                <span className="whitespace-pre-wrap">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4">
          <h3 className="text-sm font-medium text-[#3fb950] mb-2">Proposed Fix</h3>
          <ul className="space-y-1">
            {CURRENT_STATE.proposed_fix.map((item: string, i: number) => (
              <li key={i} className="text-gray-400 text-xs flex items-start gap-2">
                <span className="text-[#3fb950]">→</span>
                <span className="whitespace-pre-wrap">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Test Credentials */}
      <section className="bg-[#252525] rounded-lg p-4">
        <h2 className="text-lg font-semibold text-[#a78bfa] mb-3">Test Credentials</h2>
        <p className="text-gray-400 text-sm mb-3">URL: <code className="text-[#60a5fa]">{TEST_CREDENTIALS.url}</code></p>
        <div className="space-y-2">
          {TEST_CREDENTIALS.accounts.map((account, i) => (
            <div key={i} className="bg-[#1a1a1a] rounded p-3">
              <div className="flex items-center justify-between mb-1">
                <code className="text-[#60a5fa] text-sm">{account.email}</code>
                <span className={`text-xs px-2 py-1 rounded ${
                  account.status === 'HMR working' ? 'bg-[#3fb950]/20 text-[#3fb950]' : 'bg-[#f85149]/20 text-[#f85149]'
                }`}>
                  {account.status}
                </span>
              </div>
              <div className="text-xs text-gray-500">
                Password: <code className="text-gray-400">{account.password}</code> | Version: {account.version}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Phases */}
      <section>
        <h2 className="text-lg font-semibold text-[#60a5fa] mb-4">Implementation Phases</h2>
        <div className="space-y-4">
          {PHASES.map((phase) => (
            <div
              key={phase.id}
              className={`bg-[#252525] rounded-lg p-4 border-l-4 ${
                phase.status === 'completed' ? 'border-[#3fb950]' :
                phase.status === 'current' ? 'border-[#f0883e]' :
                'border-gray-600'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium">{phase.title}</h3>
                <span className={`text-xs px-2 py-1 rounded ${
                  phase.status === 'completed' ? 'bg-[#3fb950]/20 text-[#3fb950]' :
                  phase.status === 'current' ? 'bg-[#f0883e]/20 text-[#f0883e]' :
                  'bg-gray-600/20 text-gray-400'
                }`}>
                  {phase.status}
                </span>
              </div>
              <ul className="space-y-1">
                {phase.tasks.map((task, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <span className={task.done ? 'text-[#3fb950]' : 'text-gray-600'}>
                      {task.done ? '✓' : '○'}
                    </span>
                    <span className={task.done ? 'text-gray-400' : 'text-gray-300'}>
                      {task.name}
                      {task.notes && <span className="text-gray-500 text-xs ml-2">({task.notes})</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Iteration History */}
      <section>
        <h2 className="text-lg font-semibold text-[#60a5fa] mb-4">Iteration History</h2>
        <div className="space-y-3">
          {ITERATION_HISTORY.map((cycle, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[#60a5fa]">v{cycle.version}</span>
                <span className="text-xs text-gray-500">{cycle.date}</span>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-[#f85149] font-medium">Issue: </span>
                  <span className="text-gray-400">{cycle.issue}</span>
                </div>
                <div>
                  <span className="text-[#3fb950] font-medium">Fix: </span>
                  <span className="text-gray-400">{cycle.fix}</span>
                </div>
                <div>
                  <span className="text-[#f0883e] font-medium">Result: </span>
                  <span className="text-gray-400">{cycle.result}</span>
                </div>
                <div className="text-xs text-gray-500">
                  Files: {cycle.files_changed.join(', ')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Files Reference */}
      <section>
        <h2 className="text-lg font-semibold text-[#60a5fa] mb-4">Key Files Reference</h2>
        <div className="space-y-4">
          {Object.entries(KEY_FILES).map(([category, files]) => (
            <div key={category} className="bg-[#252525] rounded-lg p-4">
              <h3 className="text-sm font-medium text-gray-300 mb-3 capitalize">{category.replace('_', ' ')}</h3>
              <div className="space-y-3">
                {files.map((f, i) => (
                  <div key={i} className="text-sm">
                    <code className="text-[#60a5fa] text-xs">{f.file}</code>
                    <p className="text-gray-400 text-xs mt-1">{f.purpose}</p>
                    <p className="text-gray-500 text-xs">{f.key_lines}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Iteration Cycle Process */}
      <section className="bg-[#252525] rounded-lg p-4">
        <h2 className="text-lg font-semibold text-[#60a5fa] mb-3">Iteration Cycle Process</h2>
        <ol className="space-y-2 text-sm text-gray-400">
          <li className="flex items-start gap-2">
            <span className="text-[#60a5fa] font-mono">1.</span>
            Delete yaronapp (machine, volume, database, Fly app)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#60a5fa] font-mono">2.</span>
            Run "Create New User" for yaronapp from Admin Panel
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#60a5fa] font-mono">3.</span>
            Test: Can we load the app? Chat works? Iframe shows? HMR works?
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#60a5fa] font-mono">4.</span>
            Identify what's broken, investigate root cause
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#60a5fa] font-mono">5.</span>
            Implement fix, bump version, deploy to my-jarvis-prod
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#60a5fa] font-mono">6.</span>
            Update Supabase settings
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#60a5fa] font-mono">7.</span>
            Update this ticket with results
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#60a5fa] font-mono">8.</span>
            Repeat until goal achieved
          </li>
        </ol>
      </section>
    </div>
  );
};

export default Roadmap;
