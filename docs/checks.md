# Checks — FinnSoft Innovation Sustainability Goal Translator

Written against product-spec.md v1.0 · 27 December 2026 · by Project Governor

> Claude Code runs its rows at the end of every phase; the verifier re-runs them; the builder does the "builder" rows on the Deploy Preview before merging. A failing row is fixed in the tool, never here.

## Data checks
Run from a reset demo against the fixtures in `src/fixtures/`.

| # | Given (fixture or action) | Expected result | Performed by | Last result |
|---|---|---|---|---|
| D1 | Fixtures loaded | 7 active goals, 9 actions, 7 approved | Claude Code, verifier | PASS 2026-12-27 (Claude Code) |
| D2 | Theme strip | Climate 3, Circular economy 2, Governance 1, People 1; Pollution and Water "No goal set yet" | Claude Code, verifier | PASS 2026-12-27 (Claude Code) |
| D3 | Employee submits a valid action | Waiting for team lead | Claude Code, verifier | PASS 2026-12-27 (Claude Code) |
| D4 | Team lead submits a valid action | Waiting for sustainability manager | Claude Code, verifier | PASS 2026-12-27 (Claude Code) |
| D5 | Team lead accepts a8 | Waiting for sustainability manager | Claude Code, verifier | PASS 2026-12-27 (Claude Code) |
| D6 | Team lead returns a8 with no comment | Blocked; status unchanged | Claude Code | PASS 2026-12-27 (Claude Code) |
| D7 | Manager rejects an item with a comment | Returned to team lead; comment visible | Claude Code, verifier | PASS 2026-12-27 (Claude Code) |
| D8 | Team lead revises and resubmits a9 | Waiting for sustainability manager | Claude Code, verifier | PASS 2026-12-27 (Claude Code) |
| D9 | Employee edits approved a1 | Waiting for team lead; gone from approved cards | Claude Code, verifier | PASS 2026-12-27 (Claude Code) |
| D10 | Team lead edits approved a2 | Waiting for sustainability manager | Claude Code | PASS 2026-12-27 (Claude Code) |
| D11 | New action with indicator "  optimised cards CLOSED per sprint " | Blocked; names a1 | Claude Code, verifier | PASS 2026-12-27 (Claude Code) |
| D12 | Mark done twice on a3, then refresh | Done to date (cumulative) shows 2 | Claude Code, verifier | PASS 2026-12-27 (Claude Code) |
| D13 | Reset demo | D1 is true again | Claude Code | PASS 2026-12-27 (Claude Code) |
| D14 | Stored value replaced with `not json` | Page loads with fixtures | Claude Code | PASS 2026-12-27 (Claude Code) |
| D15 | Manager adds a Water goal | Water shows 1; goal can be picked | Claude Code, verifier | PASS 2026-12-27 (Claude Code) |
| D16 | Manager retires g1 | g1 and its cards hidden; its proposals marked "Goal retired" with no buttons | Claude Code | PASS 2026-12-27 (Claude Code) |

## Screen checks

| # | Screen | What must be true | Performed by | Last result |
|---|---|---|---|---|
| S1 | Intro | Heading, three large figures with "Proposed" labels, readable on a phone | builder, verifier | PASS 2026-12-28 (builder, Deploy Preview) |
| S2 | Why | Five blocks and six themes; reads as commitment, not compliance | builder | PASS 2026-12-28 (builder, Deploy Preview) |
| S3 | Translator | One goal at a time; a newcomer can say how an action reaches the goal | builder | PASS 2026-12-28 (builder, Deploy Preview) |
| S4 | Submission and approval | All three roles show the right form, queue and buttons; path diagram shows both return routes | builder, verifier | PASS 2026-12-28 (builder, Deploy Preview) |
| S5 | Footer | Exact avoided-emissions line, demo line, Reset demo | builder, verifier | PASS 2026-12-28 (builder, Deploy Preview) |
| S6 | Whole page | A colleague who has not seen it explains the goals, why, and one thing to do, unaided | builder | PASS 2026-12-28 (builder, Deploy Preview) |
| S7 | Whole page | No percentage sign in headline figures, seeded goals or actions; no reporting-standard codes | verifier | PASS 2026-12-27 (Claude Code) |
| S8 | Built files (`dist/`) and `src/` | Searching, ignoring case, for the real company name, "High-Tech Anthropolog" and any personal name from the reference files finds nothing | Claude Code, verifier | PASS 2026-12-27 (Claude Code) |
| S9 | netlify.toml | matches the stack: npm run build, publish dist | Claude Code | PASS 2026-12-27 (Claude Code) |

## Refusal checks
Not applicable: no database, no login.

## How a result is written
`PASS 2026-12-28 (Claude Code)` · `FAIL 2026-12-28 (verifier): [one line why]`. A FAIL stays until the row passes again.
