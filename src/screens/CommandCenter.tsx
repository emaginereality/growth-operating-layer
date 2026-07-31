import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Card,
  Chip,
  GhostButton,
  Meter,
  OwnerBadge,
  OwnerSelect,
  SectionHeading,
  SourceLink,
} from "../components/ui";
import { useStore } from "../state/store";
import {
  launchReadiness,
  opportunities,
  STAGES,
  type Owner,
  type Priority,
} from "../data/seed";

const summaryCards = [
  {
    label: "Decisions needed",
    value: 3,
    detail: "Pilot contract, Houston owner, MSA term",
    tone: "caution" as const,
  },
  {
    label: "Launches in motion",
    value: 2,
    detail: "Apartment complexes · Tarrant County",
    tone: "neutral" as const,
  },
  {
    label: "At-risk items",
    value: 2,
    detail: "Insurance blocker · banking bid window",
    tone: "danger" as const,
  },
  {
    label: "Recent changes",
    value: 8,
    detail: "Since Monday's review",
    tone: "neutral" as const,
  },
];

function PriorityCard({ priority }: { priority: Priority }) {
  const { dispatch } = useStore();
  const [showWhy, setShowWhy] = useState(false);
  const done = priority.done;

  return (
    <Card className={`p-4 ${done ? "opacity-55" : ""}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <Link
          to={priority.sourceRoute}
          className="text-sm font-semibold text-navy-900 hover:text-navy-600 hover:underline"
        >
          {priority.title}
        </Link>
        <Chip label={done ? "Complete" : priority.status} />
      </div>
      <p className="mt-1.5 text-sm text-navy-600">
        <span className="font-medium text-navy-500">Next action:</span> {priority.nextAction}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-navy-500">
        <OwnerSelect
          value={priority.owner}
          ariaLabel={`Owner for ${priority.title}`}
          onChange={(o: Owner) => dispatch({ type: "priority/owner", id: priority.id, owner: o })}
        />
        <span>
          Due <span className="font-medium text-navy-700">{priority.due}</span>
        </span>
        <span>{priority.market}</span>
        <SourceLink label={priority.sourceLabel} route={priority.sourceRoute} />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-navy-50 pt-3">
        <button
          onClick={() => setShowWhy((v) => !v)}
          className="text-xs font-medium text-navy-500 underline-offset-2 hover:text-navy-800 hover:underline"
        >
          {showWhy ? "Hide" : "Why prioritized?"}
        </button>
        <div className="ml-auto flex gap-2">
          {!done && (
            <>
              <button
                onClick={() =>
                  dispatch({ type: "priority/status", id: priority.id, status: "Ready for review" })
                }
                className="rounded-md border border-navy-200 px-2.5 py-1 text-xs font-medium text-navy-600 hover:bg-navy-50"
              >
                Request review
              </button>
              <button
                onClick={() =>
                  dispatch({
                    type: "priority/status",
                    id: priority.id,
                    status: "Complete",
                    done: true,
                  })
                }
                className="rounded-md bg-navy-800 px-2.5 py-1 text-xs font-medium text-white hover:bg-navy-700"
              >
                Mark complete
              </button>
            </>
          )}
        </div>
      </div>
      {showWhy && (
        <p className="mt-2 rounded-lg bg-navy-50 p-2.5 text-xs leading-relaxed text-navy-600">
          {priority.why}
        </p>
      )}
    </Card>
  );
}

export function CommandCenter() {
  const { state } = useStore();
  const navigate = useNavigate();
  const [ownerFilter, setOwnerFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [urgencyFilter, setUrgencyFilter] = useState<string>("All");
  const [marketFilter, setMarketFilter] = useState<string>("All");

  const markets = useMemo(
    () => ["All", ...Array.from(new Set(state.priorities.map((p) => p.market)))],
    [state.priorities],
  );

  const filtered = state.priorities.filter(
    (p) =>
      (ownerFilter === "All" || p.owner === ownerFilter) &&
      (statusFilter === "All" || p.status === statusFilter) &&
      (urgencyFilter === "All" || p.urgency === urgencyFilter) &&
      (marketFilter === "All" || p.market === marketFilter),
  );

  const stageCounts = STAGES.map((s) => ({
    stage: s,
    count: opportunities.filter((o) => o.stage === s).length,
  }));

  const selectCls =
    "rounded-lg border border-navy-200 bg-white px-2 py-1 text-xs text-navy-700 hover:border-navy-400";

  return (
    <div className="space-y-8">
      {/* Today summary */}
      <section>
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h1 className="text-xl font-semibold text-navy-950">Today</h1>
            <p className="text-sm text-navy-500">
              Friday, July 31 · The operating picture across all markets ·{" "}
              <span className="text-navy-400">counts are illustrative</span>
            </p>
          </div>
          <Link
            to="/briefing"
            className="text-sm font-medium text-navy-600 underline-offset-2 hover:text-navy-900 hover:underline"
          >
            Open AI briefing →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {summaryCards.map((c) => (
            <Card key={c.label} className="p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-navy-400">
                {c.label}
              </p>
              <p
                className={`mt-1 text-2xl font-semibold ${
                  c.tone === "danger"
                    ? "text-danger-600"
                    : c.tone === "caution"
                      ? "text-caution-600"
                      : "text-navy-900"
                }`}
              >
                {c.value}
              </p>
              <p className="mt-1 text-xs text-navy-500">{c.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Today's priorities */}
      <section>
        <SectionHeading
          title="Today's priorities"
          hint="Ranked by urgency and business impact. Click a title to open the source record."
          action={
            <div className="flex flex-wrap gap-2">
              <select aria-label="Filter by owner" className={selectCls} value={ownerFilter} onChange={(e) => setOwnerFilter(e.target.value)}>
                {["All", "Demetrius", "Ron", "Karl", "Derek", "Unassigned"].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <select aria-label="Filter by market" className={selectCls} value={marketFilter} onChange={(e) => setMarketFilter(e.target.value)}>
                {markets.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
              <select aria-label="Filter by status" className={selectCls} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                {["All", "Needs decision", "Blocked", "In progress", "Ready for review"].map(
                  (s) => (
                    <option key={s}>{s}</option>
                  ),
                )}
              </select>
              <select aria-label="Filter by urgency" className={selectCls} value={urgencyFilter} onChange={(e) => setUrgencyFilter(e.target.value)}>
                {["All", "This week", "Next 2 weeks", "This month"].map((u) => (
                  <option key={u}>{u}</option>
                ))}
              </select>
            </div>
          }
        />
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => (
            <PriorityCard key={p.id} priority={p} />
          ))}
          {filtered.length === 0 && (
            <Card className="p-6 text-sm text-navy-500 md:col-span-2 xl:col-span-3">
              No priorities match these filters.
            </Card>
          )}
        </div>
      </section>

      {/* Active launches */}
      <section>
        <SectionHeading
          title="Active launches"
          hint="Readiness is calculated from completed required items — it is not operational or legal sign-off."
        />
        <div className="grid gap-3 md:grid-cols-2">
          {state.launches.map((l) => {
            const blocked = l.items.filter((i) => i.blocked).length;
            return (
              <Card key={l.id} className="p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <Link
                      to={`/launches/${l.id}`}
                      className="text-sm font-semibold text-navy-900 hover:text-navy-600 hover:underline"
                    >
                      {l.name}
                    </Link>
                    <p className="text-xs text-navy-500">
                      {l.market} · Owner {l.owner} · Target {l.target}
                    </p>
                  </div>
                  <Chip label={l.statusLabel} />
                </div>
                <div className="mt-3">
                  <Meter value={launchReadiness(l)} />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  {blocked > 0 ? (
                    <span className="font-medium text-danger-600">
                      {blocked} blocked item{blocked > 1 ? "s" : ""}
                    </span>
                  ) : (
                    <span className="text-navy-400">No blocked items</span>
                  )}
                  <GhostButton onClick={() => navigate(`/launches/${l.id}`)}>
                    Open launch workspace
                  </GhostButton>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Opportunity pulse */}
        <section>
          <SectionHeading
            title="Opportunity pulse"
            action={
              <Link
                to="/opportunities"
                className="text-xs font-medium text-navy-600 underline-offset-2 hover:underline"
              >
                View all opportunities →
              </Link>
            }
          />
          <Card className="p-4">
            <ul className="divide-y divide-navy-50">
              {stageCounts.map(({ stage, count }) => (
                <li key={stage} className="flex items-center justify-between py-2 text-sm">
                  <span className="text-navy-700">{stage}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      count > 0 ? "bg-navy-100 text-navy-800" : "bg-navy-50 text-navy-300"
                    }`}
                  >
                    {count}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[11px] text-navy-400">
              Counts are illustrative and reflect seeded prototype records only.
            </p>
          </Card>
        </section>

        {/* Recent changes / AI briefing preview */}
        <section>
          <SectionHeading
            title="What changed"
            hint="From the prototype event log. Every entry links to its source."
            action={
              <Link
                to="/briefing"
                className="text-xs font-medium text-navy-600 underline-offset-2 hover:underline"
              >
                Full AI briefing →
              </Link>
            }
          />
          <Card className="p-4">
            <ul className="space-y-3">
              {state.events.slice(0, 5).map((ev) => (
                <li key={ev.id} className="text-sm">
                  <p className="text-navy-700">{ev.text}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-navy-400">
                    <span>{ev.when}</span>
                    <SourceLink label={ev.sourceLabel} route={ev.sourceRoute} />
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </section>
      </div>

      {/* Ownership strip */}
      <section>
        <SectionHeading title="Illustrative ownership" />
        <div className="flex flex-wrap gap-3">
          {(
            [
              ["Demetrius", "Growth & relationships"],
              ["Ron", "Operations, training, P&L"],
            ] as const
          ).map(([name, role]) => (
            <Card key={name} className="flex items-center gap-3 px-4 py-2.5">
              <OwnerBadge owner={name} showName={false} />
              <div>
                <p className="text-sm font-medium text-navy-900">{name}</p>
                <p className="text-xs text-navy-500">{role}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
