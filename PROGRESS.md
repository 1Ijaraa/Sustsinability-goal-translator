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
Nothing built. Repo root holds CLAUDE.md, PROGRESS.md, product-spec.md, three intent notes, menlo-goal-to-action-matrix.md, checks.md, .claude/settings.json and README.md.
[Rule: what exists and works now, never what is planned.]

## Last session
None — the first build session has not happened yet.
[Rule: 3–5 lines, replaced each session.]

## Remaining work
- [ ] First Session Setup: create docs/, move the spec, intent notes, matrix and checks.md into it, write netlify.toml, commit
- [ ] Project setup, seeded goals and actions, status rules and browser storage (spec Section 9) — then run data checks D1–D16 as they become possible, and the verifier
- [ ] Build the header with role switcher and the Intro with headline figures (8.1) — then run its rows in docs/checks.md and the verifier
- [ ] Build Why with the six themes (8.2) — then run its rows and the verifier
- [ ] Build the goal-to-action translator with goal management and Mark done (8.3) — then run its rows and the verifier
- [ ] Build submission and approval (8.4) — then run its rows and the verifier
- [ ] Build the footer with Reset demo — then run its rows and the verifier
- [ ] Checks pass for this stage — every row in docs/checks.md passes, dated; verifier report under Check results
- [ ] Builder: connect the repo to a Netlify site before the pull request (branch to deploy: main)
- [ ] Push the branch, confirm it, open the pull request
- [ ] Builder checks on the Deploy Preview (numbered list on request); fix failures in this session
- [ ] Builder: merge the pull request and delete the branch → main deploys; send the site address
[Rule: completed items are absorbed into Current state. This list only shrinks.]

## Check results
None yet. [Rule: the verifier's report per phase, dated. Kept, never cleared.]

## Build decisions
None yet. [Rule: one line per decision not in the spec.]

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
