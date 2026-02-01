import { useState } from "react";
import {
  Megaphone,
  Sparkles,
  Target,
  Share2,
} from "lucide-react";
import OverviewTab from "./overview-tab";
import PositioningTab from "./positioning-tab";
import ChannelsTab from "./channels-tab";

type ViewId = "overview" | "positioning" | "channels";

export default function MarketingHub() {
  const [activeView, setActiveView] = useState<ViewId>("overview");

  const views = [
    { id: "overview" as ViewId, label: "Brand & Vision", icon: Sparkles },
    { id: "positioning" as ViewId, label: "Positioning", icon: Target },
    { id: "channels" as ViewId, label: "Channels & Content", icon: Share2 },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "overview": return <OverviewTab />;
      case "positioning": return <PositioningTab />;
      case "channels": return <ChannelsTab />;
      default: return <OverviewTab />;
    }
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#a855f7]/20 text-[#a855f7]">
              <Megaphone className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Marketing Hub</h1>
              <p className="text-sm text-[#6e7681]">Brand, Positioning & Growth Strategy</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Getting Started
          </div>
        </div>

        {/* Philosophy Banner */}
        <div className="bg-[#3fb950]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#3fb950] italic font-medium">
            &quot;We already made $400 - now let&apos;s scale the consulting service while building the product.&quot;
          </p>
        </div>

        {/* View Selector */}
        <div className="flex gap-2 bg-[#1a1a1a] p-1 rounded-lg w-fit flex-wrap">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeView === view.id
                    ? "bg-[#252525] text-[#e6edf3]"
                    : "text-[#6e7681] hover:text-[#e6edf3]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {view.label}
              </button>
            );
          })}
        </div>

        {renderTab()}
      </div>
    </div>
  );
}
