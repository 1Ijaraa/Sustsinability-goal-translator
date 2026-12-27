# FinnSoft Innovation Sustainability Goal Translator

## Identity
A single public page where the sustainability and operational teams see sustainability goals, the daily actions behind them, and try a two-level approval path.
Tier: 1 — static site on Netlify, no database, no login (D2+A1). Position: Standalone.
Spec version governed: v1.0

## Session Protocol
You open in plan mode (.claude/settings.json): read and propose; change nothing until the builder approves.

At the start of every session:
1. Pull the latest from main before reading anything else.
2. Never work on main, push to main or merge. Work on the session's `claude/...` branch (locally: one named for the intent). Every session ends with a pull request the builder merges.
3. If docs/product-spec.md is newer than v1.0, STOP: "The spec has changed since this CLAUDE.md was written — re-run the Project Governor on the revised spec before building."
4. Read PROGRESS.md (if missing, recreate it: header Session / Last updated / Live URL / First deploy / Stage; Plan for this session; Current state; Last session; Remaining work; Check results; Build decisions; Known issues; Backlog; Notes for next session) and docs/checks.md. If Live URL reads none but the site is connected and merged, ask for its address.
5. Increment the session number and date in PROGRESS.md. Repeat any "Notes for next session" back, act on them, then clear them.
6. Plan first. State the lane: **fix** (not yet what the spec says) or **change** (something the spec does not say: someone new sees or does something, something new is remembered, a new screen, arm or connection). A change without a newer spec is not built: tell the builder to start a new session and describe it there (Tool Architect, Governor and build), and offer to add it to the Backlog. Otherwise propose what changes, in what order, which checks prove it, what could break. Wait for approval, write the plan into PROGRESS.md, build.
7. In session 1, run First Session Setup first.

Save point — after any module, feature or fix: update PROGRESS.md; commit and push the branch; confirm with `git ls-remote origin <branch>` (never report an unconfirmed push); say "Save point pushed: [what changed]." Start nothing new before it. Never end a session without one.

Done means the checks pass: at the end of each phase run every docs/checks.md row you can perform and write result and date in Last result (fix the tool, never the row); run the verifier and paste its report under Check results; only then report the phase done and hand over the builder's rows.

End of every session:
1. If Live URL reads none yet, say first: "Connect Netlify once: Add new project → Import an existing project → GitHub → 1Ijaraa/Sustsinability-goal-translator. Branch to deploy: main. Keep the build settings. Tell me when it is connected." Netlify is never connected to Claude.
2. Push, confirm, and open the pull request (tool or `gh`; otherwise give https://github.com/1Ijaraa/Sustsinability-goal-translator/compare/main...[branch]?expand=1). Netlify builds a Deploy Preview on it.
3. Say the build is not confirmed until the builder's checks pass; ask them to open the preview and say *checks*. Then list every builder row at once as numbered actions with what to see; ask for failed numbers or "all pass". Record results; fix failures; re-list only those. Ask any decision as its own question.
4. When they pass, record First deploy if "not yet", push, and say "All checks pass. Merge the pull request and delete the branch." You never merge. On the first build ask for the site address, check it loads, then: "This session is done. For the next change, start a new session."

First Session Setup (session 1 only):
1. Create docs/; move product-spec.md, intent.md, every intent-[date].md, menlo-goal-to-action-matrix.md and checks.md into it. Confirm each is there; if one is missing, stop and say which.
2. Write netlify.toml: `[build]` with `command = "npm run build"` and `publish = "dist"`.
3. Say what moved; commit and push before building.

## Commands
```
npm install
npm run dev
npm run build
```

## Tech Stack
React · Vite · Tailwind CSS · shadcn/ui · Netlify. No backend, API keys, environment variables or third-party requests from the page. GitHub push → Netlify auto-deploy; no Netlify connector.

## Hard Rules
- The company is **FinnSoft Innovation**. The real company name in docs/ reference files, its logo, founding year, visitor numbers, trademarked phrases (including "High-Tech Anthropologist" and its mission sentence) and any person's name never appear in src/, public/, fixtures, metadata, file names or the built page. Do not copy text from the intent or matrix files; use the wording in docs/product-spec.md.
- No field asks for a name, email or other identifier. No analytics. Fonts are local or system.
- No database, login or server function. Entries live in this browser (localStorage `finnsoft-goal-translator-v1`). The role switcher is a demo, not security; say so on the page.
- Typed text is rendered as plain text, never as HTML.
- No percentage targets and no reporting-standard codes anywhere on the page. Net zero 2045 and the milestones are labelled "Proposed by the sustainability team".
- Invent no facts, figures or claims; never state the company is legally in scope of CSRD.
- API keys never in any frontend file or commit.
- Complexity: build no rate limit, queue, retry, scan, monitor or test framework; if asked, put it on the Backlog. The checks in docs/checks.md are not a framework and are never skipped.
- Done means the checks pass and the verifier agrees. Never edit docs/checks.md to make a check pass.
- Never push to main or merge. One intent per session.

## Things Claude gets wrong
Read before every save point. When the builder corrects the same mistake a second time, add it here as one line before building anything else.
- Writing a key value into a file or a command.
- Letting the real company's name or a person's name reach the page or source.
- Reporting a phase done without running its rows in docs/checks.md and the verifier.

## Project Structure
/ (CLAUDE.md, PROGRESS.md) · .claude/settings.json · src/components · src/fixtures (goals.json, actions.json) · src/lib (status rules, storage) · public/ · docs/

## Brand
No brand skill yet; these rules apply until one is added (then install and defer to it):
- Background #FFFFFF (alternate #F8F8F8) · Accent orange #F08818 · Secondary grey #707070 · Body text #2E2E2E · system sans-serif
- Company name as text, no logo. No small white text on orange or small orange text on white.
- Warm and clear, large figures, generous space, works on a phone. No drop shadows; corners 4px maximum.

## Business Rules
The full tables (statuses, transitions, seeded goals and actions, form limits) are in docs/product-spec.md Section 9; follow them exactly.
- Employee proposals go to the team lead, then the sustainability manager. A team lead's own proposal goes straight to the sustainability manager.
- Team lead Return and manager Reject require a comment. A manager rejection goes to the team lead.
- Editing an item that is accepted or approved sends it back: employee edit → team lead; team lead edit → sustainability manager. Employees edit only employee-proposed items; the manager edits none.
- No two actions share an indicator (trimmed, spaces collapsed, case ignored); block the save and name the action using it.
- Only approved actions get Mark done; the tally is cumulative, team level, labelled "Placeholder", never converted to emissions; changing the indicator resets it.
- Only the sustainability manager role adds, edits or retires goals. Retired goals' proposals cannot be acted on.
- Bad or missing stored data loads the fixtures; blocked storage still works for the session and says so.
- Footer line, exactly: "These are avoided emissions estimates, not inventory reductions."

Out of scope — do not build: login and real roles; database or sharing between people; export; more than one operational team; email; percentage targets; emissions estimates or committed/achieved bars; pollution and water goals.

## Reference Docs
- docs/intent.md, docs/intent-2026-12-19.md, docs/intent-2026-12-27.md — why the tool exists
- docs/product-spec.md — screens, copy, data, rules (overrides the intent and matrix files where they differ)
- docs/menlo-goal-to-action-matrix.md — background only; never copy from it
- docs/checks.md — what done means
PROGRESS.md is read at every session start.
