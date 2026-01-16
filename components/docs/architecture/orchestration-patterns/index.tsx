"use client";

import { useState } from "react";
import {
  Workflow,
  Boxes,
  Globe,
  Server,
  Lightbulb,
} from "lucide-react";

import OurWorkflowTab from "./our-workflow-tab";
import DesignsTab from "./designs-tab";
import IndustryTab from "./industry-tab";
import InfrastructureTab from "./infrastructure-tab";
import RecommendationsTab from "./recommendations-tab";

type ViewId =
  | "our-workflow"
  | "designs"
  | "industry"
  | "infrastructure"
  | "recommendations";

export default function OrchestrationPatterns() {
  const [activeView, setActiveView] = useState<ViewId>("our-workflow");

  const views = [
    { id: "our-workflow" as ViewId, label: "Our Workflow", icon: Workflow },
    { id: "designs" as ViewId, label: "Designs", icon: Boxes },
    { id: "industry" as ViewId, label: "Industry", icon: Globe },
    { id: "infrastructure" as ViewId, label: "Infrastructure", icon: Server },
    { id: "recommendations" as ViewId, label: "Recommendations", icon: Lightbulb },
  ];

  const renderTab = () => {
    switch (activeView) {
      case "our-workflow":
        return <OurWorkflowTab />;
      case "designs":
        return <DesignsTab />;
      case "industry":
        return <IndustryTab />;
      case "infrastructure":
        return <InfrastructureTab />;
      case "recommendations":
        return <RecommendationsTab />;
      default:
        return <OurWorkflowTab />;
    }
  };

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#a78bfa]/20 text-[#a78bfa]">
              <Workflow className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#e6edf3]">Orchestration Patterns</h1>
              <p className="text-sm text-[#6e7681]">Multi-agent workflow architectures and coordination strategies</p>
            </div>
          </div>
          <div className="text-xs text-[#6e7681] bg-[#1e1e1e] px-3 py-1.5 rounded-full">
            Research + Architecture
          </div>
        </div>

        {/* Core Philosophy Banner */}
        <div className="bg-[#a78bfa]/10 rounded-xl p-4 text-center">
          <p className="text-lg text-[#a78bfa] italic font-medium">
            &quot;Start simple with parallel features, evolve to hybrid orchestration as needed&quot;
          </p>
        </div>

        {/* View Selector */}
        <div className="flex flex-wrap gap-2 bg-[#1a1a1a] p-1 rounded-lg w-fit">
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

        {/* Tab Content */}
        {renderTab()}
      </div>
    </div>
  );
}
