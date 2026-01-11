"use client";

import { ChevronRight, Cpu, Zap, Clock, Users, GitBranch, Code, Terminal, FileText, TestTube, Brain, Target } from "lucide-react";

export function ResearchSummaryPage({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  return (
    <div className="min-h-screen bg-background px-4 py-8 md:px-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">QUAlibrate Research Summary</h1>
          <p className="text-lg text-muted-foreground">
            Understanding Quantum Machines' revolutionary calibration framework
          </p>
        </div>

        {/* What is QUAlibrate */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Cpu className="w-6 h-6 text-primary" />
            What is QUAlibrate?
          </h2>
          <div className="bg-card rounded-lg border p-6 space-y-4">
            <p className="text-muted-foreground">
              QUAlibrate is Quantum Machines' open-source framework that transforms quantum computer calibration 
              from a collection of isolated scripts into a modular, collaborative system.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground">Lightning Fast</h3>
                  <p className="text-sm text-muted-foreground">140 seconds for multi-qubit calibration vs hours traditionally</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <GitBranch className="w-5 h-5 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground">Graph-Based</h3>
                  <p className="text-sm text-muted-foreground">Nodes represent operations, connected into workflows</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Challenge */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-foreground mb-4">The Calibration Challenge</h2>
          <div className="space-y-4">
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">Current Pain Points</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• 100-qubit calibration from scratch: <span className="font-semibold">2 days</span></li>
                <li>• Routine recalibration: <span className="font-semibold">1+ hours</span></li>
                <li>• Isolated Python scripts with no reusability</li>
                <li>• Manual parameter tuning requiring deep physics expertise</li>
                <li>• Frequent recalibration needed due to quantum drift</li>
              </ul>
            </div>
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">QUAlibrate Solution</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Full calibration in <span className="font-semibold">under 10 minutes</span></li>
                <li>• Modular, reusable calibration nodes</li>
                <li>• Parallel multi-qubit execution</li>
                <li>• Web interface with real-time visualization</li>
                <li>• Open-source community contributions</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Technical Architecture */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Technical Architecture</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-card rounded-lg border p-4">
              <Code className="w-8 h-8 text-primary mb-2" />
              <h3 className="font-semibold text-foreground mb-2">Calibration Nodes</h3>
              <p className="text-sm text-muted-foreground">
                Python scripts encapsulated as QualibrationNode objects. Each handles specific operations like spectroscopy or gate tuning.
              </p>
            </div>
            <div className="bg-card rounded-lg border p-4">
              <GitBranch className="w-8 h-8 text-primary mb-2" />
              <h3 className="font-semibold text-foreground mb-2">Calibration Graphs</h3>
              <p className="text-sm text-muted-foreground">
                Directed graphs combining nodes into complex workflows with intelligent traversal algorithms.
              </p>
            </div>
            <div className="bg-card rounded-lg border p-4">
              <Brain className="w-8 h-8 text-primary mb-2" />
              <h3 className="font-semibold text-foreground mb-2">QUAM Integration</h3>
              <p className="text-sm text-muted-foreground">
                Quantum Abstract Machine creates digital twins of quantum systems for hardware-agnostic workflows.
              </p>
            </div>
          </div>
        </section>

        {/* Business Impact */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Industry Adoption</h2>
          <div className="bg-card rounded-lg border p-6">
            <div className="flex items-start gap-3 mb-4">
              <Users className="w-5 h-5 text-primary mt-1" />
              <div>
                <h3 className="font-semibold text-foreground">Leading Organizations Using QUAlibrate</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  Oxford Quantum Circuits, Qolab, Quantum Elements, Academia Sinica, Diraq
                </p>
              </div>
            </div>
            <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
              "QUAlibrate has been transformative... completing full calibrations in less than 10 minutes"
              <footer className="text-sm mt-2 not-italic">— Oxford Quantum Circuits</footer>
            </blockquote>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t">
          <button
            onClick={() => onNavigate('welcome')}
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            ← Back to welcome
          </button>
          <button
            onClick={() => onNavigate('practical-implementation')}
            className="flex items-center gap-1 text-sm text-primary hover:underline"
          >
            Continue to practical implementation
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function PracticalImplementationPage({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  return (
    <div className="min-h-screen bg-background px-4 py-8 md:px-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">Practical Implementation with Jarvis</h1>
          <p className="text-lg text-muted-foreground">
            How Jarvis accelerates your Python calibration node development
          </p>
        </div>

        {/* The Opportunity */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Target className="w-6 h-6 text-primary" />
            The Immediate Opportunity
          </h2>
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
            <p className="text-foreground mb-4">
              <span className="font-semibold">Your current workflow:</span> Quantum engineers manually write Python calibration scripts, 
              spending hours on boilerplate code, error handling, and documentation.
            </p>
            <p className="text-foreground">
              <span className="font-semibold">With Jarvis:</span> Describe what you want to achieve in natural language, 
              and get production-ready calibration nodes in minutes, not hours.
            </p>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-foreground mb-4">How Jarvis Helps You Today</h2>
          <div className="space-y-4">
            <div className="bg-card rounded-lg border p-6">
              <div className="flex items-start gap-3">
                <Terminal className="w-5 h-5 text-primary mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-2">Intelligent Code Generation</h3>
                  <div className="bg-muted/50 rounded p-3 font-mono text-sm mb-3">
                    "Create a Rabi experiment calibration node for transmon qubits"
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Jarvis generates complete Python node with QualibrationNode class, QUA pulse sequences, 
                    parameter sweeps, data collection, and error handling.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg border p-6">
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-primary mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-2">Automatic Documentation</h3>
                  <p className="text-sm text-muted-foreground">
                    Every node comes with physics explanations, parameter descriptions, usage examples, 
                    and integration instructions - all generated automatically.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg border p-6">
              <div className="flex items-start gap-3">
                <TestTube className="w-5 h-5 text-primary mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-2">Test Generation</h3>
                  <p className="text-sm text-muted-foreground">
                    Jarvis creates comprehensive test suites, validates parameter ranges, 
                    and ensures your calibration nodes work correctly before deployment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Implementation Path */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Step-by-Step Implementation</h2>
          <div className="space-y-3">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                1
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">Phase 1: Development Acceleration (Now)</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Start with one calibration type (e.g., Rabi experiments). Jarvis generates templates, 
                  handles boilerplate, and accelerates development by 5-10x.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/70 text-primary-foreground flex items-center justify-center text-sm font-semibold">
                2
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">Phase 2: Pattern Learning (3-6 months)</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Jarvis learns from your codebase, identifies optimization opportunities, 
                  and suggests improvements based on successful patterns.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/40 text-foreground flex items-center justify-center text-sm font-semibold">
                3
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">Phase 3: Intelligent Assistance (6-12 months)</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Predictive parameter tuning, anomaly detection, cross-system learning, 
                  and autonomous optimization suggestions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Example Code */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Example: Generated Calibration Node</h2>
          <div className="bg-muted/30 rounded-lg p-4 font-mono text-sm overflow-x-auto">
            <pre className="text-muted-foreground">
{`from qualibrate import QualibrationNode
from qm.qua import *

class RabiExperiment(QualibrationNode):
    def __init__(self, qubit_id):
        super().__init__(name=f"rabi_{qubit_id}")
        self.qubit_id = qubit_id
        
    def run(self, amplitudes):
        """Execute Rabi experiment with amplitude sweep"""
        with program() as rabi_prog:
            # QUA implementation generated by Jarvis
            n = declare(int)
            I = declare(fixed)
            Q = declare(fixed)
            
            with for_(n, 0, n < len(amplitudes), n + 1):
                play("pi_pulse" * amplitudes[n], "qubit")
                measure("readout", "resonator", None, 
                       demod.full("cos", I), 
                       demod.full("sin", Q))
                save(I, "I")
                save(Q, "Q")
                
        # Execute and analyze
        results = self.execute(rabi_prog)
        self.results = self.analyze_rabi(results)
        return self.results`}
            </pre>
          </div>
        </section>

        {/* Value Proposition */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-foreground mb-4">The Bottom Line</h2>
          <div className="bg-card rounded-lg border p-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-foreground mb-3">Without Jarvis</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 2-3 hours per calibration node</li>
                  <li>• Manual boilerplate coding</li>
                  <li>• Inconsistent documentation</li>
                  <li>• Limited knowledge sharing</li>
                  <li>• Repetitive pattern implementation</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-3">With Jarvis</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 10-20 minutes per calibration node</li>
                  <li>• Automated code generation</li>
                  <li>• Comprehensive documentation</li>
                  <li>• Knowledge captured and shared</li>
                  <li>• Pattern recognition and reuse</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 p-4 bg-primary/10 rounded-lg">
              <p className="text-center font-semibold text-foreground">
                Result: 5-10x faster development, better code quality, accelerated innovation
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="mb-10">
          <div className="bg-primary/5 border-2 border-primary/20 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Transform Your Development?</h2>
            <p className="text-muted-foreground mb-6">
              Let's start with a single calibration type and prove the value. 
              Pick your most time-consuming calibration routine, and we'll show you 
              how Jarvis can accelerate its development today.
            </p>
            <div className="inline-flex items-center gap-2 text-primary font-semibold">
              <Brain className="w-5 h-5" />
              <span>The key insight: We're not replacing quantum physicists.</span>
            </div>
            <p className="text-primary font-semibold mt-2">
              We're helping quantum physicists write better code faster.
            </p>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t">
          <button
            onClick={() => onNavigate('research-summary')}
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            ← Back to research summary
          </button>
          <button
            onClick={() => onNavigate('welcome')}
            className="flex items-center gap-1 text-sm text-primary hover:underline"
          >
            Back to welcome
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}