"use client";

export default function Dashboard() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Dashboard</h1>
        <span className="text-xs text-[#6e7681]">Updated: Jan 12, 2026</span>
      </div>

      {/* 3x2 Grid */}
      <div className="p-5 h-[calc(100vh-65px)]">
        <div className="grid grid-cols-3 grid-rows-2 gap-[1px] h-full bg-[#333]">
          {/* Row 1, Col 1 */}
          <div className="bg-background p-4">
            <div className="text-xs uppercase tracking-wider text-[#6e7681] mb-3">Cell 1</div>
          </div>

          {/* Row 1, Col 2 */}
          <div className="bg-background p-4">
            <div className="text-xs uppercase tracking-wider text-[#6e7681] mb-3">Cell 2</div>
          </div>

          {/* Row 1, Col 3 */}
          <div className="bg-background p-4">
            <div className="text-xs uppercase tracking-wider text-[#6e7681] mb-3">Cell 3</div>
          </div>

          {/* Row 2, Col 1 */}
          <div className="bg-background p-4">
            <div className="text-xs uppercase tracking-wider text-[#6e7681] mb-3">Cell 4</div>
          </div>

          {/* Row 2, Col 2 */}
          <div className="bg-background p-4">
            <div className="text-xs uppercase tracking-wider text-[#6e7681] mb-3">Cell 5</div>
          </div>

          {/* Row 2, Col 3 */}
          <div className="bg-background p-4">
            <div className="text-xs uppercase tracking-wider text-[#6e7681] mb-3">Cell 6</div>
          </div>
        </div>
      </div>
    </div>
  );
}
