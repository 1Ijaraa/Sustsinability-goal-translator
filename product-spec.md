# Product Spec — FinnSoft Innovation Sustainability Goal Translator

**Version:** 1.0
**Date:** 27 December 2026
**Author:** Larry Abdullai
**Status:** Confirmed

---

## Section 1 — Tool Summary

**Tool name:** FinnSoft Innovation Sustainability Goal Translator

**What it does:** A single-page portal that shows the company's sustainability goals, why they matter, and how daily operational actions contribute to them. It includes a clickable, two-level approval path for proposing new actions.

**Who uses it:** The sustainability team and the operational team (developers, design researchers, project managers, operations/IT, workshop hosts) of a software company.

**Why it exists:** A company-level sustainability goal stays abstract at operational level, so employees cannot see how their daily choices affect it. The page must be understandable without anyone walking a visitor through it.

**Build status:** First build — no prior version. (An earlier paper spec is mentioned in `intent-2026-12-19.md`; it was never built. Its decisions are carried into this spec.)

**Naming rule (hard rule):** The company is called **FinnSoft Innovation** everywhere in the built tool. The reference files in this repo name the real company they came from. That name, its logo, its founding year, its visitor numbers, its trademarked phrases (including "High-Tech Anthropologist" and its mission sentence) and any person's name must not appear in the built page, its source code, its fixtures, its metadata or its file names.

---

## Section 2 — Classification

### Data Model

**Decision:** D2

| Label | What it means | This tool? |
|-------|--------------|-----------|
| D1 — Hardcoded | All data is written into the code by the developer. | No |
| D2 — Session | Data enters the tool during use. No database. | Yes |
| D3 — Persisted | Data is written to a database. Supabase is required. | No |

**Reason:** Visitors type in goals and actions, but the MVP has no database. As a convenience, entries are kept in the same browser (localStorage) so a refresh does not lose them. Nothing is shared between people or devices.

**D3 triggers:** none apply. No entry has to be seen by another person on another device. That changes the day the approval path is used for real (see Section 12).

### Access Model

**Decision:** A1

| Label | What it means | This tool? |
|-------|--------------|-----------|
| A1 — Public | Anyone with the URL can use it. No login. | Yes |
| A2 — Authentication | Users must log in, all with equal rights. | No |
| A3 — Authorization | Users must log in and have different roles. | No |

**Reason:** The MVP is frontend only with no login. The three roles are a **demonstration switcher**, not security: anyone can act as any role.

### Tier

**Tier:** 1 (static site on Netlify, no database, no login)

### Standalone or Stack

**This tool is:** Standalone.

---

## Section 3 — Arms

| Arm | Active |
|-----|--------|
| AI API | No |
| Export | No |
| Email | No |
| Scheduled Automation | No |

**Public-tool protections:** Not applicable. Nothing is sent to a server. **Bot check:** Not applicable.

---

## Section 4 — Stack and Deployment

| Detail | Answer |
|--------|--------|
| Frontend framework | React + Vite + Tailwind |
| Deployment target | Netlify |
| Deployment | GitHub push → Netlify auto-deploy. Claude Code works on the session's branch and pushes it; it never pushes to main or merges. The builder opens the pull request, checks the Netlify Deploy Preview, merges and deletes the branch; main deploys. The builder connects the repo to a Netlify site once, when the first pull request is open. No Netlify connector is used. |
| Supabase | Not used |
| Platform owner | To be recorded by the builder (Section 15). It changes nothing in the build. |

**GitHub:** existing repo `1Ijaraa/Sustsinability-goal-translator`.

---

## Section 5 — Data Architecture

N/A (no database). The in-browser data shape is defined in Section 9.

---

## Section 6 — Access and Permissions

N/A (no login). The role switcher rules are in Section 9.

---

## Section 7 — GDPR

**GDPR outcome:** Not applicable. There is no database and nothing leaves the browser. No form asks for a name, email or other identifier, and no field for one may be added. A short line under the action form says: "Do not type people's names. Entries stay in this browser only."

---

## Section 8 — Screen and UI Structure

One page, scrolling, with a sticky header: company name as text "FinnSoft Innovation", anchor links to the four sections, and the **role switcher** (Employee · Team lead · Sustainability manager; default Employee). No logo. A persistent note beside the switcher: "Demo: switch roles to try the approval path."

### 8.1 Intro and headline figures

- **Purpose:** Say what the portal is and show the key dates large.
- **What is visible:**
  - Heading: "From company goals to what you do today"
  - Text: "See FinnSoft Innovation's sustainability direction, why it matters, and the small daily actions that move it."
  - Three large figures, each labelled "Proposed by the sustainability team":
    - **2027** — "We measure our baseline, using full-year 2026 data"
    - **2032–2035** — "Near-term target year. The year and the reduction targets are set in 2027, once the baseline is real"
    - **2045** — "Proposed long-term net-zero year"
  - Line: "We are not publishing percentage targets until we have measured."
- **User actions:** scroll or use the anchor links.

### 8.2 Why

- **Purpose:** Explain why, as commitment and care for people, profit and planet, not compliance.
- **What is visible:** five short blocks with this copy (Claude Code may tighten wording, not add claims):
  1. **Who we want to be.** "We want technology work to bring joy, not suffering. Care for people, profit and planet is part of doing that well."
  2. **Our value chain.** "Our footprint reaches beyond our own walls: the computing our software uses, the hardware we buy, the electricity in our studio, the paper on our boards and the travel of people who visit our workshops."
  3. **Our net-zero direction.** "The sustainability team proposes net zero by 2045. We measure first (2027, on 2026 data), then set the near-term target."
  4. **What others will ask.** "Customers and investors increasingly ask suppliers for climate and ESG information when they buy or invest. CSRD readiness means we can answer with real numbers." (Do not state that the company is legally in scope of CSRD.)
  5. **A shared journey.** "No single team can do this. The sustainability team sets direction; operational teams decide what it looks like on a working day."
- A strip of the six priority themes: Climate, Pollution, Water, Circular economy, People, Governance. Each shows its number of active goals; a theme with none shows "No goal set yet". Clicking a theme with goals selects its first goal in 8.3.
- **No reporting-standard codes** anywhere on the page.

### 8.3 How it works — the goal-to-action translator

- **Purpose:** One goal at a time, show how daily actions contribute.
- **What is visible:**
  - A three-step explainer: "Pick a goal → See the actions → Add yours".
  - Goal picker grouped by theme (active goals only).
  - For the selected goal: theme, title, "Why it matters", what is measured, the label "Baseline: to be captured in 2027".
  - A filter **My next ritual**: All · Daily Stand-Up · Planning Game · Pairing · Pull Request Review · Closeout · Any time.
  - Approved actions as cards: the action, "How this helps", role, ritual, cadence, indicator, **Done to date (cumulative)** tally with the label "Placeholder", a **Mark done** button, and "Sample" on seeded ones. Each card draws the chain plainly: action → indicator → goal.
  - In the Sustainability manager role only: **Add goal**, **Edit goal**, **Retire goal**.
- **User actions:** pick a goal, filter by ritual, mark done, edit an action (Employee or Team lead), manage goals (manager).
- **What happens next:** the tally goes up by one (team level, no names). Empty state: "No approved actions for this goal yet. Propose one below."

### 8.4 What you do now — submission and approval

- **Purpose:** Propose an action and take it through the two-level decision.
- **What is visible:**
  - A path diagram: Employee proposes → Team lead accepts → Sustainability manager approves → Approved; with the return routes drawn and the note "A team lead's own proposal goes straight to the sustainability manager".
  - For Employee and Team lead: the action form for the goal selected in 8.3 (goal shown, changeable there): Role, Ritual, Action, How this helps the goal, Indicator, Cadence. Submit button: "Send to team lead" (Employee) or "Send to sustainability manager" (Team lead).
  - A queue for the current role (Section 9), and below it an "All proposals" list with each item's status, latest comment and history.
- **User actions:** by role, per the transition table in Section 9.
- **What happens next:** the item changes status, a confirmation says where it went, and approved items appear in 8.3.

### Footer

- "These are avoided emissions estimates, not inventory reductions."
- "Demo version: entries are stored only in this browser."
- **Reset demo** button (asks for confirmation, then restores the sample data).

---

## Section 9 — Logic and Calculations

### Data shapes (held in memory, mirrored to localStorage key `finnsoft-goal-translator-v1`)

**Goal:** id, theme, title, whyItMatters, measure, state (`active` / `retired`).

**Action:** id, goalId, role, ritual, cadence, text, contribution, indicator, proposedBy (`employee` / `lead`), status, comment (latest), history (list of: step, role, date, comment), doneCount, sample (true/false).

**Lists:**
- Role: Developer, Design researcher, Project manager, Operations / IT, Workshop host, Whole team
- Ritual: Daily Stand-Up, Planning Game, Pairing, Pull Request Review, Closeout, Any time
- Cadence: Daily, Weekly, Per iteration, As needed

**Form rules:** all fields required; Action up to 160 characters, How this helps up to 300, Indicator up to 80. Spaces-only counts as empty.

### Status and transitions

Statuses as shown to users: **Waiting for team lead**, **Returned to employee**, **Waiting for sustainability manager**, **Returned to team lead**, **Approved**.

| From | Who | Button | To | Comment |
|------|-----|--------|----|---------|
| new | Employee | Send to team lead | Waiting for team lead | — |
| new | Team lead | Send to sustainability manager | Waiting for sustainability manager | — |
| Waiting for team lead | Team lead | Accept | Waiting for sustainability manager | optional |
| Waiting for team lead | Team lead | Return | Returned to employee | required |
| Returned to employee | Employee | Resubmit (after editing) | Waiting for team lead | — |
| Waiting for sustainability manager | Sustainability manager | Approve | Approved | optional |
| Waiting for sustainability manager | Sustainability manager | Reject | Returned to team lead | required |
| Returned to team lead | Team lead | Revise and resubmit | Waiting for sustainability manager | — |

**Editing an accepted or approved action** (status Waiting for sustainability manager or Approved): an Employee's edit sends it to Waiting for team lead; a Team lead's edit sends it to Waiting for sustainability manager. While it is not Approved it leaves the approved cards in 8.3. An Employee may edit only items with proposedBy `employee`; a Team lead may edit any. The Sustainability manager does not edit actions. Saving with nothing changed changes no status.

**Queues:** Employee: Returned to employee. Team lead: Waiting for team lead and Returned to team lead. Sustainability manager: Waiting for sustainability manager.

### Distinct indicators

No two actions may share an indicator, in any status. Compare after trimming, collapsing repeated spaces and ignoring case. On a match, block the save and show: "This indicator is already used by '[action]'. Choose a different one." A reworded indicator that measures the same thing is for the team lead and manager to catch at review.

### Done tally

Only Approved actions have **Mark done**; each click adds 1. The tally is cumulative and is never turned into emissions or a percentage. An edit keeps the tally unless the indicator changes, which resets it to 0.

### Goals

The Sustainability manager adds, edits (theme, title, why it matters, measure) or retires goals; all four fields are required. Retiring hides the goal and its actions from 8.3 and from new proposals; they stay in "All proposals" marked "Goal retired" and cannot be acted on. Goal text must not be checked for percentages by code; the seeded goals simply contain none.

### Seeded goals (`src/fixtures/goals.json`)

| id | Theme | Title | Why it matters | Measure |
|----|-------|-------|----------------|---------|
| g1 | Climate | Lower the carbon intensity of client software | Every request our software serves uses computing power and energy. | Software carbon intensity (gCO2e per 1,000 requests) |
| g2 | Climate | Use less studio electricity | Idle screens and test equipment use power all night. | Electricity use (kWh per square foot per year) |
| g3 | Climate | Cut the carbon of workshop travel | Visitors travelling to us is part of our footprint. | Emissions per attendee (kgCO2e) |
| g4 | Circular economy | Waste less paper card stock | We plan on paper cards, so reuse matters. | Card stock used (kg per quarter) |
| g5 | Circular economy | Make hardware last longer | Repairing avoids making and discarding new equipment. | Average active life of equipment (years) |
| g6 | Governance | Make compute impact visible when work is planned | We can only choose well if we see the trade-off before building. | Share of new story cards with a compute tag |
| g7 | People | Keep a sustainable pace | Care for people is part of sustainability. | Team-weeks with work above 40 hours |

Pollution and Water start with no goal.

### Seeded actions (`src/fixtures/actions.json`) — all `sample: true`, doneCount 0

| id | Goal | Role | Ritual | Cadence | Action | How this helps | Indicator | Status | proposedBy |
|----|------|------|--------|---------|--------|----------------|-----------|--------|-----------|
| a1 | g1 | Developer | Pull Request Review | Weekly | Profile the top query or job and apply one optimisation | Less computing per request means less energy | Optimised cards closed per sprint | Approved | employee |
| a2 | g6 | Project manager | Planning Game | Per iteration | Add a Low, Med or High compute tag to each new story card | The team sees the carbon trade-off before building | New cards with a compute tag | Approved | lead |
| a3 | g2 | Whole team | Closeout | Daily | Closing pair shuts down test rigs, monitors and task lights | Equipment that is off draws no working power | Closing checklists completed | Approved | employee |
| a4 | g4 | Whole team | Closeout | Per iteration | Reuse laminated headers and photograph boards for remote clients | Fewer new cards and printed copies | Reams ordered per team per quarter | Approved | employee |
| a5 | g5 | Operations / IT | Pairing | As needed | Log a battery, port or fan issue before asking for a replacement | A repair can replace a new purchase | Repairs completed compared with replacements | Approved | lead |
| a6 | g3 | Workshop host | Any time | As needed | Offer a virtual seat option in every booking reply | Each virtual seat avoids a journey | Inquiries given a virtual option | Approved | employee |
| a7 | g7 | Project manager | Daily Stand-Up | Daily | Raise a pace flag before a card passes 32 pair-hours | Work is re-scoped before people overwork | Pace flags re-scoped the same week | Approved | lead |
| a8 | g1 | Developer | Pairing | Weekly | Move one non-urgent background job to an off-peak time | Jobs can run when the grid is less busy | Background jobs moved off-peak | Waiting for team lead | employee |
| a9 | g2 | Operations / IT | Any time | Weekly | Switch off idle test devices found on a weekly walk-round | Catches equipment the daily close misses | Idle devices switched off | Returned to team lead (comment: "Say who does the walk-round and on which day.") | employee |

### Edge cases

- localStorage missing, full or blocked: the page works for the session and shows "Entries cannot be kept in this browser".
- Stored data unreadable or wrong shape: load the fixtures and overwrite it.
- Text typed by users is shown as plain text, never as HTML.
- A filter or queue with no items shows an empty-state sentence.

---

## Section 10 — Brand and Visual Direction

**Brand reference:** no brand file.

- **Primary colour:** orange `#F08818`
- **Secondary colour:** grey `#707070`
- **Background:** white `#FFFFFF`, off-white `#F8F8F8` for alternating sections
- **Text:** dark grey (about `#2E2E2E`) for body text
- **Font:** a clean system sans-serif
- **Logo:** none. Company name as text only.

**Contrast:** do not put white small text on orange, or orange small text on white; both are hard to read. Use dark text on orange, and orange for fills, rules and large figures.

**Visual feel:** warm, human, clear; large figures; generous space; works on a phone.

---

## Section 11 — API and Credentials

No external services, keys or environment variables. No analytics. No third-party requests from the page (bundle any font locally or use system fonts).

---

## Section 12 — Out of Scope — Phase 2

| Deferred feature | Reason |
|------------------|--------|
| Login and real roles | MVP is frontend only |
| Database and sharing entries between people | MVP is frontend only |
| Export | Later list |
| More than one operational team | Later list |
| Email notifications | No server in the MVP |
| Percentage-reduction targets | Set in 2027 after the baseline |
| Emissions estimates or committed-against-achieved bars | No measured data yet |
| Pollution and water goals | None agreed |

---

## Section 13 — Acceptance Criteria (the checks)

### Data checks (starting from a reset demo)

| # | Given | Expected result | Performed by |
|---|-------|-----------------|--------------|
| D1 | Fixtures loaded | 7 active goals, 9 actions, 7 approved | Claude Code, verifier |
| D2 | Theme strip | Climate 3, Circular economy 2, Governance 1, People 1; Pollution and Water "No goal set yet" | Claude Code, verifier |
| D3 | Employee submits a valid action | Waiting for team lead | Claude Code, verifier |
| D4 | Team lead submits a valid action | Waiting for sustainability manager | Claude Code, verifier |
| D5 | Team lead accepts a8 | Waiting for sustainability manager | Claude Code, verifier |
| D6 | Team lead returns a8 with no comment | Blocked; status unchanged | Claude Code |
| D7 | Manager rejects an item with a comment | Returned to team lead; comment visible | Claude Code, verifier |
| D8 | Team lead revises and resubmits a9 | Waiting for sustainability manager | Claude Code, verifier |
| D9 | Employee edits approved a1 | Waiting for team lead; gone from approved cards | Claude Code, verifier |
| D10 | Team lead edits approved a2 | Waiting for sustainability manager | Claude Code |
| D11 | New action with indicator "  optimised cards CLOSED per sprint " | Blocked; names a1 | Claude Code, verifier |
| D12 | Mark done twice on a3, then refresh | Done to date (cumulative) shows 2 | Claude Code, verifier |
| D13 | Reset demo | D1 is true again | Claude Code |
| D14 | Stored value replaced with `not json` | Page loads with fixtures | Claude Code |
| D15 | Manager adds a Water goal | Water shows 1; goal can be picked | Claude Code, verifier |
| D16 | Manager retires g1 | g1 and its cards hidden; its proposals marked "Goal retired" with no buttons | Claude Code |

### Screen checks

| # | Screen | What must be true | Performed by |
|---|--------|-------------------|--------------|
| S1 | Intro | Heading, three large figures with "Proposed" labels, readable on a phone | builder, verifier |
| S2 | Why | Five blocks and six themes; reads as commitment, not compliance | builder |
| S3 | Translator | One goal at a time; a newcomer can say how an action reaches the goal | builder |
| S4 | Submission and approval | All three roles show the right form, queue and buttons; path diagram shows both return routes | builder, verifier |
| S5 | Footer | Exact avoided-emissions line, demo line, Reset demo | builder, verifier |
| S6 | Whole page | A colleague who has not seen it explains the goals, why, and one thing to do, unaided | builder |
| S7 | Whole page | No percentage sign in headline figures, seeded goals or actions; no reporting-standard codes | verifier |
| S8 | Built files (`dist/`) and `src/` | Searching, ignoring case, for the real company name, "High-Tech Anthropolog" and any personal name from the reference files finds nothing | Claude Code, verifier |

### Refusal checks

N/A — no access matrix. The role switcher is a demonstration, not a protection.

---

## Section 14 — Build Path

**This tool's tier:** Tier 1

### Pre-build

- [x] GitHub repo exists
- [x] Idea saved (`intent.md`, `intent-2026-12-19.md`, `intent-2026-12-27.md`)
- [x] Product spec written and confirmed
- [ ] Project Governor: CLAUDE.md, PROGRESS.md, checks.md, `.claude/settings.json`

### Tier 1 — build session

- [ ] First Session Setup (create docs/, move reference files) on the session's branch
- [ ] Read product-spec.md, CLAUDE.md, PROGRESS.md, docs/checks.md; propose the plan; builder approves
- [ ] Build; run data and screen checks; paste results into PROGRESS.md; run the verifier
- [ ] Builder connects the repo to a Netlify site (branch to deploy: main)
- [ ] Push the branch; builder opens the pull request
- [ ] Builder does the builder checks on the Deploy Preview
- [ ] Builder merges and deletes the branch; main deploys; Claude Code checks the live site if the network allows

---

## Section 15 — Open Questions

| Question | Who answers it | Blocking? |
|----------|----------------|-----------|
| Will the company adopt the proposed 2045 net-zero year and the 2027 baseline date? The page labels them "Proposed" until then. | Sustainability team | No |
| Permission and wording: the content derives from a real company's matrix and public mission. Is a public demo under another name acceptable to them? | Builder | No — resolve before sharing widely |
| The company website could not be opened directly during specification (network rules); mission wording is paraphrased from search excerpts. | Builder | No |
| Are the reworded goals and "Why it matters" lines right? | Sustainability team | No |
| Who holds the Netlify account? | Builder | No |

---

## Section 16 — Tool Version History

| Version | Date | What changed in the tool |
|---------|------|--------------------------|
| v1.0 | 27 December 2026 | Initial build |
