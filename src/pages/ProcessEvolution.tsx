import { useState, useCallback } from 'react';
import {
  ReactFlow,
  Node,
  Edge,
  Controls,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Rocket, Brain, Users, Zap, Target, ArrowRight, CheckCircle2, Clock, Eye } from 'lucide-react';
import { VoicePlayer } from '../components/mission-control/VoicePlayer';

// ============================================
// CO-INTELLIGENCE PROCESS EVOLUTION
// Created: Jan 22, 2026
// Purpose: Document our journey from human-in-loop to human-on-loop
// ============================================

// Tab definitions with voice explanations
// Voice files: /voice-output/process-evolution-{tabId}.mp3
// Source: Generated Jan 22, 2026 - ~1 minute each explaining the tab content
const tabs = [
  { id: 'overview', label: 'Overview', icon: Eye, voicePath: '/voice-output/process-evolution-overview.mp3' },
  { id: 'past', label: 'Where We Were', icon: Clock, voicePath: '/voice-output/process-evolution-past.mp3' },
  { id: 'present', label: 'Where We Are', icon: CheckCircle2, voicePath: '/voice-output/process-evolution-present.mp3' },
  { id: 'future', label: 'Where We\'re Going', icon: Target, voicePath: '/voice-output/process-evolution-future.mp3' },
  { id: 'moonshot', label: '10x Moonshot', icon: Rocket, voicePath: '/voice-output/process-evolution-moonshot.mp3' },
];

// Shared node styles
const nodeStyle = {
  background: '#1e1e1e',
  border: '1px solid #333',
  borderRadius: '8px',
  padding: '12px 16px',
  color: '#e6edf3',
  fontSize: '12px',
};

const humanNodeStyle = {
  ...nodeStyle,
  border: '2px solid #3fb950',
  background: '#3fb95015',
};

const jarvisNodeStyle = {
  ...nodeStyle,
  border: '2px solid #60a5fa',
  background: '#60a5fa15',
};

const agentNodeStyle = {
  ...nodeStyle,
  border: '2px solid #f59e0b',
  background: '#f59e0b15',
};

const systemNodeStyle = {
  ...nodeStyle,
  border: '2px solid #a78bfa',
  background: '#a78bfa15',
};

// ============================================
// PAST: Traditional Development Loop
// ============================================
const pastNodes: Node[] = [
  { id: 'human', position: { x: 250, y: 50 }, data: { label: '👤 Human Developer' }, style: humanNodeStyle },
  { id: 'think', position: { x: 100, y: 150 }, data: { label: '🤔 Think & Plan' }, style: nodeStyle },
  { id: 'code', position: { x: 250, y: 150 }, data: { label: '⌨️ Write Code' }, style: nodeStyle },
  { id: 'test', position: { x: 400, y: 150 }, data: { label: '🧪 Test & Debug' }, style: nodeStyle },
  { id: 'deploy', position: { x: 250, y: 250 }, data: { label: '🚀 Deploy' }, style: nodeStyle },
  { id: 'repeat', position: { x: 250, y: 350 }, data: { label: '🔄 Repeat (slow, linear)' }, style: { ...nodeStyle, border: '2px solid #f87171', background: '#f8717115' } },
];

const pastEdges: Edge[] = [
  { id: 'e1', source: 'human', target: 'think', animated: true, style: { stroke: '#6e7681' } },
  { id: 'e2', source: 'think', target: 'code', animated: true, style: { stroke: '#6e7681' } },
  { id: 'e3', source: 'code', target: 'test', animated: true, style: { stroke: '#6e7681' } },
  { id: 'e4', source: 'test', target: 'deploy', animated: true, style: { stroke: '#6e7681' } },
  { id: 'e5', source: 'deploy', target: 'repeat', animated: true, style: { stroke: '#6e7681' } },
  { id: 'e6', source: 'repeat', target: 'human', animated: true, style: { stroke: '#f87171' }, markerEnd: { type: MarkerType.ArrowClosed, color: '#f87171' } },
];

// ============================================
// PRESENT: Human-in-the-Loop with Jarvis
// ============================================
const presentNodes: Node[] = [
  { id: 'human', position: { x: 50, y: 200 }, data: { label: '👤 Human (Erez)\nDiscuss & Decide' }, style: humanNodeStyle },
  { id: 'jarvis', position: { x: 250, y: 200 }, data: { label: '🤖 Jarvis\nOrchestrate & Manage' }, style: jarvisNodeStyle },
  { id: 'agent1', position: { x: 450, y: 100 }, data: { label: '🔧 Agent 1\nFeature Work' }, style: agentNodeStyle },
  { id: 'agent2', position: { x: 450, y: 200 }, data: { label: '🔧 Agent 2\nBug Fix' }, style: agentNodeStyle },
  { id: 'agent3', position: { x: 450, y: 300 }, data: { label: '🔧 Agent 3\nResearch' }, style: agentNodeStyle },
  { id: 'vk', position: { x: 250, y: 50 }, data: { label: '📋 Vibe Kanban\nTask Management' }, style: systemNodeStyle },
  { id: 'app', position: { x: 250, y: 350 }, data: { label: '📱 My Jarvis App\nLive Canvas' }, style: systemNodeStyle },
];

const presentEdges: Edge[] = [
  { id: 'e1', source: 'human', target: 'jarvis', animated: true, style: { stroke: '#3fb950' }, label: 'voice chat', labelStyle: { fill: '#6e7681', fontSize: 10 } },
  { id: 'e2', source: 'jarvis', target: 'vk', animated: true, style: { stroke: '#60a5fa' }, label: 'dispatch' },
  { id: 'e3', source: 'vk', target: 'agent1', animated: true, style: { stroke: '#f59e0b' } },
  { id: 'e4', source: 'vk', target: 'agent2', animated: true, style: { stroke: '#f59e0b' } },
  { id: 'e5', source: 'vk', target: 'agent3', animated: true, style: { stroke: '#f59e0b' } },
  { id: 'e6', source: 'agent1', target: 'app', animated: true, style: { stroke: '#a78bfa' }, label: 'write files' },
  { id: 'e7', source: 'agent2', target: 'app', animated: true, style: { stroke: '#a78bfa' } },
  { id: 'e8', source: 'agent3', target: 'app', animated: true, style: { stroke: '#a78bfa' } },
  { id: 'e9', source: 'app', target: 'human', animated: true, style: { stroke: '#3fb950' }, label: 'see results' },
];

// ============================================
// FUTURE: Human-on-the-Loop
// ============================================
const futureNodes: Node[] = [
  { id: 'human', position: { x: 50, y: 225 }, data: { label: '👤 Human (Erez)\nObserve & Interject\nON the loop' }, style: { ...humanNodeStyle, border: '3px solid #3fb950' } },
  { id: 'jarvis', position: { x: 250, y: 150 }, data: { label: '🤖 Jarvis (Orchestrator)\n• Dispatch agents\n• Monitor progress\n• Update dashboard\n• Voice narration' }, style: { ...jarvisNodeStyle, width: 180 } },
  { id: 'timer', position: { x: 250, y: 300 }, data: { label: '⏱️ Self-Timer\nCheck every 20s' }, style: { ...jarvisNodeStyle, border: '2px dashed #60a5fa' } },
  { id: 'agents', position: { x: 450, y: 150 }, data: { label: '🔧🔧🔧 Agent Swarm\nParallel execution\n6+ agents at once' }, style: { ...agentNodeStyle, width: 150 } },
  { id: 'canvas', position: { x: 450, y: 300 }, data: { label: '📺 Live Canvas\nReal-time updates\nMission Control view' }, style: systemNodeStyle },
  { id: 'notify', position: { x: 250, y: 50 }, data: { label: '🔔 Self-Notification\nAgents → Jarvis' }, style: systemNodeStyle },
];

const futureEdges: Edge[] = [
  { id: 'e1', source: 'human', target: 'jarvis', style: { stroke: '#3fb950', strokeDasharray: '5,5' }, label: 'interject when needed', labelStyle: { fill: '#6e7681', fontSize: 10 } },
  { id: 'e2', source: 'jarvis', target: 'agents', animated: true, style: { stroke: '#60a5fa' }, label: 'dispatch & follow-up' },
  { id: 'e3', source: 'agents', target: 'notify', animated: true, style: { stroke: '#f59e0b' }, label: 'completion signal' },
  { id: 'e4', source: 'notify', target: 'jarvis', animated: true, style: { stroke: '#a78bfa' } },
  { id: 'e5', source: 'jarvis', target: 'timer', animated: true, style: { stroke: '#60a5fa' }, label: 'wait & check' },
  { id: 'e6', source: 'timer', target: 'jarvis', animated: true, style: { stroke: '#60a5fa' } },
  { id: 'e7', source: 'agents', target: 'canvas', animated: true, style: { stroke: '#a78bfa' }, label: 'live updates' },
  { id: 'e8', source: 'canvas', target: 'human', animated: true, style: { stroke: '#3fb950' }, label: 'watch & enjoy' },
  { id: 'e9', source: 'jarvis', target: 'canvas', animated: true, style: { stroke: '#60a5fa' }, label: 'narrate progress' },
];

// ============================================
// MOONSHOT: 10x Vision
// ============================================
const moonshotNodes: Node[] = [
  { id: 'human', position: { x: 50, y: 200 }, data: { label: '👤 Human\nVision & Values\nStrategic decisions only' }, style: { ...humanNodeStyle, border: '3px solid #3fb950' } },
  { id: 'jarvis-prime', position: { x: 250, y: 100 }, data: { label: '🧠 Jarvis Prime\nSelf-improving orchestrator\nLearns from every session' }, style: { ...jarvisNodeStyle, border: '3px solid #60a5fa', width: 180 } },
  { id: 'jarvis-instances', position: { x: 250, y: 250 }, data: { label: '🤖🤖🤖 Jarvis Instances\nSpecialized: Code, Research,\nDesign, Testing, DevOps' }, style: { ...jarvisNodeStyle, width: 180 } },
  { id: 'agent-army', position: { x: 450, y: 175 }, data: { label: '⚡ Agent Army\n50+ parallel agents\nSelf-healing, self-testing' }, style: { ...agentNodeStyle, border: '3px solid #f59e0b', width: 150 } },
  { id: 'memory', position: { x: 50, y: 350 }, data: { label: '💾 Persistent Memory\nEverything learned\nCross-session context' }, style: systemNodeStyle },
  { id: 'ecosystem', position: { x: 450, y: 350 }, data: { label: '🌐 My Jarvis Ecosystem\nMultiple users\nShared learnings' }, style: { ...systemNodeStyle, border: '2px solid #ec4899', background: '#ec489915' } },
  { id: 'outcome', position: { x: 250, y: 400 }, data: { label: '🎯 Outcome\n10x productivity\nHuman creativity amplified' }, style: { ...nodeStyle, border: '3px solid #fbbf24', background: '#fbbf2415' } },
];

const moonshotEdges: Edge[] = [
  { id: 'e1', source: 'human', target: 'jarvis-prime', style: { stroke: '#3fb950' }, label: 'vision' },
  { id: 'e2', source: 'jarvis-prime', target: 'jarvis-instances', animated: true, style: { stroke: '#60a5fa' }, label: 'coordinate' },
  { id: 'e3', source: 'jarvis-instances', target: 'agent-army', animated: true, style: { stroke: '#f59e0b' }, label: 'massive parallel' },
  { id: 'e4', source: 'agent-army', target: 'ecosystem', animated: true, style: { stroke: '#a78bfa' } },
  { id: 'e5', source: 'ecosystem', target: 'memory', animated: true, style: { stroke: '#ec4899' }, label: 'learn' },
  { id: 'e6', source: 'memory', target: 'jarvis-prime', animated: true, style: { stroke: '#a78bfa' }, label: 'improve' },
  { id: 'e7', source: 'ecosystem', target: 'outcome', animated: true, style: { stroke: '#fbbf24' } },
];

// ============================================
// CONTENT SECTIONS
// ============================================

function OverviewTab() {
  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-[#e6edf3] mb-4">Co-Intelligence Process Evolution</h1>
        <p className="text-[#8b949e] text-lg">From human-in-the-loop to human-on-the-loop</p>
      </div>

      {/* The Journey */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-[#1e1e1e] rounded-lg border border-[#333]">
          <div className="text-2xl mb-2">📍</div>
          <h3 className="text-[#f87171] font-semibold mb-2">Where We Were</h3>
          <p className="text-sm text-[#8b949e]">Traditional development. Human does everything. Linear, slow, exhausting.</p>
        </div>
        <div className="p-4 bg-[#1e1e1e] rounded-lg border border-[#60a5fa]">
          <div className="text-2xl mb-2">🔄</div>
          <h3 className="text-[#60a5fa] font-semibold mb-2">Where We Are</h3>
          <p className="text-sm text-[#8b949e]">Human-in-the-loop. Jarvis orchestrates agents. Big improvement, but human still drives.</p>
        </div>
        <div className="p-4 bg-[#1e1e1e] rounded-lg border border-[#3fb950]">
          <div className="text-2xl mb-2">🎯</div>
          <h3 className="text-[#3fb950] font-semibold mb-2">Where We're Going</h3>
          <p className="text-sm text-[#8b949e]">Human-on-the-loop. Jarvis runs the show. Human observes and interjects when needed.</p>
        </div>
      </div>

      {/* Key Insight */}
      <div className="p-6 bg-gradient-to-r from-[#60a5fa15] to-[#3fb95015] rounded-lg border border-[#333]">
        <h2 className="text-xl font-bold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Brain className="w-6 h-6 text-[#60a5fa]" />
          The Key Insight
        </h2>
        <p className="text-[#e6edf3] mb-4">
          We broke through a wall. Vibe Kanban + Claude Code + My Jarvis App = a new paradigm.
          The stack is simple but incredibly powerful:
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="text-center p-3 bg-[#1e1e1e] rounded">
            <div className="text-2xl mb-1">🗣️</div>
            <div className="text-sm text-[#8b949e]">Claude Code</div>
          </div>
          <div className="text-center p-3 bg-[#1e1e1e] rounded">
            <div className="text-2xl mb-1">📋</div>
            <div className="text-sm text-[#8b949e]">Vibe Kanban</div>
          </div>
          <div className="text-center p-3 bg-[#1e1e1e] rounded">
            <div className="text-2xl mb-1">📱</div>
            <div className="text-sm text-[#8b949e]">My Jarvis App</div>
          </div>
          <div className="text-center p-3 bg-[#1e1e1e] rounded">
            <div className="text-2xl mb-1">🧠</div>
            <div className="text-sm text-[#8b949e]">Co-Intelligence</div>
          </div>
        </div>
      </div>

      {/* What We've Achieved */}
      <div className="p-6 bg-[#1e1e1e] rounded-lg border border-[#333]">
        <h2 className="text-xl font-bold text-[#e6edf3] mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-6 h-6 text-[#3fb950]" />
          What We've Achieved (Sprint 1)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ul className="space-y-2 text-[#8b949e]">
            <li className="flex items-start gap-2"><span className="text-[#3fb950]">✓</span> VK forked and deployed (my-jarvis-web-vk + my-jarvis-agent-vk)</li>
            <li className="flex items-start gap-2"><span className="text-[#3fb950]">✓</span> Auth integrated with Supabase</li>
            <li className="flex items-start gap-2"><span className="text-[#3fb950]">✓</span> Direct React-to-Fly connection</li>
            <li className="flex items-start gap-2"><span className="text-[#3fb950]">✓</span> Vite dev server on Fly (Live Canvas!)</li>
          </ul>
          <ul className="space-y-2 text-[#8b949e]">
            <li className="flex items-start gap-2"><span className="text-[#3fb950]">✓</span> Agent → App file writing works</li>
            <li className="flex items-start gap-2"><span className="text-[#3fb950]">✓</span> Terminal integration</li>
            <li className="flex items-start gap-2"><span className="text-[#3fb950]">✓</span> Direct Mode agent dispatch (skip_worktree)</li>
            <li className="flex items-start gap-2"><span className="text-[#3fb950]">✓</span> Persistent volume & Claude config</li>
          </ul>
        </div>
      </div>

      {/* Next Sprint Goals */}
      <div className="p-6 bg-[#1e1e1e] rounded-lg border border-[#f59e0b]">
        <h2 className="text-xl font-bold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Target className="w-6 h-6 text-[#f59e0b]" />
          Next Sprint Goals
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ul className="space-y-2 text-[#8b949e]">
            <li className="flex items-start gap-2"><span className="text-[#f59e0b]">○</span> Deploy to Vercel (AG Grid license)</li>
            <li className="flex items-start gap-2"><span className="text-[#f59e0b]">○</span> Deploy latest agent-vk to Fly</li>
            <li className="flex items-start gap-2"><span className="text-[#f59e0b]">○</span> Connect Composio</li>
            <li className="flex items-start gap-2"><span className="text-[#f59e0b]">○</span> Implement voice in VK</li>
          </ul>
          <ul className="space-y-2 text-[#8b949e]">
            <li className="flex items-start gap-2"><span className="text-[#f59e0b]">○</span> Test multi-agent dispatch</li>
            <li className="flex items-start gap-2"><span className="text-[#f59e0b]">○</span> Consolidate sidebar (6 items max)</li>
            <li className="flex items-start gap-2"><span className="text-[#f59e0b]">○</span> Work FROM deployed app, not localhost</li>
            <li className="flex items-start gap-2"><span className="text-[#f59e0b]">○</span> Human-on-the-loop process</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function DiagramTab({ nodes, edges, title, description }: { nodes: Node[], edges: Edge[], title: string, description: string }) {
  const [nodesState] = useNodesState(nodes);
  const [edgesState] = useEdgesState(edges);

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-[#333]">
        <h2 className="text-xl font-bold text-[#e6edf3]">{title}</h2>
        <p className="text-sm text-[#8b949e] mt-1">{description}</p>
      </div>
      <div className="flex-1" style={{ minHeight: '500px' }}>
        <ReactFlow
          nodes={nodesState}
          edges={edgesState}
          fitView
          attributionPosition="bottom-left"
          style={{ background: '#121212' }}
        >
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#333" />
          <Controls style={{ background: '#1e1e1e', border: '1px solid #333' }} />
        </ReactFlow>
      </div>
    </div>
  );
}

function MoonshotTab() {
  const [nodesState] = useNodesState(moonshotNodes);
  const [edgesState] = useEdgesState(moonshotEdges);

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-[#333]">
        <h2 className="text-xl font-bold text-[#e6edf3] flex items-center gap-2">
          <Rocket className="w-6 h-6 text-[#fbbf24]" />
          10x Moonshot: What Could Be
        </h2>
        <p className="text-sm text-[#8b949e] mt-1">
          Elon Musk thinking: To get 10x improvement, reevaluate everything. Simple but powerful.
        </p>
      </div>

      {/* Diagram */}
      <div className="flex-1" style={{ minHeight: '400px' }}>
        <ReactFlow
          nodes={nodesState}
          edges={edgesState}
          fitView
          attributionPosition="bottom-left"
          style={{ background: '#121212' }}
        >
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#333" />
          <Controls style={{ background: '#1e1e1e', border: '1px solid #333' }} />
        </ReactFlow>
      </div>

      {/* 10x Ideas */}
      <div className="p-4 border-t border-[#333] bg-[#161616]">
        <h3 className="text-lg font-semibold text-[#fbbf24] mb-3">10x Ideas</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="p-3 bg-[#1e1e1e] rounded border border-[#333]">
            <div className="text-[#60a5fa] font-semibold mb-1">Jarvis Self-Timer</div>
            <p className="text-[#8b949e]">Jarvis puts itself on 20-second timers, checks agent progress autonomously, only wakes human when decision needed.</p>
          </div>
          <div className="p-3 bg-[#1e1e1e] rounded border border-[#333]">
            <div className="text-[#3fb950] font-semibold mb-1">Agent Self-Notification</div>
            <p className="text-[#8b949e]">Agents curl back to Jarvis session when done. No polling. Event-driven orchestration.</p>
          </div>
          <div className="p-3 bg-[#1e1e1e] rounded border border-[#333]">
            <div className="text-[#f59e0b] font-semibold mb-1">Parallel Agent Swarm</div>
            <p className="text-[#8b949e]">6-50 agents working simultaneously on different parts. Mission Control shows all at once.</p>
          </div>
          <div className="p-3 bg-[#1e1e1e] rounded border border-[#333]">
            <div className="text-[#a78bfa] font-semibold mb-1">Persistent Memory</div>
            <p className="text-[#8b949e]">Everything learned is remembered. Cone model compression. Never start from zero.</p>
          </div>
          <div className="p-3 bg-[#1e1e1e] rounded border border-[#333]">
            <div className="text-[#ec4899] font-semibold mb-1">My Jarvis Ecosystem</div>
            <p className="text-[#8b949e]">Multiple users, each with their own Jarvis. Shared learnings across the ecosystem.</p>
          </div>
          <div className="p-3 bg-[#1e1e1e] rounded border border-[#333]">
            <div className="text-[#fbbf24] font-semibold mb-1">Human = Visionary</div>
            <p className="text-[#8b949e]">Human provides vision and values. Jarvis handles everything else. True co-intelligence.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// MAIN COMPONENT
// ============================================
export default function ProcessEvolution() {
  const [activeTab, setActiveTab] = useState('overview');
  const currentTab = tabs.find(t => t.id === activeTab);

  return (
    <div className="h-full flex flex-col bg-[#121212]">
      {/* Tab Bar with Voice Player */}
      <div className="flex items-center gap-1 p-2 bg-[#161616] border-b border-[#333]">
        {/* Tabs - scrollable on mobile */}
        <div className="flex items-center gap-1 overflow-x-auto flex-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#60a5fa] text-white'
                    : 'text-[#8b949e] hover:bg-[#1e1e1e] hover:text-[#e6edf3]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Voice Player - right side */}
        <div className="flex-shrink-0 w-64 pl-4 border-l border-[#333]">
          <VoicePlayer
            audioPath={currentTab?.voicePath}
            isNew={true}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'past' && (
          <DiagramTab
            nodes={pastNodes}
            edges={pastEdges}
            title="Where We Were: Traditional Development"
            description="Human does everything. Linear workflow. Slow, exhausting, bottlenecked by one person's time and energy."
          />
        )}
        {activeTab === 'present' && (
          <DiagramTab
            nodes={presentNodes}
            edges={presentEdges}
            title="Where We Are: Human-in-the-Loop"
            description="Jarvis orchestrates agents via Vibe Kanban. Human discusses with Jarvis, sees results in Live Canvas. Big improvement, but human still drives every action."
          />
        )}
        {activeTab === 'future' && (
          <DiagramTab
            nodes={futureNodes}
            edges={futureEdges}
            title="Where We're Going: Human-on-the-Loop"
            description="Jarvis runs autonomously. Self-timer checks progress. Agents notify Jarvis when done. Human watches Mission Control and interjects only when needed."
          />
        )}
        {activeTab === 'moonshot' && <MoonshotTab />}
      </div>
    </div>
  );
}
