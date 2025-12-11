# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Interactive 5-minute web demo teaching "context file + AI questioning" workflow. Users learn to store context in local files and use AI-driven discovery instead of re-explaining context every session.

**Target:** Casual AI users who get generic outputs and waste time re-typing context.

**Theme:** User plays as freelance designer managing client projects.

## Issue Tracking

Use **bd (beads)** for ALL task tracking. No markdown TODOs.

```bash
bd ready --json          # find unblocked work
bd create "Title" -t bug|feature|task -p 0-4 --json
bd update <id> --status in_progress --json
bd close <id> --reason "Done" --json
bd sync                  # end of session
```

Always commit `.beads/issues.jsonl` with code changes.

## Architecture

Not yet implemented. PRD defines four demo scenes:
1. **Scene 1** - Split-screen comparison: with/without context
2. **Scene 2** - AI questioning flow with preset answers building markdown
3. **Scene 3** - Extract context from long chat transcript
4. **Scene 4** - Workflow diagram + three rapid mini-demos
5. **Ending** - Downloadable checklist + prompt templates

State persists in localStorage. No real AI calls (all mock responses).
