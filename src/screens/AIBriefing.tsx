import { useState } from "react";
import {
  Card,
  Chip,
  GhostButton,
  Modal,
  PrimaryButton,
  SectionHeading,
  SourceLink,
} from "../components/ui";
import { briefingSentences, type Recommendation } from "../data/seed";
import { useStore } from "../state/store";

function RecommendationCard({ rec }: { rec: Recommendation }) {
  const { dispatch } = useStore();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(rec.editedDraft ?? rec.draft ?? "");

  const kindTone: Record<Recommendation["kind"], string> = {
    Prioritization: "bg-navy-100 text-navy-700",
    "Gap detection": "bg-caution-50 text-caution-700",
    Drafting: "bg-navy-50 text-navy-600",
    "SOP assistance": "bg-success-50 text-success-700",
  };

  return (
    <Card
      className={`p-4 ${
        rec.state === "dismissed" ? "opacity-50" : rec.state === "accepted" ? "border-success-100" : ""
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${kindTone[rec.kind]}`}>
          {rec.kind}
        </span>
        {rec.state === "accepted" && <Chip label="Complete" />}
        {rec.state === "accepted" && (
          <span className="text-xs font-medium text-success-700">Accepted — task created (illustrative)</span>
        )}
        {rec.state === "dismissed" && (
          <span className="text-xs font-medium text-navy-400">Dismissed</span>
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-navy-800">{rec.text}</p>
      <p className="mt-1.5 text-xs italic text-navy-400">{rec.qualifier}</p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-medium uppercase tracking-wide text-navy-400">
          Sources
        </span>
        {rec.sources.map((s) => (
          <SourceLink key={s.label} label={s.label} route={s.route} />
        ))}
      </div>

      {rec.state === "open" && (
        <div className="mt-3 flex flex-wrap gap-2 border-t border-navy-50 pt-3">
          <PrimaryButton onClick={() => dispatch({ type: "rec/accept", id: rec.id })}>
            Accept & create task
          </PrimaryButton>
          {rec.draft && <GhostButton onClick={() => setEditing(true)}>Edit draft</GhostButton>}
          <GhostButton onClick={() => dispatch({ type: "rec/dismiss", id: rec.id })}>
            Dismiss
          </GhostButton>
        </div>
      )}
      {rec.state !== "open" && (
        <div className="mt-3 border-t border-navy-50 pt-3">
          <button
            onClick={() => dispatch({ type: "rec/reopen", id: rec.id })}
            className="text-xs font-medium text-navy-500 underline-offset-2 hover:underline"
          >
            Reopen
          </button>
        </div>
      )}

      {editing && (
        <Modal title="Edit draft before use" onClose={() => setEditing(false)}>
          <p className="mb-2 text-xs text-navy-500">
            AI drafted this from the linked records. A person must edit and approve it before it is
            used — the prototype never sends anything.
          </p>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={12}
            className="w-full rounded-lg border border-navy-200 p-2.5 font-mono text-xs leading-relaxed text-navy-800 focus:border-navy-500 focus:outline-none"
          />
          <div className="mt-3 flex justify-end gap-2">
            <GhostButton onClick={() => setEditing(false)}>Cancel</GhostButton>
            <PrimaryButton
              onClick={() => {
                dispatch({ type: "rec/editDraft", id: rec.id, draft });
                dispatch({ type: "rec/accept", id: rec.id });
                setEditing(false);
              }}
            >
              Approve draft & create task
            </PrimaryButton>
          </div>
        </Modal>
      )}
    </Card>
  );
}

export function AIBriefing() {
  const { state } = useStore();
  const open = state.recommendations.filter((r) => r.state === "open");
  const handled = state.recommendations.filter((r) => r.state !== "open");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-semibold text-navy-950">AI Briefing</h1>
        <p className="text-sm text-navy-500">
          Generated from the prototype event log — deterministic in this demo. Every statement links
          to the record that supports it. AI suggests; leaders decide.
        </p>
      </div>

      <section>
        <SectionHeading
          title="Here is what changed since the last review"
          hint="Each sentence links to its source record."
        />
        <Card className="p-5">
          <div className="space-y-4">
            {briefingSentences.map((s) => (
              <div key={s.sourceLabel + s.text.slice(0, 20)} className="flex flex-col gap-1.5">
                <p className="text-sm leading-relaxed text-navy-800">{s.text}</p>
                <SourceLink label={s.sourceLabel} route={s.sourceRoute} />
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section>
        <SectionHeading
          title="Recommended next actions"
          hint="Each recommendation requires a human action: accept, edit, or dismiss."
        />
        <div className="grid gap-3 lg:grid-cols-2">
          {open.map((r) => (
            <RecommendationCard key={r.id} rec={r} />
          ))}
          {open.length === 0 && (
            <Card className="p-6 text-sm text-navy-500 lg:col-span-2">
              All recommendations have been reviewed. New ones would appear as records change.
            </Card>
          )}
        </div>
        {handled.length > 0 && (
          <div className="mt-4">
            <SectionHeading title="Reviewed" />
            <div className="grid gap-3 lg:grid-cols-2">
              {handled.map((r) => (
                <RecommendationCard key={r.id} rec={r} />
              ))}
            </div>
          </div>
        )}
      </section>

      <section>
        <SectionHeading
          title="Full event log"
          hint="The source of truth behind this briefing. Deterministic seeded data plus your actions in this session."
        />
        <Card className="p-4">
          <ul className="divide-y divide-navy-50">
            {state.events.map((ev) => (
              <li key={ev.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 text-sm">
                <span className="w-28 shrink-0 text-xs text-navy-400">{ev.when}</span>
                <span className="min-w-0 flex-1 basis-64 text-navy-700">{ev.text}</span>
                <SourceLink label={ev.sourceLabel} route={ev.sourceRoute} />
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  );
}
