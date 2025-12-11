# Context-First AI: Interactive Demo App
## Product Requirements Document

---

## Overview

An interactive 5-minute web demo that teaches users the "context file + AI questioning" workflow to dramatically improve their AI outputs and reduce repetitive context-setting.

---

## Target Audience

**Who they are:**
- Casual AI users frustrated by generic or unhelpful outputs
- People annoyed by time spent typing context repeatedly
- Users who constantly re-brief AI on their business/project
- People who reuse old chats and experience degraded output quality

**What they don't know:**
- How context windows work and why output quality degrades
- Best practices for context management (clearing, compressing, storing externally)
- The power of getting AI to ask questions rather than one-shot prompting

---

## Goals

### User Goals
1. Understand why their current AI workflow produces mediocre results
2. Learn a repeatable system for context management
3. Leave with actionable prompts and a reference checklist

### Product Goals
1. Deliver an "aha moment" in under 5 minutes
2. Minimize reading—prioritize animation and interaction
3. Create a standalone, shareable educational experience

---

## The Context File + AI Questioning Workflow

This demo teaches a specific workflow that solves the core problems casual AI users face.

### The Problem with Default AI Usage

Most users interact with AI like this:
1. Open a new chat
2. Type a request with minimal context
3. Get generic output
4. Try to "fix" the output by adding more details
5. Repeat across dozens of messages
6. Start a new chat later and re-explain everything from scratch

This approach fails because:
- AI has no memory between sessions
- Context gets buried in long chat histories
- Users waste time re-typing the same background information
- Output quality degrades as chats get longer (context window fills up)

### The Solution: External Context + AI-Driven Discovery

**Core Principle:** Store your context in files on your computer, not in AI chat histories. Let AI ask you questions to build that context.

**The Workflow:**

```
┌─────────────────────────────────────────────────────────────┐
│  1. CREATE: Use AI to interview you and generate a         │
│     context document (markdown file saved locally)         │
└─────────────────────────┬───────────────────────────────────┘
                          ▼
┌─────────────────────────────────────────────────────────────┐
│  2. UPLOAD: Start new chats by uploading relevant          │
│     context files before asking your question              │
└─────────────────────────┬───────────────────────────────────┘
                          ▼
┌─────────────────────────────────────────────────────────────┐
│  3. ASK: With context loaded, simple prompts yield         │
│     high-quality, specific outputs                         │
└─────────────────────────┬───────────────────────────────────┘
                          ▼
┌─────────────────────────────────────────────────────────────┐
│  4. EXTRACT: When you learn something new in a chat,       │
│     ask AI to summarize it into a document you can save    │
└─────────────────────────┬───────────────────────────────────┘
                          ▼
┌─────────────────────────────────────────────────────────────┐
│  5. UPDATE: Add extracted insights to your context         │
│     files—your knowledge compounds over time               │
└─────────────────────────┴───────────────────────────────────┘
```

**Why AI Questioning Matters:**

Instead of guessing what context to provide, users learn to prompt AI with:
> "Ask me 5 questions one-by-one to understand [topic], then create a markdown summary"

This approach:
- Lets AI identify what context it's missing
- Gives users control to steer the conversation
- Produces organized, reusable documentation
- Takes minutes instead of hours of manual writing

**Key Mental Shifts:**
| From | To |
|------|-----|
| AI as answer machine | AI as context-gathering collaborator |
| Context lives in chat history | Context lives in local files |
| Re-explain every session | Upload and go |
| Long chats = better | Fresh chats + good context = better |
| User guesses what AI needs | AI asks what it needs |

---

## Design Principles

| Principle | Implementation |
|-----------|----------------|
| Show, don't tell | Animated diagrams and mock UI over explanatory text |
| Minimal friction | Button clicks and preset options, no typing required |
| Immediate payoff | Visible difference between bad and good outputs within 45 seconds |
| Portable knowledge | User leaves with downloadable assets to apply elsewhere |

---

## Demo Theme

**Scenario:** User plays as a freelance designer managing client projects.

This framing is relatable, covers multiple use cases (emails, proposals, briefs), and doesn't require personalization or real AI calls.

---

## Flow Structure

### Scene 1: The Problem
**Duration:** ~45 seconds

**Purpose:** Demonstrate the stark difference between prompting with and without context.

**Components:**
- Split-screen layout with two mock AI chat interfaces
- Left panel: "No Context" chat
- Right panel: "With Context" chat (context doc icon visible)

**Interaction Flow:**
1. User sees both chat windows with identical prompt: "Write a project proposal for my client"
2. User clicks "Send" on left panel → generic, vague proposal streams in
3. User clicks "Send" on right panel → specific, detailed proposal streams in (references client name, project details, budget)
4. Visual highlight draws attention to the context document icon on the right
5. Brief caption: "Same prompt. Different context. Different results."

**Visual Elements:**
- Animated typing/streaming effect for AI responses
- Glowing highlight on context doc attachment
- Side-by-side comparison remains visible for a beat

---

### Scene 2: Creating Context with AI's Help
**Duration:** ~90 seconds

**Purpose:** Teach users to leverage AI's ability to ask clarifying questions and generate context documents.

**Components:**
- Mock AI chat interface (single panel)
- Sidebar showing markdown file building in real-time
- Preset answer buttons (2-3 options per question)

**Interaction Flow:**
1. Display the "magic prompt" users should learn:
   > "Ask me 5 questions one-by-one to understand my freelance design business, then create a markdown summary"
2. User clicks to send the prompt
3. AI asks Question 1 → User clicks one of 2-3 preset answers
4. AI asks Question 2 → User clicks answer (sidebar begins populating)
5. Repeat for 3 more questions (5 total)
6. AI generates markdown summary → Full document appears in sidebar
7. "Download" button animates (fake download interaction)

**Questions to Cover (example):**
1. What type of design work do you specialize in?
2. Who is your typical client?
3. What's your pricing structure?
4. What tools do you use?
5. What makes your work different from competitors?

**Visual Elements:**
- Markdown file "builds" progressively as answers are given
- Syntax highlighting in the markdown preview
- Satisfying checkmarks as each question is answered
- Download animation at the end

---

### Scene 3: Extracting Context from Existing Chats
**Duration:** ~60 seconds

**Purpose:** Show users how to rescue valuable context buried in long chat histories.

**Components:**
- Mock "old chat" transcript (scrollable, visually messy)
- Single prompt input
- Clean markdown output panel

**Interaction Flow:**
1. Show animated scroll through a long, cluttered chat transcript
2. Caption: "Your best context is buried in conversations like this"
3. Highlight the problem: scattered insights, no organization
4. User clicks to send extraction prompt:
   > "From this conversation, create a markdown file summarizing what you've learned about my client Sarah's project requirements"
5. Clean, organized markdown file appears
6. Brief comparison: messy chat → clean document

**Visual Elements:**
- Chat transcript scrolls automatically to show length/messiness
- Transformation animation from chaos to organized doc
- Key information highlighted in the output

---

### Scene 4: The Workflow in Action
**Duration:** ~60 seconds

**Purpose:** Cement the mental model and show practical applications.

**Components:**
- Animated workflow diagram
- Three mini-demo panels
- Quick click-through interactions

**Part A: The Loop Diagram**
Animated diagram showing the cyclical workflow:
```
Create Context Doc → Upload to Chat → Ask Simple Question → Get Quality Output → Extract New Learnings → Update Context Doc
```

**Part B: Three Rapid Mini-Demos**
User clicks through three quick examples:

| Upload | Prompt | Result |
|--------|--------|--------|
| Client brief doc | "Respond to this email professionally" | Contextual, on-point email |
| Brand guide doc | "Write a social media post about our sale" | On-brand, correct tone |
| Meeting notes doc | "What are the action items from this meeting?" | Accurate, complete list |

**Visual Elements:**
- Circular/loop animation for workflow diagram
- Quick transitions between mini-demos
- Visual consistency showing: upload icon → simple prompt → quality output

---

### Ending Screen: Takeaways
**Duration:** User-controlled (reference material)

**Components:**

**1. Downloadable Checklist**
- [ ] Store business/project context in markdown files on your computer
- [ ] Upload relevant context docs at the start of new chats
- [ ] Use "ask me X questions one-by-one" to let AI gather what it needs
- [ ] Extract learnings from long chats into new context docs
- [ ] Start fresh chats when context gets cluttered

**2. Copy-Paste Prompt Templates**
```
"Ask me 5 questions one-by-one to understand [TOPIC], then create a markdown summary"
```
```
"From this conversation, create a markdown file summarizing what you've learned about [TOPIC]"
```
```
"Given the context I've provided, [SIMPLE REQUEST]"
```

**3. Pro Tips Card**
- **Question suffix:** Adding "ask me X questions one-by-one" lets you steer the AI and fill gaps
- **Example requests:** Ask for "3 options labeled A, B, C" to speed up decisions
- **Voice input:** Use dictation to capture context faster than typing

---

## Success Metrics (Future)

If analytics are added later:
- Completion rate (% who reach ending screen)
- Time spent per scene
- Checklist download rate
- Return visits

---

## Out of Scope (v1)

- Real AI API calls
- User personalization / business URL input
- Email capture / newsletter signup
- Account creation
- CTA to external product

---

## Decisions

1. **Checklist format:** Downloadable PNG infographic
2. **Restart option:** Yes, include "Restart Demo" button on ending screen
3. **Progress persistence:** Store current workflow state in localStorage so progress isn't lost on page refresh (no skip option needed)

---

## Appendix: Content Details

### Scene 1 Sample Outputs

**Without Context:**
> "Here's a project proposal template for your client:
> 
> Project Proposal
> 
> Dear Client,
> 
> Thank you for considering our services. We propose to complete your project according to the following terms...
> 
> [Generic template continues]"

**With Context:**
> "Here's a project proposal for Sarah at Bloom Botanics:
> 
> Project Proposal: Brand Refresh & Website Redesign
> 
> Hi Sarah,
> 
> Following our call about refreshing Bloom Botanics' visual identity before your spring launch, here's my proposal for the logo redesign and Shopify theme customization we discussed.
> 
> Timeline: 3 weeks (delivery by March 15)
> Budget: $2,400 (per your approved range)
> 
> [Specific, actionable proposal continues]"

### Scene 2 Sample Q&A Flow

**Q1:** "What type of design work do you specialize in?"
- Option A: Brand identity and logos
- Option B: Web design and UI
- Option C: Print and packaging

**Q2:** "Who is your typical client?"
- Option A: Small local businesses
- Option B: E-commerce startups
- Option C: Established companies needing a refresh

**Q3:** "What's your general pricing structure?"
- Option A: Project-based ($500-$5000)
- Option B: Hourly ($75-150/hr)
- Option C: Retainer packages

**Q4:** "What tools do you primarily use?"
- Option A: Figma and Adobe Creative Suite
- Option B: Canva and Webflow
- Option C: Sketch and Framer

**Q5:** "What makes clients choose you over other designers?"
- Option A: Fast turnaround times
- Option B: Collaborative revision process
- Option C: Industry-specific expertise
