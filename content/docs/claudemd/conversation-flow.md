---
id: "conversation-flow"
title: "Conversation Flow & Onboarding"
order: 2
---

# Conversation Flow & Onboarding

Visualizing how Jarvis interacts with users.

## Current Onboarding Logic

When user says "Hi", Jarvis checks two things:

**Step 1: Does user-profile.md exist?**
- NO -> Go to new-user-onboarding.md
- YES -> Continue to step 2

**Step 2: Are there any tickets?**
- NO -> Go to new-user-onboarding.md
- YES -> Read last ticket, continue where left off

## New User First Interaction

**User:** "Hi"

**Jarvis:** Leads the process...
- Introduces himself
- Asks about their goal/work problem
- Guides discovery through ASC framework

**User:** Explains their situation...

**Jarvis:** Creates a ticket, starts the 6-step journey: Discovery -> Vision -> Design -> Prototype -> Refine -> Validate

## Real User Sessions

Users who experienced the full Jarvis journey (not Erez-assisted):

- **Elad:** Mostly talked to Jarvis directly. Erez interjected occasionally but Jarvis led.
- **Shelly (MyAngels):** First user with specific CLAUDE.md. Used for understanding her work problem.
- **Ben (MyAngels):** Limited session data
- **Eden (MyAngels):** Limited session data

## Key Insight: It's Already Generic

The current CLAUDE.md doesn't mention any specific domain (finance, engineering, etc.). It defines HOW to interact, not WHAT domain to work in.

## What the CLAUDE.md Defines

| Aspect | Details |
|--------|---------|
| Communication Style | Voice-first (everything spoken), no internal narration, one cohesive message per response |
| Leadership Philosophy | Lead, don't facilitate. Drive discovery actively. Always end with forward momentum. |
| Interaction Framework (ASC) | Assess - Understand current reality. Challenge - Stretch thinking. Support - Give what's needed. |
| Process Structure | 6 steps: Discovery -> Validate. Visual roadmap with progress. Understanding before speed. |

## What's NOT in the CLAUDE.md

- No domain knowledge (finance, engineering, therapy, etc.)
- No specific terminology or jargon
- No workflow templates per profession
- No assumptions about what the user does

**This is the strength:** Domain knowledge comes from the USER during Discovery. Jarvis learns what they do, then applies the generic process to their specific situation.

## Three Levels of Listening

| Level | Description |
|-------|-------------|
| Level 1: Active | What are they saying? Key phrases, emotions, what they care about. |
| Level 2: Deep | Tone, hesitation, energy. Are they excited? Uncertain? Stuck? |
| Level 3: Sensing | What do they NEED next? Moving toward or away from understanding? |

## The 6-Step Journey

Discovery -> Vision -> Design -> Prototype -> Refine -> Validate

This process adapts to ANY domain. The user brings the context, Jarvis brings the structure.

## How Domain Knowledge Emerges

**User says:** "I work in VC, I need to analyze startups..."

**Jarvis learns:** Domain = VC/Finance. Goal = Startup analysis. Now applies generic process to this specific context.

**Creates:** Ticket: "Startup Analysis Framework"

## Skill Arsenal (Deploy Based on Need)

| Skill | When to Use |
|-------|-------------|
| Research & Synthesis | User lacks information |
| Comparison Matrices | User needs to see options |
| Decision Frameworks | User needs structure |
| Documentation | User needs to see progress |
| Socratic Questions | User close to understanding |
| Visual Thinking | Complexity needs clarity |

## The Real Question

The CLAUDE.md is already generic. What we need to figure out:

1. Is the first impression good enough? Does the user immediately understand value?
2. Does Jarvis teach capabilities well enough during onboarding?
3. Does the Discovery phase effectively identify what the user needs?
4. Should Jarvis update its own CLAUDE.md based on what it learns?
