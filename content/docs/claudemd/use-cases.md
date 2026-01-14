---
id: "use-cases"
title: "Use Cases & Definition"
order: 1
---

# Use Cases & CLAUDE.md Definition

Defining what generic vs specific means for our product.

## The Problem

Our product is too general. We need to define what CLAUDE.md (the brain) should be for MVP. Skills are easier - we can have many and users pick what they need. But CLAUDE.md is ONE thing that defines how Jarvis thinks and operates.

## The Question

| Approach | Description |
|----------|-------------|
| Generic CLAUDE.md | One brain that adapts to any domain. Helps user define and achieve goals through consultation, using all available skills. |
| Specific CLAUDE.md | Specialized brain per profession/use case. Deep understanding of workflows, terminology, and patterns for that domain. |

## Our Users

### Guy (Multi-Domain) - Generic Type
- Work - People Management: Evaluation procedures, performance reviews
- Side Project - Business Analysis: Forecasting, planning, analysis
- Personal - Trip Planning: Research destinations, plan itineraries
- Hobby - Surfboards: Product research, content creation

### Engineer - Specific Type
Discovery -> Product -> Architecture -> Implementation Plan -> Code Execution -> Testing (cycles back)

### Therapist - Specific Type
- Session Notes: Summarize patient conversations
- Action Items: Create follow-ups for next meetings
- Research: Study materials, new techniques
- Content Creation: Marketing, teaching materials, images

### Store Manager - Specific Type
- Operations: Daily management tasks
- Inventory: Stock management, ordering
- Staff: Scheduling, training
- Reporting: Sales analysis, forecasting

## Key Insight

It's not just about CLAUDE.md - it's about what we want Jarvis to DO and BE.

### The Dynamic Approach

Multiple CLAUDE.md templates. The first CLAUDE.md focuses on:

1. Give user a good first impression immediately
2. Teach them what Jarvis can do
3. Understand what the user needs
4. Switch to the right CLAUDE.md template based on identified needs

### Self-Updating CLAUDE.md

Jarvis can update its own CLAUDE.md as it learns more about the user. Start with identification, switch to template, personalize over time.

## CLAUDE.md Templates

| Template | Purpose |
|----------|---------|
| Onboarding | First contact. Identify user, teach capabilities, understand needs, route to right template. |
| Generic Multi-Domain | For users like Guy with multiple unrelated domains. Goal-oriented, adaptable. |
| Specific Workflows | Engineer, Therapist, Store Manager, etc. Deep domain knowledge. |

## Capabilities Today

What Jarvis can do right now:

### File Operations
Read, write, update, rename, delete files and folders.

### Web & Search
Search the web for information, research topics, find documentation.

### Bash / Terminal
Full terminal access: Run Python scripts, read file system, git operations, npm/yarn commands, Docker, system commands.

### Voice (TTS)
Jarvis can speak responses using text-to-speech. Voice-first interaction.

### Composio - Hundreds of Apps
Gmail, Google Calendar, Google Drive, Google Sheets, Google Analytics, Google Meet transcripts - and hundreds more available to connect.

**The Power:** With file ops + bash + web search + voice + Composio, Jarvis can theoretically do almost anything. The question isn't capability - it's how we guide and focus these capabilities through CLAUDE.md.
