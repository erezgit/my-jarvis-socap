'use client';

import React from 'react';
import ClaudeMdArchitecture from './claude-md-architecture';
import { Card } from './ui/card';

export default function ClaudeMdArchitecturePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">CLAUDE.md Architecture - System Engineering View</h1>
          <p className="text-lg text-gray-600">
            An interactive system design board showing the complete Jarvis architecture at a glance.
            This is not a document - it's a living blueprint that evolves with the system.
          </p>
        </div>

        {/* Main Architecture Diagram */}
        <ClaudeMdArchitecture />

        {/* Architecture Philosophy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <span className="text-2xl">🔴</span> Layer 1: Core Kernel
            </h3>
            <p className="text-sm text-gray-600 mb-2">~200 lines • Always Resident</p>
            <ul className="text-sm space-y-1">
              <li>• Identity & Mission</li>
              <li>• Voice Protocol</li>
              <li>• Critical Behaviors</li>
            </ul>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <span className="text-2xl">🟡</span> Layer 2: Behavioral
            </h3>
            <p className="text-sm text-gray-600 mb-2">~100 lines • Procedures</p>
            <ul className="text-sm space-y-1">
              <li>• Loading Patterns</li>
              <li>• Triggers & Conditions</li>
              <li>• Role Transformations</li>
            </ul>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <span className="text-2xl">🟢</span> Layer 3: Index
            </h3>
            <p className="text-sm text-gray-600 mb-2">Infinite Scale • Just Paths</p>
            <ul className="text-sm space-y-1">
              <li>• Knowledge Pointers</li>
              <li>• Dynamic Loading</li>
              <li>• No Content Storage</li>
            </ul>
          </Card>
        </div>

        {/* Key Principles */}
        <Card className="p-6 mt-6">
          <h3 className="text-xl font-semibold mb-4">🎯 Core Principles</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">The Old Way (Content Storage)</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>❌ 1000+ lines embedded</li>
                <li>❌ Gets stale over time</li>
                <li>❌ Limited by context window</li>
                <li>❌ Duplicate information</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">The New Way (Pointer-Based)</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>✅ ~300 lines total</li>
                <li>✅ Always fresh content</li>
                <li>✅ Infinite scalability</li>
                <li>✅ Single source of truth</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Vision Statement */}
        <Card className="p-6 mt-6 bg-gradient-to-r from-blue-50 to-purple-50">
          <h3 className="text-xl font-semibold mb-3">🚀 The Vision</h3>
          <p className="text-gray-700">
            <strong>CLAUDE.md is a bootloader, not an operating system.</strong> Like a game board 
            where you can see all the pieces at once, understand their relationships, and watch 
            the system evolve. This visual approach transforms a complex AI system into something 
            you can understand at a glance while maintaining infinite depth when needed.
          </p>
          <p className="text-gray-600 mt-3 italic">
            "In the age of intelligent AI, the smartest architecture is the simplest one."
          </p>
        </Card>
      </div>
    </div>
  );
}