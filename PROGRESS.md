# PROGRESS — FinnSoft Innovation Sustainability Goal Translator

> Claude Code: read this file at the start of every session, before touching
> anything. Update it at every save point. Replace content — do not append.
> History lives in git.

**Session:** 1
**Last updated:** 27 December 2026 — build session
**Live URL:** none yet [Rule: fill in after the first successful deploy]
**First deploy:** not yet [Rule: the date the first pull request was merged with all builder checks passing]
**Stage:** business logic [Rule: advance when this stage's items are absorbed into Current state]

## Plan for this session
Change (first build of spec v1.0): setup; fixtures, status rules and storage; the screens (8.1–8.4, footer); checks D1–D16 and S1–S9 and the verifier; pull request. [Rule: state the lane (fix / change), propose, and write the approved plan here (3–8 lines, with the checks that prove it). Replaced each session.]

## Current state
The portal is built (spec v1.0): header with role switcher, intro, why and themes, goal translator with goal management, two-level approval, footer with reset. React + Vite + Tailwind; rules in src/lib/rules.js, browser storage in src/lib/storage.js, sample data in src/fixtures/. Documents are in docs/. Data checks D1–D16 and the Claude Code screen checks pass, verified independently.
[Rule: what exists and works now, never what is planned.]

## Last session
Session 1 (27 December 2026): built the whole page and ran the checks in a headless browser.
[Rule: 3–5 lines, replaced each session.]

## Remaining work
- [ ] Checks pass for this stage — builder rows S1–S6 still to record
- [ ] Builder: connect the repo to a Netlify site before the pull request (branch to deploy: main)
- [ ] Push the branch, confirm it, open the pull request
- [ ] Builder checks on the Deploy Preview (numbered list on request); fix failures in this session
- [ ] Builder: merge the pull request and delete the branch → main deploys; send the site address
[Rule: completed items are absorbed into Current state. This list only shrinks.]

## Check results
27 December 2026, verifier (commit b1f4c28): D1–D16 PASS; S1, S4, S5, S7, S8, S9 PASS; S2, S3, S6 are the builder's; no refusal checks. Two findings, both fixed and rechecked by Claude Code: damaged saved history blanked the page; the company-name lookalike appeared in vite.config.js.
Builder checks (S1–S6 on the Deploy Preview): pending.
[Rule: the verifier's report per phase, dated. Kept, never cleared.]

## Build decisions
- Components are hand-written with Tailwind, no shadcn/ui and no extra dependency.
- Buttons appear only for moves in the spec's transition table (e.g. the team lead accepts or returns a waiting proposal, without editing it first).
- The build replaces the default monospace fallback in the CSS (vite.config.js) so check S8 holds.
[Rule: one line per decision not in the spec.]

## Known issues
- Brand colours were read from an image (orange #F08818, grey #707070); confirm before sharing widely.
- The content derives from a real company's matrix under another name; reference files in the repo name it. Check who can see the repo.

## Backlog
- Login and real roles — MVP is frontend only
- Database and sharing entries between people — MVP is frontend only
- Export — later list
- More than one operational team — later list
- Email notifications — no server in the MVP
- Percentage-reduction targets — set in 2027 after the baseline
- Emissions estimates or committed-against-achieved bars — no measured data
- Pollution and water goals — none agreed
[Rule: promoted into Remaining work only by a revised spec.]

## Notes for next session
None.
