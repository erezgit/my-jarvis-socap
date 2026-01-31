"use client";

import { CheckCircle2, FileCode, Folder, Package, Settings, Shield, Palette } from "lucide-react";

interface Requirement {
  name: string;
  description: string;
  required: boolean;
}

const templateRequirements: Requirement[] = [
  { name: "vite.config.ts with Fly HMR", required: true, description: "base: '/preview/', hmr path config for WebSocket proxy" },
  { name: "React Router SPA", required: true, description: "BrowserRouter with basename from BASE_URL" },
  { name: "ErrorBoundary", required: true, description: "Catches agent code errors gracefully" },
  { name: "Tailwind CSS", required: true, description: "Consistent styling with utility classes" },
  { name: "react-ai-orb", required: true, description: "Jarvis identity - the animated orb" },
  { name: "Mobile responsive", required: true, description: "Works on all device sizes" },
  { name: "Light theme default", required: true, description: "User-facing apps use light theme" },
];

const optionalFeatures: Requirement[] = [
  { name: "VoicePlayer", required: false, description: "Floating audio player for Jarvis voice" },
  { name: "JarvisPresence", required: false, description: "Orb state control component" },
  { name: "Additional pages", required: false, description: "Getting Started, Features, etc." },
];

export default function TemplateTab() {
  return (
    <div className="space-y-6">
      {/* Overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <FileCode className="w-5 h-5 text-[#58a6ff]" />
          Template Standard
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          my-jarvis-app-basic is the template provisioned for new users. It must meet these standards
          to work correctly with Vite HMR on Fly.io.
        </p>
        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#333]">
          <div className="text-xs text-[#6e7681] mb-2">Template Location</div>
          <code className="text-sm text-[#58a6ff]">my-jarvis-app-store/my-jarvis-app-basic/</code>
          <div className="text-xs text-[#6e7681] mt-3 mb-2">Deployed To</div>
          <code className="text-sm text-[#58a6ff]">my-jarvis-agent/my-jarvis-app-basic/</code>
        </div>
      </section>

      {/* Required Standards */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#3fb950]" />
          Required Standards
        </h2>
        <div className="space-y-3">
          {templateRequirements.map((req) => (
            <div key={req.name} className="flex items-start gap-3 p-3 bg-[#0d1117] rounded-lg border border-[#333]">
              <CheckCircle2 className="w-5 h-5 text-[#3fb950] mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-sm font-medium text-[#e6edf3]">{req.name}</div>
                <div className="text-xs text-[#6e7681]">{req.description}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* File Structure */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Folder className="w-5 h-5 text-[#f0883e]" />
          Required File Structure
        </h2>
        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#333] font-mono text-sm">
          <div className="text-[#8b949e]">src/</div>
          <div className="ml-4 text-[#e6edf3]">├── App.tsx <span className="text-[#6e7681]"># Routes + layout</span></div>
          <div className="ml-4 text-[#e6edf3]">├── main.tsx <span className="text-[#6e7681]"># Entry with ErrorBoundary</span></div>
          <div className="ml-4 text-[#e6edf3]">├── ErrorBoundary.tsx <span className="text-[#6e7681]"># Catches crashes</span></div>
          <div className="ml-4 text-[#e6edf3]">├── index.css <span className="text-[#6e7681]"># Tailwind + theme</span></div>
          <div className="ml-4 text-[#8b949e]">├── pages/</div>
          <div className="ml-4 text-[#8b949e]">├── components/</div>
          <div className="ml-4 text-[#8b949e]">├── contexts/</div>
          <div className="ml-4 text-[#8b949e]">└── lib/</div>
        </div>
      </section>

      {/* Critical Vite Config */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#a78bfa]" />
          Critical: vite.config.ts
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          This configuration enables HMR to work through our WebSocket proxy on Fly.io.
        </p>
        <div className="bg-[#0d1117] rounded-lg p-4 border border-[#333] font-mono text-xs overflow-x-auto">
          <pre className="text-[#c9d1d9]">{`const isFlydeploy = process.env.FLY_APP_NAME !== undefined

export default defineConfig({
  plugins: [react()],
  base: isFlydeploy ? '/preview/' : '/',
  server: {
    port: isFlydeploy ? 5173 : 3200,
    host: '0.0.0.0',
    hmr: isFlydeploy ? {
      clientPort: 443,
      path: '/vite-ws',
    } : undefined,
  },
})`}</pre>
        </div>
        <div className="mt-4 p-3 bg-[#f0883e]/10 border border-[#f0883e]/30 rounded-lg">
          <div className="text-sm text-[#f0883e] font-medium">Why This Matters</div>
          <div className="text-xs text-[#8b949e] mt-1">
            Without this config, HMR WebSocket connections fail. The base path must match what our
            vite-proxy-handler.ts expects (/preview/vite-ws).
          </div>
        </div>
      </section>

      {/* Optional Features */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Package className="w-5 h-5 text-[#d2a8ff]" />
          Optional Features
        </h2>
        <div className="space-y-3">
          {optionalFeatures.map((feat) => (
            <div key={feat.name} className="flex items-start gap-3 p-3 bg-[#0d1117] rounded-lg border border-[#333]">
              <div className="w-5 h-5 rounded-full border-2 border-[#6e7681] mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-sm font-medium text-[#e6edf3]">{feat.name}</div>
                <div className="text-xs text-[#6e7681]">{feat.description}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Theme */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Palette className="w-5 h-5 text-[#79c0ff]" />
          Light Theme Colors
        </h2>
        <p className="text-sm text-[#8b949e] mb-4">
          User-facing templates use light theme. These are defined in index.css.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="p-3 rounded-lg border border-[#333]">
            <div className="w-full h-8 rounded bg-[#e8ecf1] mb-2" />
            <div className="text-xs text-[#6e7681]">Background</div>
            <div className="text-xs text-[#e6edf3] font-mono">#e8ecf1</div>
          </div>
          <div className="p-3 rounded-lg border border-[#333]">
            <div className="w-full h-8 rounded bg-white mb-2 border border-[#d5dce5]" />
            <div className="text-xs text-[#6e7681]">Card</div>
            <div className="text-xs text-[#e6edf3] font-mono">#ffffff</div>
          </div>
          <div className="p-3 rounded-lg border border-[#333]">
            <div className="w-full h-8 rounded bg-[#1a1a1a] mb-2" />
            <div className="text-xs text-[#6e7681]">Text</div>
            <div className="text-xs text-[#e6edf3] font-mono">#1a1a1a</div>
          </div>
          <div className="p-3 rounded-lg border border-[#333]">
            <div className="w-full h-8 rounded bg-[#8a9db0] mb-2" />
            <div className="text-xs text-[#6e7681]">Accent</div>
            <div className="text-xs text-[#e6edf3] font-mono">#8a9db0</div>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Update Workflow</h2>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#58a6ff]/20 text-[#58a6ff] flex items-center justify-center text-xs">1</span>
            <span className="text-[#e6edf3]">Edit template in <code className="text-[#58a6ff]">my-jarvis-app-store/my-jarvis-app-basic/</code></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#58a6ff]/20 text-[#58a6ff] flex items-center justify-center text-xs">2</span>
            <span className="text-[#e6edf3]">Test locally on port 3400</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#58a6ff]/20 text-[#58a6ff] flex items-center justify-center text-xs">3</span>
            <span className="text-[#e6edf3]">Copy to <code className="text-[#58a6ff]">my-jarvis-agent/my-jarvis-app-basic/</code></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#58a6ff]/20 text-[#58a6ff] flex items-center justify-center text-xs">4</span>
            <span className="text-[#e6edf3]">Deploy agent: <code className="text-[#58a6ff]">fly deploy --app my-jarvis-prod</code></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#58a6ff]/20 text-[#58a6ff] flex items-center justify-center text-xs">5</span>
            <span className="text-[#e6edf3]">Test new user provisioning</span>
          </div>
        </div>
      </section>
    </div>
  );
}
