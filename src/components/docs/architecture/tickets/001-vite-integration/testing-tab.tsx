"use client";

import { TestTube, CheckCircle2, Circle, AlertTriangle, Key, Globe, Bug, XCircle } from "lucide-react";

// Investigation Findings - Jan 30, 2026
const investigationFindings = {
  date: "January 30, 2026",
  summary: "HMR WebSocket WORKING! All issues fixed - agent edits now trigger instant iframe updates.",
  issues: [
    {
      title: "WebSocket Message Type Mismatch (FIXED)",
      severity: "fixed" as const,
      description: "Browser received '[object Blob]' error instead of HMR JSON. Vite sends TEXT messages but proxy was sending BINARY.",
      rootCause: "Node.js ws library receives messages as Buffer. When sent directly via clientWs.send(data), WebSocket treats Buffer as binary frame. Browser receives binary as Blob, can't JSON.parse it.",
      solutions: ["Check isBinary param in ws 'message' event, convert Buffer to string for text messages: data.toString()"]
    },
    {
      title: "Vite WebSocket Proxy URL Mismatch (FIXED)",
      severity: "fixed" as const,
      description: "Proxy was connecting to ws://localhost:5173 but Vite's HMR endpoint is at ws://localhost:5173/preview/vite-ws due to base: '/preview/' config.",
      rootCause: "Vite is configured with base: '/preview/' on Fly.io, which means ALL paths including HMR WebSocket must use the /preview prefix.",
      solutions: ["Fixed VITE_WS_URL in vite-proxy-handler.ts:11 to include /preview/vite-ws path"]
    },
    {
      title: "WebSocket Path Handler (FIXED)",
      severity: "fixed" as const,
      description: "Vite proxy handler now accepts connections on both /vite-ws and /preview/vite-ws paths.",
      rootCause: "Vite's base: '/preview/' config prepends base to HMR path on client side.",
      solutions: ["Added path matching for both paths in vite-proxy-handler.ts:37"]
    },
    {
      title: "Socket Destruction Blocking Vite Handler (FIXED)",
      severity: "fixed" as const,
      description: "Terminal handler was calling socket.destroy() for non-terminal WebSocket connections, preventing Vite handler from receiving them.",
      rootCause: "HTTP 'upgrade' event handlers fire in registration order. Terminal was destroying before Vite could process.",
      solutions: ["Removed socket.destroy() call in terminal-handler-http.ts:39-41"]
    }
  ]
};

// Dev environment credentials for testing
const devCredentials = {
  url: "https://my-jarvis-web-dev.vercel.app/login",
  email: "erezdev@myjarvis.io",
  password: "e^v6BqRIXRn2",
};

interface TestCase {
  name: string;
  steps: string[];
  expected: string;
  status: "passed" | "failed" | "pending";
}

const testCases: TestCase[] = [
  {
    name: "Vite server starts on Fly.io",
    steps: [
      "SSH into Fly.io machine",
      "Check process list for Vite",
      "Curl localhost:5173",
    ],
    expected: "Vite dev server responds with 200 OK",
    status: "pending",
  },
  {
    name: "Proxy routes WebSocket correctly",
    steps: [
      "Open browser DevTools → Network → WS",
      "Navigate to app preview",
      "Check for vite-hmr WebSocket connection",
    ],
    expected: "WebSocket connects to /vite-ws with vite-hmr protocol",
    status: "pending",
  },
  {
    name: "Static files load through proxy",
    steps: [
      "Navigate to app preview in browser",
      "Check Network tab for JS/CSS requests",
      "Verify requests go to /preview/* paths",
    ],
    expected: "All assets load successfully with 200 status",
    status: "pending",
  },
  {
    name: "HMR updates work",
    steps: [
      "Open app preview in browser",
      "Edit a React component file on the agent",
      "Observe the iframe",
    ],
    expected: "Component updates in < 100ms without page refresh",
    status: "passed",
  },
  {
    name: "App preview toggle works",
    steps: [
      "Click 'App' toggle in preview panel",
      "Verify iframe loads my-jarvis-app",
      "Click 'File' toggle to return to file preview",
    ],
    expected: "Smooth transition between file and app views",
    status: "pending",
  },
  {
    name: "Works after machine wake",
    steps: [
      "Let Fly.io machine auto-stop (5 min idle)",
      "Navigate to app in browser",
      "Wait for machine wake",
    ],
    expected: "App preview loads within 10 seconds of wake",
    status: "pending",
  },
  {
    name: "Error boundary handles Vite errors",
    steps: [
      "Stop Vite server manually",
      "Try to load app preview",
    ],
    expected: "Friendly error message, not broken iframe",
    status: "pending",
  },
  {
    name: "Mobile viewport works",
    steps: [
      "Open app preview on mobile device or responsive mode",
      "Verify layout adapts",
    ],
    expected: "my-jarvis-app renders correctly at mobile widths",
    status: "pending",
  },
];

function getStatusIcon(status: TestCase["status"]) {
  switch (status) {
    case "passed":
      return <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />;
    case "failed":
      return <AlertTriangle className="w-4 h-4 text-[#f85149]" />;
    default:
      return <Circle className="w-4 h-4 text-[#6e7681]" />;
  }
}

export default function TestingTab() {
  const passedCount = testCases.filter((t) => t.status === "passed").length;
  const totalCount = testCases.length;

  return (
    <div className="space-y-6">
      {/* Test Summary */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <TestTube className="w-5 h-5 text-[#a78bfa]" />
            <h2 className="text-lg font-semibold text-[#e6edf3]">Test Summary</h2>
          </div>
          <span className="text-sm text-[#6e7681]">
            {passedCount} / {totalCount} passed
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex-1 h-2 bg-[#252525] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#3fb950]"
              style={{ width: `${(passedCount / totalCount) * 100}%` }}
            />
          </div>
          <span className="text-sm text-[#6e7681]">
            {Math.round((passedCount / totalCount) * 100)}%
          </span>
        </div>
      </section>

      {/* Investigation Findings */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Bug className="w-5 h-5 text-[#f85149]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Investigation Findings</h2>
          <span className="text-xs text-[#6e7681] ml-auto">{investigationFindings.date}</span>
        </div>

        <div className="bg-[#252525] rounded-lg p-4 mb-4">
          <div className="text-sm text-[#e6edf3] font-medium mb-1">Summary</div>
          <div className="text-sm text-[#8b949e]">{investigationFindings.summary}</div>
        </div>

        <div className="space-y-4">
          {investigationFindings.issues.map((issue, i) => (
            <div
              key={i}
              className={`bg-[#252525] rounded-lg p-4 border-l-4 ${
                issue.severity === "high"
                  ? "border-[#f85149]"
                  : issue.severity === "fixed"
                  ? "border-[#3fb950]"
                  : "border-[#f59e0b]"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                {issue.severity === "fixed" ? (
                  <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
                ) : (
                  <XCircle className="w-4 h-4 text-[#f85149]" />
                )}
                <span className="text-sm font-medium text-[#e6edf3]">{issue.title}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded ml-auto ${
                    issue.severity === "high"
                      ? "bg-[#f85149]/20 text-[#f85149]"
                      : issue.severity === "fixed"
                      ? "bg-[#3fb950]/20 text-[#3fb950]"
                      : "bg-[#f59e0b]/20 text-[#f59e0b]"
                  }`}
                >
                  {issue.severity}
                </span>
              </div>
              <div className="text-xs text-[#8b949e] mb-2">{issue.description}</div>
              <div className="text-xs text-[#6e7681] mb-2">
                <span className="text-[#f59e0b]">Root Cause:</span> {issue.rootCause}
              </div>
              <div className="text-xs">
                <span className="text-[#3fb950]">Solutions:</span>
                <ul className="mt-1 space-y-1 text-[#8b949e]">
                  {issue.solutions.map((sol, j) => (
                    <li key={j}>• {sol}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dev Environment Credentials */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Key className="w-5 h-5 text-[#f59e0b]" />
          <h2 className="text-lg font-semibold text-[#e6edf3]">Dev Environment</h2>
        </div>

        <div className="bg-[#252525] rounded-lg p-4 space-y-3">
          <div className="flex items-center gap-3">
            <Globe className="w-4 h-4 text-[#58a6ff]" />
            <a
              href={devCredentials.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#58a6ff] hover:underline font-mono"
            >
              {devCredentials.url}
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-[#6e7681] mb-1">Email</div>
              <code className="text-sm text-[#e6edf3] font-mono">{devCredentials.email}</code>
            </div>
            <div>
              <div className="text-xs text-[#6e7681] mb-1">Password</div>
              <code className="text-sm text-[#e6edf3] font-mono">{devCredentials.password}</code>
            </div>
          </div>
        </div>
      </section>

      {/* Test Cases */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Test Cases</h2>

        <div className="space-y-4">
          {testCases.map((test, i) => (
            <div
              key={i}
              className={`bg-[#252525] rounded-lg p-4 border-l-4 ${
                test.status === "passed"
                  ? "border-[#3fb950]"
                  : test.status === "failed"
                  ? "border-[#f85149]"
                  : "border-[#333]"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {getStatusIcon(test.status)}
                  <span className="text-sm font-medium text-[#e6edf3]">{test.name}</span>
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded ${
                    test.status === "passed"
                      ? "bg-[#3fb950]/20 text-[#3fb950]"
                      : test.status === "failed"
                      ? "bg-[#f85149]/20 text-[#f85149]"
                      : "bg-[#333] text-[#6e7681]"
                  }`}
                >
                  {test.status}
                </span>
              </div>

              <div className="mb-3">
                <div className="text-xs text-[#6e7681] mb-1">Steps:</div>
                <ol className="text-xs text-[#8b949e] list-decimal list-inside space-y-1">
                  {test.steps.map((step, j) => (
                    <li key={j}>{step}</li>
                  ))}
                </ol>
              </div>

              <div>
                <div className="text-xs text-[#6e7681] mb-1">Expected:</div>
                <div className="text-xs text-[#8b949e]">{test.expected}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testing Commands */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Useful Commands</h2>

        <div className="space-y-3">
          {[
            {
              cmd: "fly ssh console -a my-jarvis-dev",
              desc: "SSH into Fly.io machine",
            },
            {
              cmd: "ps aux | grep vite",
              desc: "Check if Vite is running",
            },
            {
              cmd: "curl http://localhost:5173",
              desc: "Test Vite server directly",
            },
            {
              cmd: "curl http://localhost:10000/preview/",
              desc: "Test proxy route",
            },
            {
              cmd: "fly logs -a my-jarvis-dev",
              desc: "View server logs",
            },
          ].map((item, i) => (
            <div key={i} className="bg-[#252525] rounded-lg p-3">
              <code className="text-sm text-[#58a6ff] font-mono">{item.cmd}</code>
              <div className="text-xs text-[#6e7681] mt-1">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
