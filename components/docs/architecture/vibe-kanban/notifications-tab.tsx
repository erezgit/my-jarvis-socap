"use client";

import {
  CheckCircle2,
  XCircle,
  Bot,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import { notificationExists, notificationMissing } from "./data";

export default function NotificationsTab() {
  return (
    <div className="space-y-6">
      {/* What Exists */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">What Exists</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Current notification capabilities in the system.
        </p>

        <div className="space-y-2">
          {notificationExists.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-[#1e1e1e] rounded-lg p-3"
            >
              <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
              <span className="text-sm text-[#e6edf3]">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* What Doesn't Exist Yet */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f85149] mb-4">What Doesn&apos;t Exist Yet</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          Missing notification features that would enable better agent coordination.
        </p>

        <div className="space-y-2">
          {notificationMissing.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-[#1e1e1e] rounded-lg p-3"
            >
              <XCircle className="w-4 h-4 text-[#f85149] flex-shrink-0" />
              <span className="text-sm text-[#e6edf3]">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Notification Architecture Suggestion */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Suggested Architecture</h2>
        <div className="flex items-center justify-center gap-4">
          <div className="bg-[#252525] rounded-lg p-3 text-center">
            <Bot className="w-5 h-5 text-[#6e7681] mx-auto mb-1" />
            <span className="text-xs text-[#6e7681]">Agent A</span>
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#f0883e]/10 rounded-lg p-3 text-center">
            <MessageSquare className="w-5 h-5 text-[#f0883e] mx-auto mb-1" />
            <span className="text-xs text-[#f0883e]">Event Bus</span>
          </div>
          <ArrowRight className="w-4 h-4 text-[#6e7681]" />
          <div className="bg-[#252525] rounded-lg p-3 text-center">
            <Bot className="w-5 h-5 text-[#6e7681] mx-auto mb-1" />
            <span className="text-xs text-[#6e7681]">Agent B</span>
          </div>
        </div>
      </section>
    </div>
  );
}
