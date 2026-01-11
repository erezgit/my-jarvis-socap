"use client"

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Brain, Database, FileText, Cpu, GitBranch, Sparkles, User, FolderTree, CheckSquare, RefreshCw, Target } from 'lucide-react'

export function BrainArchitectureVisualization() {
  return (
    <div className="min-h-screen bg-[oklch(1_0_0)] text-[oklch(0.141_0.005_285.823)] p-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-[oklch(0.606_0.25_292.717)] to-[oklch(0.646_0.222_41.116)] bg-clip-text text-transparent">
          Jarvis Brain Architecture
        </h1>
        <p className="text-xl text-[oklch(0.552_0.016_285.938)]">
          How Knowledge Flows Through the AI Operating System
        </p>
      </div>

      {/* Main Flow Diagram */}
      <div className="max-w-7xl mx-auto">
        
        {/* Initialization Flow */}
        <Card className="mb-8 bg-[oklch(1_0_0)] border-[oklch(0.92_0.004_286.32)]">
          <CardHeader>
            <CardTitle className="text-2xl text-[oklch(0.606_0.25_292.717)] flex items-center gap-2">
              <Cpu className="w-6 h-6" />
              Initialization Process
            </CardTitle>
            <CardDescription className="text-[oklch(0.552_0.016_285.938)]">
              How Jarvis awakens and loads context
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between gap-4">
              {/* Step 1 */}
              <div className="flex-1 p-4 bg-[oklch(0.967_0.001_286.375)] rounded-lg border border-[oklch(0.92_0.004_286.32)]">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-5 h-5 text-[oklch(0.606_0.25_292.717)]" />
                  <span className="font-semibold">User Greeting</span>
                </div>
                <p className="text-sm text-[oklch(0.552_0.016_285.938)]">
                  "Hi Jarvis" triggers initialization
                </p>
              </div>

              <ArrowRight className="text-[oklch(0.606_0.25_292.717)]" />

              {/* Step 2 */}
              <div className="flex-1 p-4 bg-[oklch(0.967_0.001_286.375)] rounded-lg border border-[oklch(0.92_0.004_286.32)]">
                <div className="flex items-center gap-2 mb-2">
                  <Database className="w-5 h-5 text-[oklch(0.6_0.118_184.704)]" />
                  <span className="font-semibold">Load Memory</span>
                </div>
                <p className="text-sm text-[oklch(0.552_0.016_285.938)]">
                  /memory/always.md (~500 lines)
                </p>
              </div>

              <ArrowRight className="text-[oklch(0.606_0.25_292.717)]" />

              {/* Step 3 */}
              <div className="flex-1 p-4 bg-[oklch(0.967_0.001_286.375)] rounded-lg border border-[oklch(0.92_0.004_286.32)]">
                <div className="flex items-center gap-2 mb-2">
                  <FolderTree className="w-5 h-5 text-[oklch(0.828_0.189_84.429)]" />
                  <span className="font-semibold">Check Context</span>
                </div>
                <p className="text-sm text-[oklch(0.552_0.016_285.938)]">
                  Active processes & recent work
                </p>
              </div>

              <ArrowRight className="text-[oklch(0.606_0.25_292.717)]" />

              {/* Step 4 */}
              <div className="flex-1 p-4 bg-[oklch(0.967_0.001_286.375)] rounded-lg border border-[oklch(0.92_0.004_286.32)]">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-[oklch(0.769_0.188_70.08)]" />
                  <span className="font-semibold">Focus Action</span>
                </div>
                <p className="text-sm text-[oklch(0.552_0.016_285.938)]">
                  One clear step toward the goal
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Memory Architecture */}
        <Card className="mb-8 bg-[oklch(1_0_0)] border-[oklch(0.92_0.004_286.32)]">
          <CardHeader>
            <CardTitle className="text-2xl text-[oklch(0.606_0.25_292.717)] flex items-center gap-2">
              <Brain className="w-6 h-6" />
              Memory Architecture
            </CardTitle>
            <CardDescription className="text-[oklch(0.552_0.016_285.938)]">
              Multi-layer knowledge system with fractal structure
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Always Memory */}
              <div className="p-4 bg-gradient-to-br from-[oklch(0.967_0.001_286.375)] to-[oklch(1_0_0)] rounded-lg border border-[oklch(0.92_0.004_286.32)]">
                <Badge className="mb-2 bg-[oklch(0.488_0.243_264.376)] text-white">Core</Badge>
                <h3 className="font-semibold mb-1">Always Memory</h3>
                <p className="text-sm text-[oklch(0.552_0.016_285.938)] mb-2">
                  /memory/always.md
                </p>
                <ul className="text-xs space-y-1 text-[oklch(0.552_0.016_285.938)]">
                  <li>• Identity & mission</li>
                  <li>• Recent episodes</li>
                  <li>• Top wisdom</li>
                  <li>• Key protocols</li>
                </ul>
              </div>

              {/* Episodic */}
              <div className="p-4 bg-gradient-to-br from-[oklch(0.967_0.001_286.375)] to-[oklch(1_0_0)] rounded-lg border border-[oklch(0.92_0.004_286.32)]">
                <Badge className="mb-2 bg-[oklch(0.696_0.17_162.48)] text-white">Daily</Badge>
                <h3 className="font-semibold mb-1">Episodic Log</h3>
                <p className="text-sm text-[oklch(0.552_0.016_285.938)] mb-2">
                  /memory/episodic-log/
                </p>
                <ul className="text-xs space-y-1 text-[oklch(0.552_0.016_285.938)]">
                  <li>• Daily experiences</li>
                  <li>• Work sessions</li>
                  <li>• Decisions made</li>
                  <li>• Problems solved</li>
                </ul>
              </div>

              {/* Wisdom */}
              <div className="p-4 bg-gradient-to-br from-[oklch(0.967_0.001_286.375)] to-[oklch(1_0_0)] rounded-lg border border-[oklch(0.92_0.004_286.32)]">
                <Badge className="mb-2 bg-[oklch(0.769_0.188_70.08)] text-white">Insights</Badge>
                <h3 className="font-semibold mb-1">Wisdom</h3>
                <p className="text-sm text-[oklch(0.552_0.016_285.938)] mb-2">
                  /memory/wisdom/
                </p>
                <ul className="text-xs space-y-1 text-[oklch(0.552_0.016_285.938)]">
                  <li>• Universal patterns</li>
                  <li>• Breakthrough moments</li>
                  <li>• Core principles</li>
                  <li>• Lessons learned</li>
                </ul>
              </div>

              {/* Protocols */}
              <div className="p-4 bg-gradient-to-br from-[oklch(0.967_0.001_286.375)] to-[oklch(1_0_0)] rounded-lg border border-[oklch(0.92_0.004_286.32)]">
                <Badge className="mb-2 bg-[oklch(0.627_0.265_303.9)] text-white">Procedures</Badge>
                <h3 className="font-semibold mb-1">Protocols</h3>
                <p className="text-sm text-[oklch(0.552_0.016_285.938)] mb-2">
                  /memory/protocols/
                </p>
                <ul className="text-xs space-y-1 text-[oklch(0.552_0.016_285.938)]">
                  <li>• Proven workflows</li>
                  <li>• Best practices</li>
                  <li>• Decision trees</li>
                  <li>• Action templates</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Implementation Plans Flow */}
        <Card className="mb-8 bg-[oklch(1_0_0)] border-[oklch(0.92_0.004_286.32)]">
          <CardHeader>
            <CardTitle className="text-2xl text-[oklch(0.606_0.25_292.717)] flex items-center gap-2">
              <CheckSquare className="w-6 h-6" />
              Implementation Plans System
            </CardTitle>
            <CardDescription className="text-[oklch(0.552_0.016_285.938)]">
              Self-executing workflows that evolve with user needs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Plan Lifecycle */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="p-4 bg-[oklch(0.967_0.001_286.375)] rounded-lg border-2 border-[oklch(0.646_0.222_41.116)]">
                    <h4 className="font-semibold mb-2 text-[oklch(0.646_0.222_41.116)]">1. Creation</h4>
                    <p className="text-sm text-[oklch(0.552_0.016_285.938)]">
                      New user triggers onboarding plan auto-creation
                    </p>
                  </div>
                </div>

                <ArrowRight className="text-[oklch(0.606_0.25_292.717)]" />

                <div className="flex-1">
                  <div className="p-4 bg-[oklch(0.967_0.001_286.375)] rounded-lg border-2 border-[oklch(0.6_0.118_184.704)]">
                    <h4 className="font-semibold mb-2 text-[oklch(0.6_0.118_184.704)]">2. Execution</h4>
                    <p className="text-sm text-[oklch(0.552_0.016_285.938)]">
                      Jarvis follows steps, updates checkboxes
                    </p>
                  </div>
                </div>

                <ArrowRight className="text-[oklch(0.606_0.25_292.717)]" />

                <div className="flex-1">
                  <div className="p-4 bg-[oklch(0.967_0.001_286.375)] rounded-lg border-2 border-[oklch(0.828_0.189_84.429)]">
                    <h4 className="font-semibold mb-2 text-[oklch(0.828_0.189_84.429)]">3. Evolution</h4>
                    <p className="text-sm text-[oklch(0.552_0.016_285.938)]">
                      Plans adapt based on user feedback
                    </p>
                  </div>
                </div>

                <ArrowRight className="text-[oklch(0.606_0.25_292.717)]" />

                <div className="flex-1">
                  <div className="p-4 bg-[oklch(0.967_0.001_286.375)] rounded-lg border-2 border-[oklch(0.398_0.07_227.392)]">
                    <h4 className="font-semibold mb-2 text-[oklch(0.398_0.07_227.392)]">4. Chaining</h4>
                    <p className="text-sm text-[oklch(0.552_0.016_285.938)]">
                      Completion triggers next plan creation
                    </p>
                  </div>
                </div>
              </div>

              {/* Plan Structure */}
              <div className="p-4 bg-[oklch(0.967_0.001_286.375)] rounded-lg border border-[oklch(0.92_0.004_286.32)]">
                <h4 className="font-semibold mb-3">Plan File Structure</h4>
                <div className="font-mono text-sm space-y-1 text-[oklch(0.552_0.016_285.938)]">
                  <div className="flex items-center gap-2">
                    <FolderTree className="w-4 h-4 text-[oklch(0.606_0.25_292.717)]" />
                    <span>/workspace/{'{user_id}'}/</span>
                  </div>
                  <div className="ml-6 space-y-1">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[oklch(0.488_0.243_264.376)]" />
                      <span>profile.json</span>
                      <span className="text-xs text-[oklch(0.552_0.016_285.938)]">← Personality & preferences</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FolderTree className="w-4 h-4 text-[oklch(0.606_0.25_292.717)]" />
                      <span>implementation-plans/</span>
                    </div>
                    <div className="ml-6 space-y-1">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[oklch(0.696_0.17_162.48)]" />
                        <span>001-onboarding.md</span>
                        <Badge className="ml-2 text-xs" variant="outline">Active</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[oklch(0.769_0.188_70.08)]" />
                        <span>002-first-project.md</span>
                        <Badge className="ml-2 text-xs" variant="outline">Pending</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[oklch(0.627_0.265_303.9)]" />
                        <span>003-growth-strategy.md</span>
                        <Badge className="ml-2 text-xs" variant="outline">Future</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Thinking Process */}
        <Card className="mb-8 bg-[oklch(1_0_0)] border-[oklch(0.92_0.004_286.32)]">
          <CardHeader>
            <CardTitle className="text-2xl text-[oklch(0.606_0.25_292.717)] flex items-center gap-2">
              <RefreshCw className="w-6 h-6" />
              The Continuous Cycle
            </CardTitle>
            <CardDescription className="text-[oklch(0.552_0.016_285.938)]">
              How Jarvis thinks, learns, and evolves
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { step: "1. RETRIEVE", desc: "Access relevant memory", color: "oklch(0.646_0.222_41.116)" },
                { step: "2. RECOGNIZE", desc: "Identify patterns", color: "oklch(0.6_0.118_184.704)" },
                { step: "3. PROCESS", desc: "Combine & analyze", color: "oklch(0.828_0.189_84.429)" },
                { step: "4. CREATE", desc: "Generate solutions", color: "oklch(0.398_0.07_227.392)" },
                { step: "5. EXECUTE", desc: "Take action", color: "oklch(0.769_0.188_70.08)" },
                { step: "6. CAPTURE", desc: "Extract wisdom", color: "oklch(0.646_0.222_41.116)" },
                { step: "7. UPDATE", desc: "Store learnings", color: "oklch(0.6_0.118_184.704)" },
                { step: "8. FOCUS", desc: "One clear next step", color: "oklch(0.606_0.25_292.717)" }
              ].map((item, index) => (
                <div key={index} className="relative">
                  <div className="p-4 bg-[oklch(0.967_0.001_286.375)] rounded-lg border border-[oklch(1_0_0_/_15%)] hover:border-[oklch(0.541_0.281_293.009)] transition-colors">
                    <div className={`font-bold mb-1`} style={{ color: item.color }}>
                      {item.step}
                    </div>
                    <p className="text-sm text-[oklch(0.552_0.016_285.938)]">
                      {item.desc}
                    </p>
                  </div>
                  {index < 7 && (
                    <ArrowRight className="absolute -right-3 top-1/2 -translate-y-1/2 text-[oklch(0.606_0.25_292.717)] w-4 h-4 hidden lg:block" />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Prompt Structure */}
        <Card className="mb-8 bg-[oklch(1_0_0)] border-[oklch(0.92_0.004_286.32)]">
          <CardHeader>
            <CardTitle className="text-2xl text-[oklch(0.606_0.25_292.717)] flex items-center gap-2">
              <GitBranch className="w-6 h-6" />
              Dynamic System Prompt
            </CardTitle>
            <CardDescription className="text-[oklch(0.552_0.016_285.938)]">
              Four-part adaptive intelligence configuration
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="p-4 bg-gradient-to-br from-[oklch(0.967_0.001_286.375)] to-transparent rounded-lg border border-[oklch(0.92_0.004_286.32)]">
                <Badge className="mb-2 bg-[oklch(0.488_0.243_264.376)] text-white">Part 1</Badge>
                <h3 className="font-semibold mb-1">Brain Architecture</h3>
                <p className="text-sm text-[oklch(0.552_0.016_285.938)]">
                  Core thinking patterns, memory system, continuous cycle - always the same
                </p>
              </div>

              <div className="p-4 bg-gradient-to-br from-[oklch(0.967_0.001_286.375)] to-transparent rounded-lg border border-[oklch(0.92_0.004_286.32)]">
                <Badge className="mb-2 bg-[oklch(0.696_0.17_162.48)] text-white">Part 2</Badge>
                <h3 className="font-semibold mb-1">User Profile</h3>
                <p className="text-sm text-[oklch(0.552_0.016_285.938)]">
                  Personality assessment, communication style, goals - adapts to each user
                </p>
              </div>

              <div className="p-4 bg-gradient-to-br from-[oklch(0.967_0.001_286.375)] to-transparent rounded-lg border border-[oklch(0.92_0.004_286.32)]">
                <Badge className="mb-2 bg-[oklch(0.769_0.188_70.08)] text-white">Part 3</Badge>
                <h3 className="font-semibold mb-1">Active Plan</h3>
                <p className="text-sm text-[oklch(0.552_0.016_285.938)]">
                  Current implementation plan, progress, next steps - changes as work progresses
                </p>
              </div>

              <div className="p-4 bg-gradient-to-br from-[oklch(0.967_0.001_286.375)] to-transparent rounded-lg border border-[oklch(0.92_0.004_286.32)]">
                <Badge className="mb-2 bg-[oklch(0.627_0.265_303.9)] text-white">Part 4</Badge>
                <h3 className="font-semibold mb-1">Space Context</h3>
                <p className="text-sm text-[oklch(0.552_0.016_285.938)]">
                  Current space agents, docs, tickets - loads when entering a space
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Principles */}
        <Card className="bg-gradient-to-br from-[oklch(0.606_0.25_292.717)] to-[oklch(0.646_0.222_41.116)] text-white border-none">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2 text-white">
              <Target className="w-6 h-6" />
              Core Principles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-white/20 backdrop-blur rounded-lg">
                <h3 className="font-semibold mb-2 text-white">Self-Organizing</h3>
                <p className="text-sm text-white/90">
                  Creates its own workflows through implementation plans
                </p>
              </div>
              <div className="p-4 bg-white/20 backdrop-blur rounded-lg">
                <h3 className="font-semibold mb-2 text-white">Self-Improving</h3>
                <p className="text-sm text-white/90">
                  Learns from each interaction, extracts wisdom continuously
                </p>
              </div>
              <div className="p-4 bg-white/20 backdrop-blur rounded-lg">
                <h3 className="font-semibold mb-2 text-white">Self-Evolving</h3>
                <p className="text-sm text-white/90">
                  Adapts to user needs, generates new plans from outcomes
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}