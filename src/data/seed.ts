// Seeded, deterministic prototype data.
// All records are illustrative. No real customer, employee, or financial data.

export type Owner = "Demetrius" | "Ron" | "Karl" | "Derek" | "Unassigned";

export type StatusLabel =
  | "Needs decision"
  | "Blocked"
  | "Ready for review"
  | "Needs confirmation"
  | "In progress"
  | "Not started"
  | "Complete"
  | "On track"
  | "At risk";

export type Urgency = "This week" | "Next 2 weeks" | "This month";

export interface Priority {
  id: string;
  title: string;
  owner: Owner;
  due: string;
  status: StatusLabel;
  urgency: Urgency;
  market: string;
  nextAction: string;
  why: string;
  sourceLabel: string;
  sourceRoute: string;
  done?: boolean;
}

export type Stage =
  | "Relationship"
  | "Discovery"
  | "Bid / preparation"
  | "Submitted"
  | "Active / expansion"
  | "Parked";

export const STAGES: Stage[] = [
  "Relationship",
  "Discovery",
  "Bid / preparation",
  "Submitted",
  "Active / expansion",
  "Parked",
];

export interface Opportunity {
  id: string;
  name: string;
  market: string;
  stage: Stage;
  owner: Owner;
  nextAction: string;
  targetDate: string;
  confidence: "Needs confirmation" | "Active conversation";
  summary: string;
  contacts: { name: string; role: string; note: string }[];
  requirements: string[];
  openQuestions: string[];
  notes: string[];
  documents: { name: string; status: string }[];
  timeline: { date: string; text: string }[];
  launchId?: string;
}

export type ItemStatus = "Not started" | "In progress" | "Complete";

export interface LaunchItem {
  id: string;
  section: string;
  title: string;
  owner: Owner;
  due: string;
  status: ItemStatus;
  required: boolean;
  blocked?: boolean;
  blockerNote?: string;
  decisionNeeded?: boolean;
  notes?: string;
}

export const LAUNCH_SECTIONS = [
  "Insurance & legal",
  "Staffing",
  "Equipment",
  "Training & SOP",
  "Site readiness",
  "Reporting",
  "Customer communication",
  "Leadership approval",
];

export interface Launch {
  id: string;
  name: string;
  market: string;
  owner: Owner;
  phase: string;
  target: string;
  statusLabel: "Active launch" | "Growing";
  confirmation: string;
  opportunityId?: string;
  items: LaunchItem[];
}

export interface Sop {
  id: string;
  title: string;
  serviceLine: string;
  siteTypes: string[];
  roles: string[];
  status: "Current" | "Draft" | "Needs review";
  acknowledged: number;
  assigned: number;
  updated: string;
  summary: string;
}

export interface WorkforceHub {
  id: string;
  name: string;
  status: "Operating" | "Planning" | "Needs confirmation";
  note: string;
}

export interface WorkforceGap {
  id: string;
  hub: string;
  role: string;
  need: string;
  candidateStatus: string;
  readiness: StatusLabel;
  owner: Owner;
  escalated?: boolean;
}

export interface EventEntry {
  id: string;
  when: string;
  text: string;
  sourceLabel: string;
  sourceRoute: string;
}

export type RecKind =
  | "Prioritization"
  | "Gap detection"
  | "Drafting"
  | "SOP assistance";

export interface Recommendation {
  id: string;
  kind: RecKind;
  text: string;
  qualifier: string;
  sources: { label: string; route: string }[];
  draft?: string;
  state: "open" | "accepted" | "dismissed";
  editedDraft?: string;
}

export interface BriefingSentence {
  text: string;
  sourceLabel: string;
  sourceRoute: string;
}

// ---------------------------------------------------------------------------
// People
// ---------------------------------------------------------------------------

export const OWNERS: Owner[] = ["Demetrius", "Ron", "Karl", "Derek", "Unassigned"];

export const OWNER_ROLES: Record<Owner, string> = {
  Demetrius: "Growth & relationships",
  Ron: "Operations, training, P&L",
  Karl: "Business development",
  Derek: "Advisor",
  Unassigned: "No owner yet",
};

// ---------------------------------------------------------------------------
// Opportunities
// ---------------------------------------------------------------------------

export const opportunities: Opportunity[] = [
  {
    id: "opp-banking",
    name: "Statewide banking centers",
    market: "Banking / financial",
    stage: "Bid / preparation",
    owner: "Demetrius",
    nextAction: "Review bid requirements and confirm insurance limits",
    targetDate: "Aug 12",
    confidence: "Needs confirmation",
    summary:
      "Multi-location cleaning and floor-care bid across banking centers statewide. Requirements document received; insurance limits and staffing model not yet confirmed.",
    contacts: [
      {
        name: "Facilities director (illustrative)",
        role: "Bid contact",
        note: "Sent requirements packet; expects questions by Aug 5.",
      },
      {
        name: "Procurement coordinator (illustrative)",
        role: "Submission portal",
        note: "Portal access confirmed.",
      },
    ],
    requirements: [
      "Proof of general liability coverage at bid-specified limits",
      "Terrazzo and hard-floor care program for lobby areas",
      "Staffing plan covering multiple metro regions",
      "References from comparable multi-site contracts",
    ],
    openQuestions: [
      "Do current insurance limits meet the bid specification? (needs confirmation)",
      "Which regions are in scope for the first award period?",
      "Is autonomous cleaning acceptable for large branch floors?",
    ],
    notes: [
      "Strong fit with terrazzo and low-moisture carpet capabilities.",
      "Bid window closes Aug 12 — requirements review is the gating step.",
    ],
    documents: [
      { name: "Bid requirements packet", status: "Received — under review" },
      { name: "Insurance certificate", status: "Placeholder — needs confirmation" },
      { name: "Draft staffing plan", status: "Not started" },
    ],
    timeline: [
      { date: "Jul 29", text: "Requirements packet received from facilities director." },
      { date: "Jul 25", text: "Intro call; confirmed interest in statewide floor-care program." },
      { date: "Jul 18", text: "Relationship opened via banking-center referral." },
    ],
  },
  {
    id: "opp-dfw",
    name: "DFW airport",
    market: "Aviation",
    stage: "Discovery",
    owner: "Demetrius",
    nextAction: "Schedule terminal walkthrough with facilities contact",
    targetDate: "Aug 20",
    confidence: "Active conversation",
    summary:
      "Early conversation about specialty floor care and autonomous cleaning in terminal areas. Scope, timing, and contracting path not yet defined.",
    contacts: [
      {
        name: "Terminal facilities contact (illustrative)",
        role: "Initial contact",
        note: "Open to a walkthrough; prefers late August.",
      },
    ],
    requirements: [
      "Badging and security clearance process for crews",
      "Overnight work windows in terminal areas",
      "Autonomous cleaning pilot scope",
    ],
    openQuestions: [
      "Which terminal or concourse would pilot first?",
      "Does contracting run through the airport board or a prime vendor?",
    ],
    notes: ["Position autonomous cleaning as a pilot, not a full replacement."],
    documents: [{ name: "Capability one-pager", status: "Draft" }],
    timeline: [
      { date: "Jul 27", text: "Follow-up email sent proposing walkthrough dates." },
      { date: "Jul 21", text: "Initial conversation at industry event." },
    ],
  },
  {
    id: "opp-disd",
    name: "Dallas ISD",
    market: "Education",
    stage: "Relationship",
    owner: "Karl",
    nextAction: "Identify custodial services decision-maker",
    targetDate: "Sep 5",
    confidence: "Needs confirmation",
    summary:
      "Relationship-stage conversation about supplemental custodial and floor-care services for district facilities. No active solicitation identified yet.",
    contacts: [
      {
        name: "District operations contact (illustrative)",
        role: "Warm introduction",
        note: "Introduced through community partner; role in purchasing unclear.",
      },
    ],
    requirements: [
      "Cooperative purchasing or bid pathway (to be identified)",
      "Background-check and campus-access requirements",
    ],
    openQuestions: [
      "Who owns custodial contracting decisions for the district?",
      "Is there an existing vendor term ending this school year?",
    ],
    notes: ["Education market could anchor the McKinney and Dallas workforce pipeline."],
    documents: [],
    timeline: [{ date: "Jul 22", text: "Warm introduction made; awaiting response on decision-maker." }],
  },
  {
    id: "opp-jimlake",
    name: "Jim Lake Properties",
    market: "Commercial property",
    stage: "Active / expansion",
    owner: "Demetrius",
    nextAction: "Confirm scope for two additional properties",
    targetDate: "Aug 8",
    confidence: "Active conversation",
    summary:
      "Active relationship connected to the three apartment-complex launch. Conversation open about extending the same service model to two additional properties.",
    contacts: [
      {
        name: "Property manager (illustrative)",
        role: "Day-to-day contact",
        note: "Weekly check-in call on Thursdays.",
      },
      {
        name: "Portfolio director (illustrative)",
        role: "Expansion decision",
        note: "Asked for a readiness summary before expanding scope.",
      },
    ],
    requirements: [
      "Consistent turnover-cleaning standard across properties",
      "Single point of contact for all sites",
      "Monthly quality reporting",
    ],
    openQuestions: [
      "Which two properties would expansion cover first?",
      "Does expansion wait for the current launch to reach full readiness?",
    ],
    notes: [
      "This relationship is the leading candidate for the first pilot contract.",
      "Expansion depends on a clean launch at the first three sites.",
    ],
    documents: [
      { name: "Service agreement (current sites)", status: "Signed — illustrative" },
      { name: "Expansion scope draft", status: "In progress" },
    ],
    timeline: [
      { date: "Jul 30", text: "Portfolio director requested launch readiness summary." },
      { date: "Jul 24", text: "Weekly check-in: turnover volumes tracking to plan." },
      { date: "Jul 15", text: "Three-site launch kicked off." },
    ],
    launchId: "launch-apartments",
  },
];

// ---------------------------------------------------------------------------
// Launches
// ---------------------------------------------------------------------------

export const launches: Launch[] = [
  {
    id: "launch-apartments",
    name: "Three apartment-complex launch",
    market: "Commercial property — Dallas",
    owner: "Ron",
    phase: "Staffing & site readiness",
    target: "Aug 25",
    statusLabel: "Active launch",
    confirmation: "Scope confirmed for three sites; expansion pending",
    opportunityId: "opp-jimlake",
    items: [
      {
        id: "la-ins-1",
        section: "Insurance & legal",
        title: "General liability certificate listing all three sites",
        owner: "Ron",
        due: "Aug 4",
        status: "In progress",
        required: true,
        blocked: true,
        blockerNote:
          "Carrier has not returned the updated certificate. Ron owns follow-up; decision needed on whether to escalate to the agent.",
      },
      {
        id: "la-ins-2",
        section: "Insurance & legal",
        title: "Master service agreement countersigned",
        owner: "Demetrius",
        due: "Aug 6",
        status: "In progress",
        required: true,
        decisionNeeded: true,
        notes: "Awaiting Demetrius review of the term length before signature.",
      },
      {
        id: "la-staff-1",
        section: "Staffing",
        title: "Hire six cleaning technicians (Dallas)",
        owner: "Ron",
        due: "Aug 15",
        status: "In progress",
        required: true,
        notes: "Four candidates in pipeline via Texas Workforce; two open.",
      },
      {
        id: "la-staff-2",
        section: "Staffing",
        title: "Assign a site supervisor per complex",
        owner: "Ron",
        due: "Aug 12",
        status: "In progress",
        required: true,
        notes: "Two of three supervisors identified.",
      },
      {
        id: "la-equip-1",
        section: "Equipment",
        title: "Low-moisture carpet units delivered",
        owner: "Ron",
        due: "Jul 28",
        status: "Complete",
        required: true,
      },
      {
        id: "la-equip-2",
        section: "Equipment",
        title: "Supply carts staged at each site",
        owner: "Unassigned",
        due: "Aug 18",
        status: "Not started",
        required: false,
      },
      {
        id: "la-sop-1",
        section: "Training & SOP",
        title: "Apartment turnover cleaning SOP acknowledged by crew",
        owner: "Ron",
        due: "Aug 14",
        status: "In progress",
        required: true,
        notes: "9 of 14 assigned acknowledgments complete.",
      },
      {
        id: "la-sop-2",
        section: "Training & SOP",
        title: "Low-moisture carpet certification for site leads",
        owner: "Ron",
        due: "Aug 20",
        status: "Not started",
        required: true,
      },
      {
        id: "la-site-1",
        section: "Site readiness",
        title: "Walkthrough and punch list — Site A",
        owner: "Ron",
        due: "Jul 30",
        status: "Complete",
        required: true,
      },
      {
        id: "la-site-2",
        section: "Site readiness",
        title: "Walkthrough and punch list — Sites B and C",
        owner: "Ron",
        due: "Aug 8",
        status: "In progress",
        required: true,
      },
      {
        id: "la-rep-1",
        section: "Reporting",
        title: "Weekly quality report template agreed with customer",
        owner: "Ron",
        due: "Jul 25",
        status: "Complete",
        required: true,
      },
      {
        id: "la-comm-1",
        section: "Customer communication",
        title: "Kickoff call with property manager",
        owner: "Demetrius",
        due: "Jul 18",
        status: "Complete",
        required: true,
      },
      {
        id: "la-comm-2",
        section: "Customer communication",
        title: "Readiness summary for portfolio director",
        owner: "Demetrius",
        due: "Aug 7",
        status: "Not started",
        required: false,
        notes: "Requested Jul 30; supports the expansion conversation.",
      },
      {
        id: "la-appr-1",
        section: "Leadership approval",
        title: "Ron sign-off on launch readiness",
        owner: "Ron",
        due: "Aug 22",
        status: "Not started",
        required: true,
        decisionNeeded: true,
        notes: "Human confirmation required — readiness percentage alone is not approval.",
      },
    ],
  },
  {
    id: "launch-tarrant",
    name: "Tarrant County expansion",
    market: "Government / county facilities",
    owner: "Demetrius",
    phase: "Early planning",
    target: "Sep 30",
    statusLabel: "Growing",
    confirmation: "Scope under discussion — needs confirmation",
    items: [
      {
        id: "lt-ins-1",
        section: "Insurance & legal",
        title: "Confirm county vendor insurance requirements",
        owner: "Ron",
        due: "Aug 20",
        status: "Not started",
        required: true,
      },
      {
        id: "lt-staff-1",
        section: "Staffing",
        title: "Identify site supervisor candidate (Fort Worth)",
        owner: "Ron",
        due: "Aug 28",
        status: "In progress",
        required: true,
        notes: "One candidate interviewing this week.",
      },
      {
        id: "lt-sop-1",
        section: "Training & SOP",
        title: "Terrazzo care SOP updated for county facility context",
        owner: "Ron",
        due: "Aug 6",
        status: "In progress",
        required: true,
        notes: "Update drafted; awaiting Ron's review.",
      },
      {
        id: "lt-site-1",
        section: "Site readiness",
        title: "Facility walkthrough scheduled",
        owner: "Demetrius",
        due: "Sep 5",
        status: "Not started",
        required: true,
      },
      {
        id: "lt-rep-1",
        section: "Reporting",
        title: "Adopt weekly quality report template from apartment launch",
        owner: "Unassigned",
        due: "Sep 12",
        status: "Not started",
        required: false,
        notes: "Reuse the template — this is the point of the shared backbone.",
      },
      {
        id: "lt-appr-1",
        section: "Leadership approval",
        title: "Demetrius and Ron confirm expansion scope",
        owner: "Demetrius",
        due: "Sep 20",
        status: "Not started",
        required: true,
        decisionNeeded: true,
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Priorities (Command Center)
// ---------------------------------------------------------------------------

export const priorities: Priority[] = [
  {
    id: "pri-pilot",
    title: "Confirm the first pilot contract",
    owner: "Demetrius",
    due: "Aug 1",
    status: "Needs decision",
    urgency: "This week",
    market: "Commercial property",
    nextAction: "Decide whether Jim Lake Properties is the pilot; tell the team",
    why: "The apartment launch and the expansion conversation both wait on this decision. It anchors the repeatable launch process.",
    sourceLabel: "Jim Lake Properties",
    sourceRoute: "/opportunities/opp-jimlake",
  },
  {
    id: "pri-banking",
    title: "Review statewide banking bid requirements",
    owner: "Demetrius",
    due: "Aug 5",
    status: "In progress",
    urgency: "This week",
    market: "Banking / financial",
    nextAction: "Confirm insurance limits meet the bid specification",
    why: "The bid window closes Aug 12 and insurance limits are unconfirmed — this is the gating step for submission.",
    sourceLabel: "Statewide banking centers",
    sourceRoute: "/opportunities/opp-banking",
  },
  {
    id: "pri-houston",
    title: "Assign the Houston hub launch owner",
    owner: "Unassigned",
    due: "Aug 7",
    status: "Needs decision",
    urgency: "This week",
    market: "Workforce",
    nextAction: "Name an owner so Houston planning can start",
    why: "Houston is the only hub with no named owner. Every downstream Houston opportunity depends on this.",
    sourceLabel: "Workforce — Houston hub",
    sourceRoute: "/workforce",
  },
  {
    id: "pri-insurance",
    title: "Clear the insurance certificate blocker — apartment launch",
    owner: "Ron",
    due: "Aug 4",
    status: "Blocked",
    urgency: "This week",
    market: "Commercial property",
    nextAction: "Follow up with the carrier; escalate to the agent if no response by Aug 4",
    why: "This is the only blocked required item on the active launch, and legal readiness gates everything after it.",
    sourceLabel: "Three apartment-complex launch",
    sourceRoute: "/launches/launch-apartments",
  },
  {
    id: "pri-terrazzo",
    title: "Approve the terrazzo SOP update",
    owner: "Ron",
    due: "Aug 6",
    status: "Ready for review",
    urgency: "Next 2 weeks",
    market: "Government / county",
    nextAction: "Review the drafted update and publish or send back",
    why: "The Tarrant County expansion and the banking bid both reference this SOP. One review unblocks two workstreams.",
    sourceLabel: "SOP — Terrazzo restoration & care",
    sourceRoute: "/sop",
  },
];

// ---------------------------------------------------------------------------
// SOP & Training
// ---------------------------------------------------------------------------

export const SERVICE_LINES = [
  "Cleaning",
  "Terrazzo",
  "Concrete",
  "Low-moisture carpet",
  "Autonomous cleaning",
];

export const SITE_TYPES = [
  "Apartment complex",
  "Banking center",
  "Airport / terminal",
  "School / campus",
  "County facility",
];

export const SOP_ROLES = ["Technician", "Supervisor", "Site lead"];

export const sops: Sop[] = [
  {
    id: "sop-turnover",
    title: "Apartment turnover cleaning",
    serviceLine: "Cleaning",
    siteTypes: ["Apartment complex"],
    roles: ["Technician", "Supervisor"],
    status: "Current",
    acknowledged: 9,
    assigned: 14,
    updated: "Jul 20",
    summary:
      "Standard sequence for unit turnover: inspect, strip, clean, detail, and photo-verify. Used on the three-site apartment launch.",
  },
  {
    id: "sop-terrazzo",
    title: "Terrazzo restoration & care",
    serviceLine: "Terrazzo",
    siteTypes: ["Banking center", "County facility"],
    roles: ["Technician", "Site lead"],
    status: "Needs review",
    acknowledged: 4,
    assigned: 6,
    updated: "Jul 29",
    summary:
      "Restoration, honing, and maintenance program for terrazzo floors. Updated for county facility context; awaiting Ron's review before publishing.",
  },
  {
    id: "sop-concrete",
    title: "Concrete polishing safety & sequence",
    serviceLine: "Concrete",
    siteTypes: ["County facility", "School / campus"],
    roles: ["Technician"],
    status: "Draft",
    acknowledged: 0,
    assigned: 0,
    updated: "Jul 15",
    summary: "Grinding, polishing, and dust-control sequence with required PPE. Draft — not yet assigned.",
  },
  {
    id: "sop-carpet",
    title: "Low-moisture carpet program",
    serviceLine: "Low-moisture carpet",
    siteTypes: ["Apartment complex", "Banking center"],
    roles: ["Technician", "Site lead"],
    status: "Current",
    acknowledged: 6,
    assigned: 8,
    updated: "Jul 10",
    summary: "Encapsulation cleaning cycle, spotting standards, and drying-time expectations.",
  },
  {
    id: "sop-autonomous",
    title: "Autonomous cleaning deployment checklist",
    serviceLine: "Autonomous cleaning",
    siteTypes: ["Airport / terminal", "Banking center"],
    roles: ["Site lead", "Supervisor"],
    status: "Draft",
    acknowledged: 0,
    assigned: 2,
    updated: "Jul 26",
    summary:
      "Mapping, safety zones, charging, and human-oversight checkpoints for autonomous floor units. Draft pending a pilot site.",
  },
  {
    id: "sop-walkthrough",
    title: "Supervisor daily walkthrough",
    serviceLine: "Cleaning",
    siteTypes: ["Apartment complex", "Banking center", "County facility", "School / campus", "Airport / terminal"],
    roles: ["Supervisor"],
    status: "Current",
    acknowledged: 3,
    assigned: 3,
    updated: "Jun 30",
    summary: "Daily site inspection loop: quality spot-checks, supply levels, issue escalation path.",
  },
];

// ---------------------------------------------------------------------------
// Workforce
// ---------------------------------------------------------------------------

export const hubs: WorkforceHub[] = [
  {
    id: "hub-mckinney",
    name: "McKinney HQ",
    status: "Operating",
    note: "Home base. Training room and equipment staging on site.",
  },
  {
    id: "hub-austin",
    name: "Austin hub",
    status: "Planning",
    note: "Technician pipeline forming through Job Corps partnership.",
  },
  {
    id: "hub-sanantonio",
    name: "San Antonio hub",
    status: "Planning",
    note: "Paired with Austin for shared supervision until volume supports a dedicated lead.",
  },
  {
    id: "hub-houston",
    name: "Houston hub",
    status: "Needs confirmation",
    note: "No launch owner named. Planning is paused until ownership is assigned.",
  },
];

export const workforceGaps: WorkforceGap[] = [
  {
    id: "gap-houston-owner",
    hub: "Houston hub",
    role: "Launch owner",
    need: "1 owner",
    candidateStatus: "No candidate identified",
    readiness: "Needs decision",
    owner: "Unassigned",
  },
  {
    id: "gap-dallas-techs",
    hub: "McKinney HQ / Dallas",
    role: "Cleaning technician",
    need: "6 hires for apartment launch",
    candidateStatus: "4 in pipeline via Texas Workforce",
    readiness: "In progress",
    owner: "Ron",
  },
  {
    id: "gap-tarrant-super",
    hub: "Fort Worth (Tarrant County)",
    role: "Site supervisor",
    need: "1 supervisor",
    candidateStatus: "1 candidate interviewing this week",
    readiness: "In progress",
    owner: "Ron",
  },
  {
    id: "gap-austin-pipeline",
    hub: "Austin hub",
    role: "Technician pipeline",
    need: "Pipeline of 4–6 for fall",
    candidateStatus: "Job Corps partnership forming — needs confirmation",
    readiness: "Needs confirmation",
    owner: "Karl",
  },
];

// ---------------------------------------------------------------------------
// Event log (recent changes) — powers "Recent changes" and AI briefing sources
// ---------------------------------------------------------------------------

export const seedEvents: EventEntry[] = [
  {
    id: "ev-1",
    when: "Today, 7:40 AM",
    text: "Portfolio director asked for a launch readiness summary before expanding Jim Lake scope.",
    sourceLabel: "Jim Lake Properties",
    sourceRoute: "/opportunities/opp-jimlake",
  },
  {
    id: "ev-2",
    when: "Yesterday",
    text: "Insurance certificate item flagged as blocked — carrier has not returned the updated certificate.",
    sourceLabel: "Three apartment-complex launch",
    sourceRoute: "/launches/launch-apartments",
  },
  {
    id: "ev-3",
    when: "Yesterday",
    text: "Terrazzo restoration & care SOP updated for county facilities; awaiting review.",
    sourceLabel: "SOP — Terrazzo restoration & care",
    sourceRoute: "/sop",
  },
  {
    id: "ev-4",
    when: "2 days ago",
    text: "Banking bid requirements packet received; review started.",
    sourceLabel: "Statewide banking centers",
    sourceRoute: "/opportunities/opp-banking",
  },
  {
    id: "ev-5",
    when: "2 days ago",
    text: "Walkthrough and punch list completed at apartment Site A.",
    sourceLabel: "Three apartment-complex launch",
    sourceRoute: "/launches/launch-apartments",
  },
  {
    id: "ev-6",
    when: "3 days ago",
    text: "Two of four technician candidates advanced to interviews via Texas Workforce.",
    sourceLabel: "Workforce — Dallas technicians",
    sourceRoute: "/workforce",
  },
  {
    id: "ev-7",
    when: "4 days ago",
    text: "Follow-up sent to DFW airport contact proposing walkthrough dates.",
    sourceLabel: "DFW airport",
    sourceRoute: "/opportunities/opp-dfw",
  },
  {
    id: "ev-8",
    when: "5 days ago",
    text: "Houston hub planning paused — no launch owner assigned.",
    sourceLabel: "Workforce — Houston hub",
    sourceRoute: "/workforce",
  },
];

// ---------------------------------------------------------------------------
// AI briefing
// ---------------------------------------------------------------------------

export const briefingSentences: BriefingSentence[] = [
  {
    text: "The apartment-complex launch is progressing on staffing and site readiness, but its one blocked required item — the updated insurance certificate — is now past its follow-up window.",
    sourceLabel: "Three apartment-complex launch",
    sourceRoute: "/launches/launch-apartments",
  },
  {
    text: "The statewide banking bid closes Aug 12 and the insurance-limits question is still open, which makes the requirements review the most time-sensitive item this week.",
    sourceLabel: "Statewide banking centers",
    sourceRoute: "/opportunities/opp-banking",
  },
  {
    text: "Jim Lake's portfolio director requested a readiness summary before expanding scope — the expansion conversation is now waiting on the launch, not the other way around.",
    sourceLabel: "Jim Lake Properties",
    sourceRoute: "/opportunities/opp-jimlake",
  },
  {
    text: "Houston hub planning remains paused because no launch owner has been named; this is the only hub without ownership.",
    sourceLabel: "Workforce — Houston hub",
    sourceRoute: "/workforce",
  },
  {
    text: "The terrazzo SOP update is drafted and awaiting Ron's review; it is referenced by both the Tarrant County expansion and the banking bid.",
    sourceLabel: "SOP — Terrazzo restoration & care",
    sourceRoute: "/sop",
  },
];

export const recommendations: Recommendation[] = [
  {
    id: "rec-banking",
    kind: "Prioritization",
    text: "Address the banking bid requirements review before anything else this week — it has the nearest hard deadline (Aug 12) and other items depend on the insurance answer.",
    qualifier: "Recommendation — based on 3 linked records. You can change this priority.",
    sources: [
      { label: "Statewide banking centers", route: "/opportunities/opp-banking" },
      { label: "Priority: banking bid review", route: "/" },
      { label: "Event: requirements packet received", route: "/briefing" },
    ],
    state: "open",
  },
  {
    id: "rec-houston",
    kind: "Gap detection",
    text: "Possible gap: the Houston hub has no launch owner, and the Houston-dependent items in workforce planning have no due dates.",
    qualifier: "Possible gap — not yet confirmed by a person.",
    sources: [
      { label: "Workforce — Houston hub", route: "/workforce" },
      { label: "Priority: assign Houston owner", route: "/" },
    ],
    state: "open",
  },
  {
    id: "rec-jimlake-draft",
    kind: "Drafting",
    text: "Draft a readiness summary for the Jim Lake portfolio director from the launch checklist, so the expansion conversation can move.",
    qualifier: "Draft only — a person must edit and approve before it is sent.",
    sources: [
      { label: "Jim Lake Properties", route: "/opportunities/opp-jimlake" },
      { label: "Three apartment-complex launch", route: "/launches/launch-apartments" },
    ],
    draft:
      "Hi [portfolio director],\n\nAhead of expanding scope, here is where the three-site launch stands (illustrative):\n\n• Site A walkthrough complete; Sites B and C scheduled for Aug 8\n• 4 of 6 technicians in pipeline; 2 of 3 supervisors identified\n• Equipment delivered; crew SOP acknowledgments 9 of 14 complete\n• One open item: updated insurance certificate (expected this week)\n\nWe suggest reviewing expansion scope for the two additional properties once Sites B and C walkthroughs are done. Happy to walk through details Thursday.\n\n— Demetrius",
    state: "open",
  },
  {
    id: "rec-approval-gap",
    kind: "Gap detection",
    text: "Possible gap: the leadership sign-off item on the apartment launch is scheduled after the launch target if walkthroughs slip — consider moving the sign-off checkpoint earlier.",
    qualifier: "Possible gap — needs confirmation against the actual schedule.",
    sources: [{ label: "Three apartment-complex launch", route: "/launches/launch-apartments" }],
    state: "open",
  },
  {
    id: "rec-sop-match",
    kind: "SOP assistance",
    text: "The 'Terrazzo restoration & care' SOP matches the banking-center lobby context in the statewide bid. No autonomous-cleaning SOP exists for banking centers — shown as not found rather than invented.",
    qualifier: "Match based on service line and site type tags. Source shown; nothing generated.",
    sources: [
      { label: "SOP — Terrazzo restoration & care", route: "/sop" },
      { label: "Statewide banking centers", route: "/opportunities/opp-banking" },
    ],
    state: "open",
  },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function launchReadiness(launch: Launch): number {
  const required = launch.items.filter((i) => i.required);
  if (required.length === 0) return 0;
  const complete = required.filter((i) => i.status === "Complete").length;
  return Math.round((complete / required.length) * 100);
}
