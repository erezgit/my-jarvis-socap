"use client";

import { Monitor, Smartphone, FolderTree, FileText, MessageSquare } from "lucide-react";

export default function ResponsiveTab() {
  return (
    <div className="space-y-6">
      {/* Breakpoint Management */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Breakpoint Management</h2>
        <p className="text-sm text-[#6e7681] mb-4">
          Mobile-first approach with single breakpoint at 1024px
        </p>

        <div className="space-y-3">
          <div className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4">
            <div className="w-24 text-sm font-medium text-[#3fb950]">Mobile</div>
            <div className="flex-1 bg-[#252525] rounded-full h-3 relative overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-[#3fb950]/50"
                style={{ width: "50%" }}
              />
            </div>
            <div className="text-xs text-[#6e7681] w-32 text-right">0px - 1023px</div>
            <div className="text-xs px-2 py-1 rounded bg-[#3fb950]/20 text-[#3fb950]">
              MobileLayout
            </div>
          </div>
          <div className="flex items-center gap-4 bg-[#1e1e1e] rounded-lg p-4">
            <div className="w-24 text-sm font-medium text-[#a78bfa]">Desktop</div>
            <div className="flex-1 bg-[#252525] rounded-full h-3 relative overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-[#a78bfa]/50"
                style={{ width: "100%" }}
              />
            </div>
            <div className="text-xs text-[#6e7681] w-32 text-right">1024px+</div>
            <div className="text-xs px-2 py-1 rounded bg-[#a78bfa]/20 text-[#a78bfa]">
              DesktopLayout
            </div>
          </div>
        </div>
      </section>

      {/* Layout Adaptation */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-6">Layout Adaptation Strategy</h2>

        <div className="grid grid-cols-2 gap-6">
          {/* Desktop */}
          <div className="bg-[#a78bfa]/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-4">
              <Monitor className="w-5 h-5 text-[#a78bfa]" />
              <h3 className="text-sm font-bold text-[#a78bfa]">Desktop Three-Panel</h3>
            </div>
            <div className="bg-[#1e1e1e] rounded-lg p-3 mb-3">
              <div className="flex gap-2 h-24">
                <div className="w-12 bg-[#a78bfa]/30 rounded flex items-center justify-center">
                  <FolderTree className="w-4 h-4 text-[#a78bfa]" />
                </div>
                <div className="flex-1 bg-[#252525] rounded flex items-center justify-center">
                  <FileText className="w-4 h-4 text-[#6e7681]" />
                </div>
                <div className="w-16 bg-[#a78bfa]/20 rounded flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-[#a78bfa]" />
                </div>
              </div>
            </div>
            <div className="space-y-1 text-xs text-[#8b949e]">
              <div>- react-resizable-panels library</div>
              <div>- User preference persistence</div>
              <div>- Independent scroll areas</div>
              <div>- Keyboard shortcuts enabled</div>
            </div>
          </div>

          {/* Mobile */}
          <div className="bg-[#3fb950]/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-4">
              <Smartphone className="w-5 h-5 text-[#3fb950]" />
              <h3 className="text-sm font-bold text-[#3fb950]">Mobile Tabbed Interface</h3>
            </div>
            <div className="bg-[#1e1e1e] rounded-lg p-3 mb-3">
              <div className="flex flex-col gap-2 h-24">
                <div className="h-6 bg-[#3fb950]/30 rounded flex items-center justify-center gap-4">
                  <span className="text-xs text-[#3fb950]">Files</span>
                  <span className="text-xs text-[#6e7681]">Preview</span>
                  <span className="text-xs text-[#6e7681]">Chat</span>
                </div>
                <div className="flex-1 bg-[#252525] rounded" />
                <div className="h-8 bg-[#3fb950]/20 rounded" />
              </div>
            </div>
            <div className="space-y-1 text-xs text-[#8b949e]">
              <div>- h-dvh for browser chrome handling</div>
              <div>- MobileScrollLock component</div>
              <div>- Touch gesture navigation</div>
              <div>- Bottom navigation bar</div>
            </div>
          </div>
        </div>
      </section>

      {/* Component Reuse */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Component Reuse Strategy</h2>
        <div className="bg-[#252525] rounded-lg p-4">
          <p className="text-sm text-[#8b949e] mb-4">
            Presentation/container separation maximizes component reuse between layouts:
          </p>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[#1e1e1e] rounded-lg p-3 border-t-2 border-[#58a6ff]">
              <span className="text-xs font-mono text-[#58a6ff]">ChatPage</span>
              <p className="text-xs text-[#6e7681] mt-1">
                Single instance shared between layouts
              </p>
            </div>
            <div className="bg-[#1e1e1e] rounded-lg p-3 border-t-2 border-[#3fb950]">
              <span className="text-xs font-mono text-[#3fb950]">FileTree</span>
              <p className="text-xs text-[#6e7681] mt-1">
                Identical functionality, different container
              </p>
            </div>
            <div className="bg-[#1e1e1e] rounded-lg p-3 border-t-2 border-[#a78bfa]">
              <span className="text-xs font-mono text-[#a78bfa]">FilePreview</span>
              <p className="text-xs text-[#6e7681] mt-1">
                Consistent rendering regardless of layout
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
