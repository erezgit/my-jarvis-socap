'use client';

import React, { useCallback } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  BackgroundVariant,
  applyNodeChanges,
  applyEdgeChanges,
  NodeChange,
  EdgeChange,
  Handle,
  Position,
  MiniMap,
  Panel
} from 'reactflow';
import 'reactflow/dist/style.css';

// Custom node component for system modules
const SystemNode = ({ data }: { data: any }) => {
  const getBgColor = () => {
    switch(data.layer) {
      case 'core': return 'bg-red-500/20 border-red-500';
      case 'behavioral': return 'bg-yellow-500/20 border-yellow-500';
      case 'index': return 'bg-green-500/20 border-green-500';
      case 'space': return 'bg-blue-500/20 border-blue-500';
      case 'tool': return 'bg-purple-500/20 border-purple-500';
      default: return 'bg-gray-500/20 border-gray-500';
    }
  };

  return (
    <div className={`px-4 py-3 rounded-lg border-2 ${getBgColor()} min-w-[150px]`}>
      <Handle type="target" position={Position.Top} className="!bg-gray-500" />
      <div className="flex flex-col items-center">
        <div className="text-2xl mb-1">{data.icon}</div>
        <div className="font-bold text-sm">{data.label}</div>
        {data.subLabel && (
          <div className="text-xs text-gray-600 mt-1">{data.subLabel}</div>
        )}
        {data.items && (
          <div className="mt-2 text-xs text-left w-full">
            {data.items.map((item: string, i: number) => (
              <div key={i} className="text-gray-600">→ {item}</div>
            ))}
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-gray-500" />
    </div>
  );
};

const nodeTypes = {
  system: SystemNode,
};

// Initial nodes representing the CLAUDE.md architecture
const initialNodes: Node[] = [
  // Core Identity (Center)
  {
    id: 'core',
    type: 'system',
    position: { x: 500, y: 50 },
    data: { 
      label: 'JARVIS CORE',
      icon: '🧠',
      layer: 'core',
      subLabel: 'Identity & Mission',
      items: ['Who I am', 'Partnership', 'Voice protocol']
    },
  },
  
  // Behavioral Layer
  {
    id: 'memory',
    type: 'system',
    position: { x: 200, y: 200 },
    data: { 
      label: 'MEMORY',
      icon: '📝',
      layer: 'behavioral',
      items: ['/always.md', '/episodic/', '/wisdom/']
    },
  },
  {
    id: 'agents',
    type: 'system',
    position: { x: 500, y: 200 },
    data: { 
      label: 'AGENTS',
      icon: '🎭',
      layer: 'behavioral',
      items: ['architect', 'product-mgr', 'developer']
    },
  },
  {
    id: 'tools',
    type: 'system',
    position: { x: 800, y: 200 },
    data: { 
      label: 'TOOLS',
      icon: '🔧',
      layer: 'tool',
      items: ['voice', 'image', 'document']
    },
  },
  
  // Spaces
  {
    id: 'spaces',
    type: 'system',
    position: { x: 200, y: 350 },
    data: { 
      label: 'SPACES',
      icon: '🏢',
      layer: 'space',
      items: ['berry-haven', 'glassworks', 'my-jarvis', 'quantum']
    },
  },
  
  // Procedures
  {
    id: 'procedures',
    type: 'system',
    position: { x: 800, y: 350 },
    data: { 
      label: 'PROCEDURES',
      icon: '📋',
      layer: 'behavioral',
      items: ['ticket-creation', 'architecture', 'documentation']
    },
  },
  
  // Triggers & Loaders (Bottom)
  {
    id: 'triggers',
    type: 'system',
    position: { x: 500, y: 500 },
    data: { 
      label: 'TRIGGERS & LOADERS',
      icon: '🔄',
      layer: 'index',
      subLabel: 'Dynamic Loading System',
      items: [
        '"create ticket" → load(/procedures/ticket.md)',
        '"architecture" → load(/agents/architect.md)',
        '"enter space X" → load(/spaces/X/*)'
      ]
    },
  },
];

// Edges showing relationships
const initialEdges: Edge[] = [
  { id: 'e1', source: 'core', target: 'memory', animated: true },
  { id: 'e2', source: 'core', target: 'agents', animated: true },
  { id: 'e3', source: 'core', target: 'tools', animated: true },
  { id: 'e4', source: 'memory', target: 'triggers' },
  { id: 'e5', source: 'agents', target: 'triggers' },
  { id: 'e6', source: 'tools', target: 'triggers' },
  { id: 'e7', source: 'spaces', target: 'triggers' },
  { id: 'e8', source: 'procedures', target: 'triggers' },
  { id: 'e9', source: 'memory', target: 'spaces', style: { strokeDasharray: '5 5' } },
  { id: 'e10', source: 'tools', target: 'procedures', style: { strokeDasharray: '5 5' } },
];

export default function ClaudeMdArchitecture() {
  const [nodes, setNodes] = React.useState(initialNodes);
  const [edges, setEdges] = React.useState(initialEdges);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );
  
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  return (
    <div className="w-full h-[800px] bg-gray-50 rounded-lg border-2 border-gray-200">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        className="bg-gradient-to-br from-gray-50 to-gray-100"
      >
        <Panel position="top-left" className="bg-white/90 p-4 rounded-lg shadow-lg">
          <h2 className="text-xl font-bold mb-2">🎮 CLAUDE.md System Architecture</h2>
          <div className="text-sm text-gray-600">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 bg-red-500/20 border border-red-500 rounded"></div>
              <span>Core (Always Resident)</span>
            </div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 bg-yellow-500/20 border border-yellow-500 rounded"></div>
              <span>Behavioral Patterns</span>
            </div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 bg-green-500/20 border border-green-500 rounded"></div>
              <span>Dynamic Loaders</span>
            </div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 bg-blue-500/20 border border-blue-500 rounded"></div>
              <span>Spaces</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500/20 border border-purple-500 rounded"></div>
              <span>Tools</span>
            </div>
          </div>
        </Panel>
        
        <Panel position="bottom-left" className="bg-white/90 p-3 rounded-lg shadow-lg">
          <div className="text-xs text-gray-600">
            <div className="font-semibold mb-1">💡 Key Insight:</div>
            <div>Only ~300 lines stay resident.</div>
            <div>Everything else loads on-demand.</div>
          </div>
        </Panel>
        
        <Controls />
        <MiniMap 
          nodeColor={(node) => {
            switch(node.data?.layer) {
              case 'core': return '#ef4444';
              case 'behavioral': return '#eab308';
              case 'index': return '#22c55e';
              case 'space': return '#3b82f6';
              case 'tool': return '#a855f7';
              default: return '#6b7280';
            }
          }}
          className="bg-white/90"
        />
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
      </ReactFlow>
    </div>
  );
}