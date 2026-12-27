# Menlo Innovations Sustainability Goal-to-Action Translation Matrix

A reference document for translating Menlo Innovations' multi-year sustainability goals into concrete, countable day-to-day actions embedded inside existing team rituals (Daily Stand-Up, Planning Game, Pair Rotation, Pull Request Review, and End-of-Day Closeout).

## Goal-to-Action Translation Matrix

| High-Level Goal | Role / Team | Day-to-Day Action | Cadence | Action Metric |
| --- | --- | --- | --- | --- |
| Cut client software `SCI` by 35% | Pairing devs | Profile top query or job; apply 1 optimization | Weekly | Optimized cards closed / sprint |
| Tag 100% of high-compute cards | High-Tech Anthropologists & PMs | Add `Low / Med / High` compute sticker on story card | Planning Game | % of new cards with tag |
| Cut studio electricity by 25% | Closing pair | Shut down test rigs, monitors, and task lights | Daily at 5:00 PM | Checklist completion rate |
| Cut paper card waste by 40% | All project teams | Reuse laminated headers; photograph boards for remote clients | End of iteration | Reams ordered / team / quarter |
| Extend hardware life to 5.5 yrs | Ops / IT steward | Log battery, port, or fan issues before requesting replacement | As needed | Repairs completed vs. replacements |
| Cut workshop travel `kgCO2e` by 30% | Workshop hosts | Offer virtual tour seat option in every booking reply | Per inquiry | % of inquiries given virtual option |
| Keep overtime <= 2% of team-weeks | PMs & pairs | Flag scope creep at Stand-Up before crossing 32 pair-hours | Daily Stand-Up | Flags raised and re-scoped same week |

## Baseline Metrics & 1-Year / 3-Year Targets

Year 0 values are marked **TBD (90-day baseline capture)** so the portal never substitutes assumed figures for measured company data.

| Pillar | Baseline Metric (Unit) | Year 0 Baseline | 1-Year Target | 3-Year Target |
| --- | --- | --- | --- | --- |
| Client software | `SCI` (`gCO2e` per 1,000 requests) | TBD (90-day capture) | Baseline on 100% of new builds; -15% on pilots | -35% vs. Year 0 baseline across active builds |
| Story card workflow | % of high-compute cards tagged | TBD (90-day capture) | 80% tagged during Planning Game | 100% tagged with cost-vs-carbon trade-off |
| Studio electricity | Intensity (`kWh / sq ft / year`) | TBD (90-day capture) | -10% vs. Year 0 utility baseline | -25% and 100% clean-power tariff |
| Paper workflow | Story card stock (`kg / quarter`) | TBD (90-day capture) | 100% recycled stock; -20% sheets used | -40% sheets via hybrid board reuse |
| Hardware lifecycle | Average active lifespan (`years`) | TBD (90-day capture) | Full asset log; 4.5-year target cycle | 5.5-year cycle; 100% certified e-waste |
| Workshop travel | Emissions (`kgCO2e / attendee`) | TBD (90-day capture) | Track mode split; launch virtual track | -30% per attendee vs. Year 0 baseline |
| Sustainable pace | Overtime above 40h (`% of weeks`) | TBD (90-day capture) | <= 5% of team-weeks above 40 hours | <= 2% of team-weeks; >= 90% retention |

## 4-Layer Goal Cascade Model

1. **Company Goal (Why & How Much)**
   - Holds the multi-year target and unit (for example, reduce client software `SCI` by 35% vs. Year 0 baseline).
2. **Workflow Trigger (When It Happens)**
   - Attaches each action to an existing Menlo ritual: **Daily Stand-Up**, **Planning Game**, **Pair Rotation**, **Pull Request Review**, or **End-of-Day Closeout**.
3. **Micro-Action Card (What One Person or Pair Does in <= 15 Minutes)**
   - **Client software:** Before merging a background job or API endpoint, the active pair checks query count, payload size, and off-peak grid scheduling, logging a `pass` or `trimmed` note on the story card.
   - **Story card workflow:** When writing a story card involving AI calls, file processing, video, or scheduled polling, the writer marks a colored dot (`Green`, `Amber`, or `Red`) beside the hour estimate.
   - **Studio electricity:** A rotating closing pair walks the 17,000 sq ft studio at day's end to power down idle test devices, docking monitors, and task lamps, logging one tap in the portal.
   - **Paper workflow:** At iteration closeout, teams keep reusable plastic sleeves and section headers on the board, recycle retired cards into the post-consumer bin, and photograph boards instead of printing duplicate sets for remote stakeholders.
   - **Hardware lifecycle:** When a workstation slows down or a battery degrades, the pair opens a 2-minute repair ticket (battery swap, RAM/SSD upgrade, dust cleaning) before ordering replacement hardware.
   - **Workshop travel:** When a prospect requests a Menlo Way tour or workshop, the host replies with both an in-person date and a live virtual cohort option, logging the selected format.
   - **Sustainable pace:** Whenever a pair sees a card pushing past Menlo's planned 32 pair-hours inside a 40-hour week, they raise a pace flag at Stand-Up so the PM swaps or defers a lower-priority card.
4. **Roll-Up Progress Signal (How Actions Feed the Goal)**
   - Tracks completed weekly actions (leading indicators) alongside quarterly KPIs (lagging indicators such as `SCI` or `kWh / sq ft`).

## Portal UX & Data Quality Rules

- **Filter by ritual, not department:** Show 1-3 relevant micro-actions under *My Next Ritual* (`Stand-Up`, `Planning Game`, `Pairing`, `Closeout`).
- **Keep scoring team-level:** Aggregate action counts to the project room or studio rather than individual employees to match pair rotation and shared ownership.
- **Keep completion proof under 10 seconds:** Rely on a single checkbox, card-tag count, or board photo upload.
- **Label data quality on every KPI:** Tag figures as `Measured` (utility bill, cloud telemetry), `Estimated` (travel distance bands), or `Placeholder` (pre-capture demo data).
