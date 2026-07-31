# Growth Operating Layer — Illustrative Prototype

A clickable, browser-based prototype showing how a multi-market commercial services company
could coordinate opportunities, contracts, launches, people, SOPs, and executive decisions
from one shared operating backbone.

**This is a concept prototype, not production software.** All data is seeded and
illustrative — no live systems, no real customer or employee information, no verified
statuses or dollar amounts. See the PRD (v0.1) for scope and guardrails.

## Screens

- **Command Center** (default route) — Today summary, priority cards with filters, active
  launches, opportunity pulse, recent changes.
- **Opportunities** — pipeline by stage (relationship → discovery → bid → submitted →
  active/expansion → parked) with market/stage/owner/needs-confirmation filters.
- **Opportunity Detail** — contacts, requirements, open questions, documents placeholder,
  activity timeline, and the path into a launch.
- **Contract Launch** — template-driven readiness workspace: insurance/legal, staffing,
  equipment, training/SOP, site readiness, reporting, customer communication, leadership
  approval. Blocker flagging, decision-needed surfacing, duplicate-template action.
- **SOP & Training** — browse by service line, site type, and role; acknowledgment status;
  assign training.
- **Workforce** — hubs, staffing gaps, assign owner, escalate.
- **AI Briefing** — generated summary where every sentence links to a source record, plus
  recommendations that require a human action (accept / edit / dismiss).

## Primary click path

Command Center → Opportunity → Launch workspace → AI Briefing.

## Tech

Vite + React + TypeScript + Tailwind CSS 4. No backend — deterministic seeded data with an
in-memory event log (state resets on refresh, which keeps the demo stable).

```bash
npm install
npm run dev      # local development
npm run build    # type-check + production build to dist/
```

## Deploying to Vercel

Import the repo in Vercel; the Vite preset is detected automatically
(build `npm run build`, output `dist`). `vercel.json` rewrites all routes to
`index.html` so client-side routing works on deep links.
