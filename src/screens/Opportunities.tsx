import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, Chip, OwnerBadge, SectionHeading } from "../components/ui";
import { opportunities, STAGES } from "../data/seed";

export function Opportunities() {
  const [market, setMarket] = useState("All");
  const [stage, setStage] = useState("All");
  const [owner, setOwner] = useState("All");
  const [needsConfirmation, setNeedsConfirmation] = useState(false);

  const markets = ["All", ...Array.from(new Set(opportunities.map((o) => o.market)))];
  const filtered = opportunities.filter(
    (o) =>
      (market === "All" || o.market === market) &&
      (stage === "All" || o.stage === stage) &&
      (owner === "All" || o.owner === owner) &&
      (!needsConfirmation || o.confidence === "Needs confirmation"),
  );

  const selectCls =
    "rounded-lg border border-navy-200 bg-white px-2 py-1 text-xs text-navy-700 hover:border-navy-400";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold text-navy-950">Opportunities</h1>
          <p className="text-sm text-navy-500">
            Relationships, bids, and expansion paths — every card shows its next action.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select aria-label="Filter by market" className={selectCls} value={market} onChange={(e) => setMarket(e.target.value)}>
            {markets.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
          <select aria-label="Filter by stage" className={selectCls} value={stage} onChange={(e) => setStage(e.target.value)}>
            {["All", ...STAGES].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <select aria-label="Filter by owner" className={selectCls} value={owner} onChange={(e) => setOwner(e.target.value)}>
            {["All", "Demetrius", "Ron", "Karl", "Derek", "Unassigned"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <label className="flex items-center gap-1.5 text-xs text-navy-600">
            <input
              type="checkbox"
              checked={needsConfirmation}
              onChange={(e) => setNeedsConfirmation(e.target.checked)}
              className="accent-navy-700"
            />
            Needs confirmation only
          </label>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {STAGES.map((s) => {
          const cards = filtered.filter((o) => o.stage === s);
          return (
            <section key={s}>
              <SectionHeading
                title={s}
                action={
                  <span className="rounded-full bg-navy-100 px-2 py-0.5 text-[11px] font-semibold text-navy-700">
                    {cards.length}
                  </span>
                }
              />
              <div className="space-y-3">
                {cards.map((o) => (
                  <Card key={o.id} className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/opportunities/${o.id}`}
                        className="text-sm font-semibold text-navy-900 hover:text-navy-600 hover:underline"
                      >
                        {o.name}
                      </Link>
                      <Chip label={o.confidence} />
                    </div>
                    <p className="mt-0.5 text-xs text-navy-500">{o.market}</p>
                    <p className="mt-2 rounded-lg bg-navy-50 px-2.5 py-2 text-xs leading-relaxed text-navy-700">
                      <span className="font-semibold text-navy-500">Next action: </span>
                      {o.nextAction}
                    </p>
                    <div className="mt-3 flex items-center justify-between text-xs text-navy-500">
                      <OwnerBadge owner={o.owner} />
                      <span>
                        Target <span className="font-medium text-navy-700">{o.targetDate}</span>
                      </span>
                    </div>
                  </Card>
                ))}
                {cards.length === 0 && (
                  <div className="rounded-xl border border-dashed border-navy-200 p-4 text-center text-xs text-navy-400">
                    Every opportunity needs an owner and a next action.
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
