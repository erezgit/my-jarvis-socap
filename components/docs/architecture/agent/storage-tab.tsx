"use client";

import { FolderOpen, Folder, Key } from "lucide-react";

const permissionCode = `# Docker entrypoint permission fixing
if [ -d "/home/node" ] && [ "$(stat -c '%u' /home/node)" = "0" ]; then
    chown -R node:node /home/node
fi

# Drop privileges and execute as node user
exec gosu node "$@"`;

export default function StorageTab() {
  return (
    <div className="space-y-6">
      {/* Volume Mounting Strategy */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#79c0ff] mb-4">Volume Mounting Strategy</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Direct volume mounting during machine creation for seamless persistence.
          Mount Point: <code className="text-[#79c0ff] bg-[#252525] px-1 rounded">/home/node</code> (workspace root)
        </p>

        <div className="grid grid-cols-3 gap-4">
          {[
            { path: "/home/node/workspace", desc: "User project files and code", icon: FolderOpen, color: "#79c0ff" },
            { path: "/home/node/projects/", desc: "Project directories", icon: Folder, color: "#3fb950" },
            { path: "/home/node/.ssh/", desc: "SSH keys and configuration", icon: Key, color: "#a78bfa" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.path} className="bg-[#1e1e1e] rounded-lg p-4 border-l-2" style={{ borderColor: item.color }}>
                <Icon className="w-6 h-6 mb-3" style={{ color: item.color }} />
                <code className="text-xs font-mono" style={{ color: item.color }}>{item.path}</code>
                <p className="text-xs text-[#6e7681] mt-2">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Workspace Organization */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Workspace Organization</h2>

        <div className="bg-[#1e1e1e] rounded-lg p-4">
          <pre className="text-xs font-mono overflow-x-auto">
            <span className="text-[#f0883e]">/home/node/</span>                    <span className="text-[#6e7681]"># Workspace root (volume-mounted)</span>{"\n"}
            <span className="text-[#6e7681]">├──</span> <span className="text-[#79c0ff]">.claude.json</span>              <span className="text-[#6e7681]"># Claude CLI configuration</span>{"\n"}
            <span className="text-[#6e7681]">├──</span> <span className="text-[#3fb950]">projects/</span>                 <span className="text-[#6e7681]"># User project directories</span>{"\n"}
            <span className="text-[#6e7681]">├──</span> <span className="text-[#a78bfa]">.ssh/</span>                     <span className="text-[#6e7681]"># SSH keys and configuration</span>{"\n"}
            <span className="text-[#6e7681]">└──</span> <span className="text-[#58a6ff]">workspace/</span>                <span className="text-[#6e7681]"># Active development files</span>
          </pre>
        </div>
      </section>

      {/* Permission Management */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Permission Management</h2>
        <p className="text-sm text-[#8b949e] mb-4">
          Security Model: Container runs as non-root user (<code className="text-[#3fb950]">node:1000</code>)
          <br />
          Location: <code className="text-[#3fb950] bg-[#252525] px-1 rounded">/scripts/docker-entrypoint.sh</code>
        </p>

        <div className="bg-[#252525] rounded-lg p-4">
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {permissionCode}
          </pre>
        </div>
      </section>
    </div>
  );
}
