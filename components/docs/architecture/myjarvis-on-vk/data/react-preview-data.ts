// React preview implementation - the proven pattern from Lovable/Adorable

export const implementationSteps = [
  {
    step: 1,
    title: "Run Vite on Sandbox",
    description: "Spawn cloud sandbox (Fly.io, Beam, etc.) with Node.js and run Vite dev server",
    codeExample: `// From lovable-clone (Beam)
sandbox = Sandbox(name="app", cpu=1, memory=1024, image=image).create()
sandbox.process.exec("sh", "-c", "npm run dev -- --host :: --port 3000")

// From Adorable (Freestyle)
const { mcpEphemeralUrl, fs } = await freestyle.requestDevServer({
  repoId: repo.repoId,
});`,
  },
  {
    step: 2,
    title: "Expose Port → Get URL",
    description: "Map internal port 3000 to a public URL for iframe embedding",
    codeExample: `// From lovable-clone
url = sandbox.expose_port(3000)
// Returns: https://sandbox-xyz.beam.cloud

// Fly.io equivalent
// fly proxy 3000:3000 → gets https://app-name.fly.dev`,
  },
  {
    step: 3,
    title: "Embed in iframe",
    description: "Frontend displays the live app in an iframe with the sandbox URL",
    codeExample: `// In your React frontend
<iframe
  src={sandboxUrl}  // e.g., "https://sandbox-xyz.beam.cloud"
  className="w-full h-full border-0"
  title="Live Preview"
/>`,
  },
  {
    step: 4,
    title: "Agent Edits → HMR Updates",
    description: "Agent writes files to sandbox, Vite auto-detects changes, HMR updates iframe instantly",
    codeExample: `// From lovable-clone edit_code function
for sandbox_path, content in code_map.items():
    sandbox.fs.upload_file(temp_file.name, sandbox_path)
// Vite HMR detects the file change → <100ms reload in iframe

// This is the magic: no build step, no refresh needed
// Agent writes file → User sees change instantly`,
  },
];

export const keyInsights = {
  whyThisWorks: [
    "Vite HMR is instant (<100ms) - no waiting for rebuilds",
    "Sandbox isolates each user's environment completely",
    "Agent just writes files - no complex browser automation needed",
    "Same pattern used by Lovable, Bolt, and other AI code tools",
  ],
  flyIoAdvantage: [
    "We already have Fly.io infrastructure for my-jarvis-agent",
    "fly machines run command spawns isolated VMs on demand",
    "Volume mounts persist user workspace between sessions",
    "Built-in HTTPS with automatic TLS certificates",
  ],
  nextSteps: [
    "Create sandbox spawning endpoint in my-jarvis-agent",
    "Add iframe preview component to my-jarvis-web",
    "Wire up agent file writes to sandbox filesystem",
    "Test HMR latency with real agent edits",
  ],
};
