export default function DeploymentPage() {
  return (
    <div className="min-h-screen p-5">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333] mb-6">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Deployment Procedure</h1>
        <span className="text-xs text-[#6e7681]">v2.0.8</span>
      </div>

      {/* Quick Reference Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-card rounded-lg p-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-3">🧪 DEV Environment</h2>
          <div className="text-sm text-[#c9d1d9] space-y-2">
            <p><strong>App:</strong> my-jarvis-dev</p>
            <p><strong>URL:</strong> my-jarvis-dev.fly.dev</p>
            <p><strong>Purpose:</strong> Testing before production</p>
          </div>
        </div>

        <div className="bg-card rounded-lg p-5">
          <h2 className="text-[#3fb950] text-base font-semibold mb-3">🚀 PROD Environment</h2>
          <div className="text-sm text-[#c9d1d9] space-y-2">
            <p><strong>App:</strong> my-jarvis-prod</p>
            <p><strong>URL:</strong> my-jarvis-prod.fly.dev</p>
            <p><strong>Purpose:</strong> Live users</p>
          </div>
        </div>
      </div>

      {/* Deployment Steps */}
      <div className="bg-card rounded-lg p-5 mb-6">
        <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
          Deployment Steps
        </h2>
        <ol className="list-decimal pl-6 text-sm text-[#c9d1d9] space-y-3">
          <li>
            <strong>Deploy to DEV:</strong>
            <code className="block bg-[#1e1e1e] p-2 rounded mt-1 text-[#a5d6ff]">
              fly deploy --remote-only --app my-jarvis-dev
            </code>
          </li>
          <li>
            <strong>Test in DEV:</strong> Verify agent works at my-jarvis-dev.fly.dev
          </li>
          <li>
            <strong>Deploy to PROD:</strong>
            <code className="block bg-[#1e1e1e] p-2 rounded mt-1 text-[#a5d6ff]">
              fly deploy --remote-only --app my-jarvis-prod
            </code>
          </li>
          <li>
            <strong>Get deployment tag:</strong> Copy from deploy output (e.g., deployment-01KEQ...)
          </li>
          <li>
            <strong>Update Supabase:</strong> Set production_image_ref and production_version
          </li>
        </ol>
      </div>

      {/* Coming Soon */}
      <div className="bg-[#1e1e1e] border border-[#333] rounded-lg p-5 text-center">
        <p className="text-[#6e7681] text-sm">
          Full deployment procedure documentation coming soon...
        </p>
        <p className="text-[#6e7681] text-xs mt-2">
          See: docs/architecture/07-deployment.html
        </p>
      </div>
    </div>
  );
}
