import{c as m,j as e,M as p,F as h,Z as d,R as f,C as i,d as u,b,S as g}from"./index-BEYXwrxZ.js";import{E as x}from"./eye-SSAfFgZs.js";import{A as l}from"./arrow-right-DNzKwGvp.js";import{C as o}from"./circle-DbOjjY-1.js";/**
 * @license lucide-react v0.539.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=[["path",{d:"M10 10.5 8 13l2 2.5",key:"m4t9c1"}],["path",{d:"m14 10.5 2 2.5-2 2.5",key:"14w2eb"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z",key:"1u1bxd"}]],v=m("folder-code",j),t={phase:"Phase 5",title:"Agent → App Write Flow",status:"complete",statusColor:"#3ecf8e",duration:"Week 4",keyInsight:"Jarvis controls CODE, not browser. Edit file → Vite reloads → browser reflects instantly. What Jarvis writes and how is defined in CLAUDE.md, not hardcoded templates."},a={source:"Clone from my-jarvis-app repo",location:"/volume/app/",instructions:"CLAUDE.md in my-jarvis-agent-vk tells Jarvis how to update the app",repo:"https://github.com/erezgit/my-jarvis-app"},N=[{text:"Clone my-jarvis-app into /home/node/app/ on Fly machine (the user's personal dashboard)",done:!0},{text:"Configure Jarvis (via CLAUDE.md in my-jarvis-agent-vk) to know about /app/ directory",done:!0},{text:"Test: Jarvis writes a file to /app/src/ → Vite HMR triggers → iframe updates",done:!0},{text:"Verify full flow: user sends message → agent processes → writes file → user sees result in iframe",done:!0},{text:"Add error boundary in My Jarvis App for graceful failure if agent writes bad code",done:!0}],n=[{step:1,icon:p,name:"User Message",description:"User sends request in chat",color:"#58a6ff"},{step:2,icon:h,name:"Agent Writes",description:"Jarvis edits /app/src/*",color:"#a78bfa"},{step:3,icon:d,name:"Vite HMR",description:"Detects file change",color:"#f59e0b"},{step:4,icon:f,name:"Hot Reload",description:"Pushes update via WS",color:"#3ecf8e"},{step:5,icon:x,name:"User Sees",description:"Iframe updates <100ms",color:"#3fb950"}],y=[{path:"/volume/app/",purpose:"My Jarvis App clone - Vite serves this directory"},{path:"my-jarvis-agent-vk/CLAUDE.md",purpose:"Instructions telling Jarvis about /app/ directory"},{path:"/volume/app/src/components/",purpose:"Where Jarvis writes new components"},{path:"/volume/app/src/ErrorBoundary.tsx",purpose:"Catches bad code from agent writes"}],w=`# JARVIS AGENT CONFIGURATION

## App Directory Awareness
You have access to a user's personal dashboard app at:
\`\`\`
/volume/app/
\`\`\`

This is a Vite + React application. When you write or modify files here,
Vite's HMR (Hot Module Replacement) will instantly update the user's view.

## Key Directories
- /volume/app/src/           - Main source directory
- /volume/app/src/components/ - React components
- /volume/app/src/pages/      - Page components
- /volume/app/public/         - Static assets

## Writing Guidelines
1. Use TypeScript (.tsx) for all components
2. Export components as default exports
3. Follow the existing styling patterns (Tailwind CSS)
4. Always create valid React components - errors crash the HMR
5. Test your code mentally before writing

## Example Component Write
\`\`\`tsx
// /volume/app/src/components/UserDashboard.tsx
export default function UserDashboard() {
  return (
    <div className="p-4 bg-[#1e1e1e] rounded-lg">
      <h1 className="text-xl font-bold text-white">Dashboard</h1>
      {/* User's personalized content */}
    </div>
  );
}
\`\`\``,C=`// ErrorBoundary.tsx - Catches bad agent writes gracefully
import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Agent write caused error:', error, errorInfo);
    // Could send to monitoring service
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
          <h2 className="text-red-400 font-medium">Something went wrong</h2>
          <p className="text-sm text-gray-400 mt-1">
            The agent may have written invalid code.
            Jarvis will fix this automatically.
          </p>
          <pre className="mt-2 text-xs text-red-300 overflow-auto">
            {this.state.error?.message}
          </pre>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="mt-3 px-3 py-1 bg-red-500/20 text-red-400 rounded text-sm"
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Usage in App.tsx:
// <ErrorBoundary>
//   <DynamicComponent />
// </ErrorBoundary>`,c={title:"How Vite HMR Works",steps:["Vite watches filesystem for changes (chokidar)","On file change, Vite calculates affected modules","Sends HMR update via WebSocket to browser","Browser applies update without full page reload","React component re-renders with new code (<100ms)"]};function S(){return e.jsxs("div",{className:"space-y-6",children:[e.jsxs("section",{className:"rounded-xl p-6 border",style:{backgroundColor:`${t.statusColor}10`,borderColor:`${t.statusColor}30`},children:[e.jsxs("div",{className:"flex items-center justify-between mb-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-2xl font-bold",style:{color:t.statusColor},children:t.phase}),e.jsx("span",{className:"text-xl font-semibold text-[#e6edf3]",children:t.title})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"text-xs px-3 py-1 rounded-full font-medium",style:{backgroundColor:`${t.statusColor}20`,color:t.statusColor},children:t.status}),e.jsx("span",{className:"text-sm text-[#6e7681]",children:t.duration})]})]}),e.jsx("p",{className:"text-sm text-[#8b949e]",children:t.keyInsight})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"What We're Building"}),e.jsx("p",{className:"text-sm text-[#8b949e] mb-6",children:"Enable the agent to write directly to the user's app, with changes appearing instantly via Vite HMR. The user sees their personal dashboard evolve in real-time as Jarvis modifies the code."}),e.jsxs("div",{className:"bg-[#252525] rounded-xl p-6 border border-[#333]",children:[e.jsx("h3",{className:"text-sm font-medium text-[#e6edf3] mb-4 text-center",children:"Agent → App Write Flow"}),e.jsx("div",{className:"flex items-center justify-between",children:n.map((s,r)=>e.jsxs("div",{className:"flex items-center",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-2",style:{backgroundColor:`${s.color}20`},children:e.jsx(s.icon,{className:"w-7 h-7",style:{color:s.color}})}),e.jsx("div",{className:"text-xs font-medium text-[#e6edf3]",children:s.name}),e.jsx("div",{className:"text-[10px] text-[#6e7681] mt-0.5",children:s.description})]}),r<n.length-1&&e.jsx(l,{className:"w-5 h-5 text-[#6e7681] mx-2 flex-shrink-0"})]},s.step))})]})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2",children:[e.jsx(v,{className:"w-5 h-5 text-[#3ecf8e]"}),"App Setup"]}),e.jsxs("div",{className:"bg-[#252525] rounded-lg p-4 border-l-4 border-[#3ecf8e]",children:[e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs text-[#6e7681] mb-1",children:"Source"}),e.jsx("div",{className:"text-sm text-[#e6edf3]",children:a.source})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs text-[#6e7681] mb-1",children:"Location"}),e.jsx("code",{className:"text-sm text-[#3ecf8e] bg-[#1e1e1e] px-2 py-0.5 rounded",children:a.location})]})]}),e.jsxs("div",{className:"mt-4",children:[e.jsx("div",{className:"text-xs text-[#6e7681] mb-1",children:"Configuration"}),e.jsx("div",{className:"text-sm text-[#8b949e]",children:a.instructions})]}),e.jsx("a",{href:a.repo,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 mt-3 text-xs text-[#58a6ff] hover:underline",children:"View Repository →"})]}),e.jsx("div",{className:"mt-4 bg-[#3ecf8e]/10 rounded-lg p-3 border border-[#3ecf8e]/30",children:e.jsxs("p",{className:"text-xs text-[#3ecf8e]",children:[e.jsx("strong",{children:"Key Insight:"})," Each user's My Jarvis App evolves uniquely based on their needs. Jarvis writes the code, Vite serves it, user sees instant updates."]})})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Tasks"}),e.jsx("div",{className:"space-y-2",children:N.map((s,r)=>e.jsxs("div",{className:"flex items-start gap-3 px-4 py-3 rounded-lg bg-[#252525]",children:[s.done?e.jsx(i,{className:"w-5 h-5 text-[#3fb950] flex-shrink-0 mt-0.5"}):e.jsx(o,{className:"w-5 h-5 text-[#6e7681] flex-shrink-0 mt-0.5"}),e.jsx("span",{className:`text-sm ${s.done?"text-[#6e7681] line-through":"text-[#e6edf3]"}`,children:s.text})]},r))})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Key Files"}),e.jsx("div",{className:"grid grid-cols-2 gap-3",children:y.map(s=>e.jsxs("div",{className:"bg-[#252525] rounded-lg p-3",children:[e.jsx("code",{className:"text-xs text-[#3ecf8e] font-mono",children:s.path}),e.jsx("p",{className:"text-xs text-[#6e7681] mt-1",children:s.purpose})]},s.path))})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2",children:[e.jsx(u,{className:"w-5 h-5 text-[#a78bfa]"}),"CLAUDE.md Configuration"]}),e.jsxs("p",{className:"text-sm text-[#8b949e] mb-4",children:["This configuration goes in ",e.jsx("code",{className:"text-[#a78bfa]",children:"my-jarvis-agent-vk/CLAUDE.md"})," to tell Jarvis about the app directory and how to write valid code."]}),e.jsx("div",{className:"bg-[#0d1117] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:w})})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2",children:[e.jsx(b,{className:"w-5 h-5 text-[#f85149]"}),"Error Boundary"]}),e.jsx("p",{className:"text-sm text-[#8b949e] mb-4",children:"When the agent writes bad code, the error boundary catches it gracefully instead of crashing the entire app. This is critical for a good user experience - errors become recoverable."}),e.jsx("div",{className:"bg-[#0d1117] rounded-lg p-4 overflow-x-auto",children:e.jsx("pre",{className:"text-xs text-[#e6edf3] font-mono whitespace-pre-wrap",children:C})}),e.jsx("div",{className:"mt-4 bg-[#f85149]/10 rounded-lg p-3 border border-[#f85149]/30",children:e.jsxs("p",{className:"text-xs text-[#f85149]",children:[e.jsx("strong",{children:"Best Practice:"})," Wrap all dynamically-written components in error boundaries. Use the ",e.jsx("code",{className:"text-[#f85149]",children:"react-error-boundary"})," library for advanced features like auto-reset."]})})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsxs("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2",children:[e.jsx(d,{className:"w-5 h-5 text-[#f59e0b]"}),c.title]}),e.jsx("div",{className:"bg-[#252525] rounded-xl p-6 border border-[#333]",children:e.jsx("div",{className:"space-y-3",children:c.steps.map((s,r)=>e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0",style:{backgroundColor:"#f59e0b20",color:"#f59e0b"},children:r+1}),e.jsx("span",{className:"text-sm text-[#e6edf3]",children:s})]},r))})}),e.jsx("p",{className:"text-xs text-[#6e7681] mt-3 text-center",children:"The entire cycle happens in under 100ms - users see changes appear instantly."})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"System Architecture"}),e.jsx("div",{className:"bg-[#252525] rounded-xl p-6 border border-[#333]",children:e.jsxs("div",{className:"flex gap-4 h-56",children:[e.jsxs("div",{className:"flex-1 bg-[#3fb950]/10 rounded-lg border border-[#3fb950]/30 p-4 flex flex-col",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx(g,{className:"w-5 h-5 text-[#3fb950]"}),e.jsx("span",{className:"text-sm font-medium text-[#3fb950]",children:"Fly Machine"})]}),e.jsxs("div",{className:"flex-1 grid grid-cols-2 gap-2 text-xs",children:[e.jsxs("div",{className:"bg-[#1e1e1e] rounded p-2",children:[e.jsx("div",{className:"text-[#a78bfa] font-medium",children:"VK Agent"}),e.jsx("div",{className:"text-[#6e7681]",children:"Port 3100"}),e.jsx("div",{className:"text-[#6e7681]",children:"Claude Code"})]}),e.jsxs("div",{className:"bg-[#1e1e1e] rounded p-2",children:[e.jsx("div",{className:"text-[#f59e0b] font-medium",children:"Vite Dev"}),e.jsx("div",{className:"text-[#6e7681]",children:"HMR Server"}),e.jsx("div",{className:"text-[#6e7681]",children:"/vite-ws"})]}),e.jsxs("div",{className:"col-span-2 bg-[#1e1e1e] rounded p-2",children:[e.jsx("div",{className:"text-[#3ecf8e] font-medium",children:"/volume/app/"}),e.jsx("div",{className:"text-[#6e7681]",children:"My Jarvis App source"})]})]})]}),e.jsxs("div",{className:"flex flex-col items-center justify-center",children:[e.jsx(l,{className:"w-6 h-6 text-[#f0883e] mb-1"}),e.jsx("div",{className:"text-[10px] text-[#6e7681]",children:"Writes"}),e.jsx(l,{className:"w-6 h-6 text-[#3ecf8e] mt-4 mb-1"}),e.jsx("div",{className:"text-[10px] text-[#6e7681]",children:"HMR"})]}),e.jsxs("div",{className:"flex-1 bg-[#58a6ff]/10 rounded-lg border border-[#58a6ff]/30 p-4 flex flex-col",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx(x,{className:"w-5 h-5 text-[#58a6ff]"}),e.jsx("span",{className:"text-sm font-medium text-[#58a6ff]",children:"User's Browser"})]}),e.jsxs("div",{className:"flex-1 flex flex-col justify-center text-xs",children:[e.jsxs("div",{className:"bg-[#1e1e1e] rounded p-3 mb-2",children:[e.jsx("div",{className:"text-[#58a6ff] font-medium",children:"VK UI (iframe parent)"}),e.jsx("div",{className:"text-[#6e7681]",children:"Chat + History panel"})]}),e.jsxs("div",{className:"bg-[#1e1e1e] rounded p-3",children:[e.jsx("div",{className:"text-[#3ecf8e] font-medium",children:"My Jarvis App (iframe)"}),e.jsx("div",{className:"text-[#6e7681]",children:"Updates via HMR WebSocket"})]})]})]})]})})]}),e.jsxs("section",{className:"bg-[#1e1e1e] rounded-xl p-6",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#e6edf3] mb-4",children:"Dependencies"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"bg-[#252525] rounded-lg p-4",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(i,{className:"w-5 h-5 text-[#3fb950]"}),e.jsx("span",{className:"text-sm text-[#e6edf3]",children:"Phase 4: Vite Dev Server Integration"}),e.jsx("span",{className:"text-xs text-[#3fb950] ml-auto",children:"required"})]})}),e.jsx("div",{className:"bg-[#252525] rounded-lg p-4",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(o,{className:"w-5 h-5 text-[#6e7681]"}),e.jsx("span",{className:"text-sm text-[#8b949e]",children:"Phase 4 must be complete: Vite running on Fly, HMR WebSocket working"})]})})]})]}),e.jsxs("section",{className:"bg-[#3ecf8e]/10 rounded-xl p-6 border border-[#3ecf8e]/30",children:[e.jsx("h2",{className:"text-lg font-semibold text-[#3ecf8e] mb-2",children:"Deliverable"}),e.jsx("p",{className:"text-sm text-[#e6edf3]",children:"Agent can write to My Jarvis App and user sees updates instantly via HMR. Error boundary catches bad code gracefully. CLAUDE.md configures agent's app awareness."})]})]})}export{S as default};
