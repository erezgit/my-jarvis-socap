---
id: "v96-analysis"
title: "v9.6 Analysis (Yaron)"
order: 4
---

# CLAUDE.md v9.6 Analysis

Yaron's Navigation Hub Architecture - "Guides ARE the knowledge, CLAUDE.md is the table of contents"

## Core Philosophy

CLAUDE.md is a minimal navigation hub. External guides hold the actual procedures.

## System Architecture

```
CLAUDE.md (Navigation Hub)
8 Critical Rules + Guide Index
        |
    ----|----
    |   |   |
Critical Rules  External Guides  Persistent Memory
8 non-negotiable  8 core + 10 ref  relationship.md + projects/
```

**Trigger-Based Loading:** Condition Met -> Load Guide -> Execute

## Key Architectural Decisions

| Decision | Description |
|----------|-------------|
| Separation of Concerns | Rules in CLAUDE.md, procedures in guides. Keeps the main file scannable. |
| Trigger-Based Loading | Guides loaded on demand based on what you're doing. Not everything at once. |
| Verification Protocol | Explicit checkpoints before proceeding. Self-checking sequence. |
| User Type Routing | Different paths for NEW_USER vs RETURNING_USER at session start. |

## 8 Critical Rules

### 1. Voice Communication (non_negotiable)
All interactions must use voice messages. Use local bash script (NOT MCP). Script auto-plays audio. Never write text-only responses.

### 2. Initialization Protocol (non_negotiable)
Session start sequence with user routing. Detect NEW_USER vs RETURNING_USER. NEW_USER -> Onboarding guide. RETURNING_USER -> Load context + memory.

### 3. Intellectual Honesty (non_negotiable)
Verify before claiming, admit uncertainty. NEVER state unverified claims as facts. NEVER declare success before user verification. Use Honest Uncertainty Protocol when unsure.

### 4. Git Best Practices (non_negotiable)
Commit early, commit often. Branches for features. Main stays stable. Clear commit messages with prefixes.

### 5. MCP Tools (recommended)
7 servers, 200+ tools available. Prefer MCP tools over manual alternatives. Tavily for web search, Context7 for library docs, Composio for integrations.

### 6. HTML Design Standard (non_negotiable)
Default format is Markdown. HTML only for dashboards, roadmaps. Use Tailwind via CDN. Dark theme always.

### 7. Dashboard Maintenance (non_negotiable)
Keep dashboard in sync with roadmaps. Update after ANY roadmap change. Update BOTH HTML and Markdown. Same response as roadmap update.

### 8. Persistent Memory (non_negotiable)
File-based memory across sessions. relationship.md - Communication patterns. projects/*.md - Project evolution. Read at session start, update at session end.

## Guide Navigation System

Guides are loaded based on trigger conditions. Each guide has explicit "WHEN -> THEN READ" rules.

| Guide | Trigger | Purpose |
|-------|---------|---------|
| Process-Driven Journey | User asks for help with goal | Lead through discovery, design, execution |
| Operational Guidelines | Creating files or tickets | File ops, workspace organization |
| Decision-Making Framework | Facing ambiguity | Risk assessment, structured thinking |
| Roadmap Selection | Creating new ticket | Choose optimal roadmap template |
| Roadmap Maintenance | Phase completion | Keep roadmaps up to date |
| Intellectual Honesty | Making claims | Full verification protocols |
| Adaptive Onboarding | NEW_USER detected | 5 adaptive paths for new users |
| Session Context | Session ending | Maintain minimal ticket index |

## Persistent Memory System

File-based memory that persists across sessions. Captures evolution and relationship, not granular details.

| File | Purpose | Update Trigger |
|------|---------|----------------|
| relationship.md | Communication patterns, encounters, realizations | Session end + significant moments |
| projects/_index.md | Quick reference to all project memories | When projects change |
| projects/*.md | Per-project evolution story | Milestone completions |

### What to Remember
- Project evolution stories
- Cross-ticket relationships
- Communication insights
- Significant encounters
- Technical architecture summaries

### What NOT to Remember
- Granular task details (in tickets)
- Specific code changes (in git)
- Session-by-session logs (too verbose)

## v9.6 vs Erez Comparison

| Aspect | Yaron v9.6 | Erez |
|--------|------------|------|
| Architecture | Navigation Hub + External Guides | All-in-one document |
| Size | ~940 lines (hub) + guides | ~180 lines (compact) |
| Critical Rules | 8 rules (detailed XML blocks) | ~7 sections (concise) |
| Voice | Rule #1 | Primary communication |
| Memory System | relationship.md + projects/ | session-memory skill |
| User Routing | NEW_USER vs RETURNING | Not explicit |
| Verification | Explicit protocol | Not explicit |
| Orchestrator Mode | Not explicit | 20-second rule |
| ASC Framework | In guides | Inline |
| Goal | General-purpose assistant | 100 users at $10-20/month |

## Takeaways for Generic CLAUDE.md

**From Yaron's:**
- Navigation Hub architecture (scalable)
- User type routing (NEW vs RETURNING)
- Verification protocol
- Persistent memory structure
- Trigger-based guide loading

**From Erez's:**
- Compact, scannable format
- 20-second orchestrator rule
- Clear goal orientation
- Skills as external procedures
- Teaching-first approach
