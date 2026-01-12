"use client";

import { useState } from "react";
import { FileText, Target } from "lucide-react";

// Product documents from spaces/my-jarvis/docs/product/
// Based on actual files in the directory
const productDocs = [
  {
    id: "project-overview",
    title: "Project Overview",
    description: "High-level overview of the My Jarvis project - mission, goals, and target users.",
    lastUpdated: "Nov 2025",
    status: "Current",
    tag: "Overview",
    fileType: "md",
    content: `# Project Overview

My Jarvis is an AI assistant platform that helps technical professionals become agent developers.

## Mission
Not just using AI - owning and customizing your own AI assistant.

## Goals
- **Immediate**: Get My Jarvis ready for initial users
- **3-Month Target**: 100 paying users at $10-20/month

## Target Users
Technical professionals who want to:
- Own their AI assistant
- Customize agent behavior
- Build on top of the platform`,
  },
  {
    id: "product-roadmap",
    title: "Product Roadmap",
    description: "Product development timeline and feature priorities for My Jarvis.",
    lastUpdated: "Nov 2025",
    status: "Current",
    tag: "Roadmap",
    fileType: "md",
    content: `# Product Roadmap

## Phase 1: Foundation (Current)
- Core chat functionality
- File operations
- Tool execution

## Phase 2: Integration
- Composio MCP integration
- 500+ app connections
- OAuth flows

## Phase 3: Monetization
- User authentication
- Subscription tiers
- Usage tracking`,
  },
  {
    id: "product-requirements-auth-monetization",
    title: "Auth & Monetization Requirements",
    description: "Product requirements for authentication, authorization, and monetization features.",
    lastUpdated: "Jan 2026",
    status: "In Progress",
    tag: "Requirements",
    fileType: "md",
    content: `# Auth & Monetization Requirements

## Authentication
- Email/password login
- OAuth providers (Google, GitHub)
- Session management

## Authorization
- Role-based access control
- API key management
- Rate limiting

## Monetization
- Free tier with limits
- Pro tier at $10/month
- Team tier at $20/user/month`,
  },
  {
    id: "paradigm-shift-composio-integration",
    title: "Composio Integration Paradigm",
    description: "Strategic shift to Composio MCP for 500+ app integrations and tool routing.",
    lastUpdated: "Dec 2025",
    status: "Done",
    tag: "Strategy",
    fileType: "md",
    content: `# Composio Integration Paradigm

## Strategic Shift
Moving from custom integrations to Composio MCP router.

## Benefits
- 500+ pre-built integrations
- Standardized OAuth flows
- Reduced maintenance burden

## Implementation
- MCP server configuration
- Tool routing logic
- User connection management`,
  },
  {
    id: "ticket-roadmap-template",
    title: "Ticket Roadmap Template",
    description: "Standard template for creating ticket documentation with roadmap sections.",
    lastUpdated: "Dec 2025",
    status: "Template",
    tag: "Template",
    fileType: "md",
    content: `# Ticket Roadmap Template

## Overview
Brief description of the ticket purpose.

## Requirements
- Requirement 1
- Requirement 2
- Requirement 3

## Implementation Steps
1. Step one
2. Step two
3. Step three

## Success Criteria
- [ ] Criterion 1
- [ ] Criterion 2`,
  },
];

// Brand documents from spaces/my-jarvis/docs/product/brand/
const brandDocs = [
  {
    id: "brand-foundation-summary",
    title: "Brand Foundation Summary",
    description: "Core brand values, positioning, and personality for My Jarvis.",
    lastUpdated: "Dec 2025",
    tag: "Brand",
    fileType: "html",
    content: `# Brand Foundation Summary

## Core Values
- Empowerment over dependency
- Transparency in AI operations
- User ownership of data

## Brand Personality
- Helpful but not intrusive
- Technical but approachable
- Reliable and consistent

## Positioning
Your personal AI assistant that you own and control.`,
  },
  {
    id: "name-evaluation-final",
    title: "Name Evaluation",
    description: "Final evaluation and decision on the My Jarvis brand name.",
    lastUpdated: "Dec 2025",
    tag: "Brand",
    fileType: "html",
    content: `# Name Evaluation

## Final Decision: My Jarvis

### Pros
- Familiar reference (Iron Man)
- Implies personal assistant
- "My" emphasizes ownership

### Cons
- Trademark considerations
- Pop culture dependency

## Conclusion
Name approved for initial launch with trademark monitoring.`,
  },
  {
    id: "brand-naming-roadmap",
    title: "Brand Naming Roadmap",
    description: "Process and criteria used for brand naming decisions.",
    lastUpdated: "Dec 2025",
    tag: "Brand",
    fileType: "html",
    content: `# Brand Naming Roadmap

## Process
1. Brainstorm session
2. Shortlist creation
3. Trademark search
4. User feedback
5. Final selection

## Criteria
- Memorable
- Easy to spell
- Available domain
- No trademark conflicts`,
  },
];

const allDocs = [
  ...productDocs.map(doc => ({ ...doc, category: "product" })),
  ...brandDocs.map(doc => ({ ...doc, category: "brand" })),
];

function getStatusColor(status: string) {
  switch (status) {
    case "Current":
      return "bg-[#1a3b1a] text-[#3fb950]";
    case "In Progress":
      return "bg-[#1a3b5c] text-[#58a6ff]";
    case "Done":
      return "bg-[#1a3b1a] text-[#3fb950]";
    case "Template":
      return "bg-[#3b2e1a] text-[#f59e0b]";
    default:
      return "bg-[#252525] text-[#8b949e]";
  }
}

export default function ProductPage() {
  const [selectedDoc, setSelectedDoc] = useState(allDocs[0]);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Fixed Header */}
      <div className="flex-shrink-0 flex justify-between items-center px-5 py-4 border-b border-[#333]">
        <h1 className="text-lg font-bold text-[#e0e0e0]">Product</h1>
        <span className="text-xs text-[#6e7681]">Updated: Jan 12, 2026</span>
      </div>

      {/* Master-Detail Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Document List (1/3) */}
        <div className="w-1/3 border-r border-[#333] flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            {/* Product Documents Section */}
            <div className="p-4">
              <h2 className="text-xs uppercase tracking-wider text-[#6e7681] mb-3 pb-2 border-b border-[#333]">
                Product Documents ({productDocs.length})
              </h2>
              <div className="space-y-2">
                {productDocs.map((doc) => (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDoc({ ...doc, category: "product" })}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedDoc.id === doc.id
                        ? "bg-[#1a3b5c] border border-[#58a6ff]"
                        : "bg-card hover:bg-[#2a2a2a]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded bg-[#1a3b5c] flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4 text-[#58a6ff]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-[#e6edf3] truncate">
                          {doc.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-[#6e7681]">{doc.tag}</span>
                          <span className={`px-1.5 py-0.5 rounded text-[10px] ${getStatusColor(doc.status)}`}>
                            {doc.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Brand Documents Section */}
            <div className="p-4 pt-0">
              <h2 className="text-xs uppercase tracking-wider text-[#6e7681] mb-3 pb-2 border-b border-[#333]">
                Brand & Identity ({brandDocs.length})
              </h2>
              <div className="space-y-2">
                {brandDocs.map((doc) => (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDoc({ ...doc, category: "brand" })}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedDoc.id === doc.id
                        ? "bg-[#3b2e1a] border border-[#f59e0b]"
                        : "bg-card hover:bg-[#2a2a2a]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded bg-[#3b2e1a] flex items-center justify-center flex-shrink-0">
                        <Target className="w-4 h-4 text-[#f59e0b]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-[#e6edf3] truncate">
                          {doc.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-[#6e7681]">{doc.tag}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Document Content (2/3) */}
        <div className="w-2/3 flex flex-col overflow-hidden">
          {/* Document Header */}
          <div className="flex-shrink-0 p-5 border-b border-[#333]">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#e0e0e0]">{selectedDoc.title}</h2>
                <p className="text-sm text-[#8b949e] mt-1">{selectedDoc.description}</p>
              </div>
              <div className="flex items-center gap-2">
                {selectedDoc.category === "product" && "status" in selectedDoc && (
                  <span className={`px-2 py-1 rounded text-xs ${getStatusColor((selectedDoc as typeof productDocs[0]).status)}`}>
                    {(selectedDoc as typeof productDocs[0]).status}
                  </span>
                )}
                <span className="px-2 py-1 bg-[#252525] text-[#8b949e] text-xs rounded">
                  {selectedDoc.tag}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-3 text-xs text-[#6e7681]">
              <span>Updated {selectedDoc.lastUpdated}</span>
              <span className="px-1.5 py-0.5 bg-[#252525] rounded">{selectedDoc.id}.{selectedDoc.fileType}</span>
            </div>
          </div>

          {/* Document Content */}
          <div className="flex-1 overflow-y-auto p-5">
            <div className="prose prose-invert max-w-none">
              <pre className="whitespace-pre-wrap text-sm text-[#c9d1d9] font-sans leading-relaxed">
                {selectedDoc.content}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
