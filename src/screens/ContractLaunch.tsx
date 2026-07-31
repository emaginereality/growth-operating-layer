import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Card,
  Chip,
  GhostButton,
  Meter,
  Modal,
  OwnerSelect,
  PrimaryButton,
  SectionHeading,
  SourceLink,
} from "../components/ui";
import {
  LAUNCH_SECTIONS,
  launchReadiness,
  type ItemStatus,
  type LaunchItem,
  type Owner,
} from "../data/seed";
import { useStore } from "../state/store";

function BlockerModal({
  item,
  launchId,
  onClose,
}: {
  item: LaunchItem;
  launchId: string;
  onClose: () => void;
}) {
  const { dispatch } = useStore();
  const [what, setWhat] = useState("");
  const [who, setWho] = useState<Owner>(item.owner);
  const [decision, setDecision] = useState("");

  const submit = () => {
    dispatch({
      type: "launch/blocker",
      launchId,
      itemId: item.id,
      what: what || "Blocked — details not provided.",
      who,
      decision: decision || "to be defined by the owner.",
    });
    onClose();
  };

  return (
    <Modal title="Flag a blocker" onClose={onClose}>
      <p className="mb-3 text-xs text-navy-500">
        Item: <span className="font-medium text-navy-800">{item.title}</span>
      </p>
      <label className="mb-3 block text-sm">
        <span className="mb-1 block font-medium text-navy-700">What is blocked?</span>
        <textarea
          value={what}
          onChange={(e) => setWhat(e.target.value)}
          rows={2}
          className="w-full rounded-lg border border-navy-200 p-2 text-sm focus:border-navy-500 focus:outline-none"
          placeholder="e.g. Carrier has not returned the updated certificate."
        />
      </label>
      <label className="mb-3 block text-sm">
        <span className="mb-1 block font-medium text-navy-700">Who owns it?</span>
        <OwnerSelect value={who} onChange={setWho} />
      </label>
      <label className="mb-4 block text-sm">
        <span className="mb-1 block font-medium text-navy-700">What decision is needed?</span>
        <textarea
          value={decision}
          onChange={(e) => setDecision(e.target.value)}
          rows={2}
          className="w-full rounded-lg border border-navy-200 p-2 text-sm focus:border-navy-500 focus:outline-none"
          placeholder="e.g. Escalate to the agent if no response by Aug 4."
        />
      </label>
      <div className="flex justify-end gap-2">
        <GhostButton onClick={onClose}>Cancel</GhostButton>
        <PrimaryButton onClick={submit}>Flag blocker & route to owner</PrimaryButton>
      </div>
    </Modal>
  );
}

const statusOptions: ItemStatus[] = ["Not started", "In progress", "Complete"];

function ItemRow({ item, launchId }: { item: LaunchItem; launchId: string }) {
  const { dispatch } = useStore();
  const [showBlocker, setShowBlocker] = useState(false);
  const [showNotes, setShowNotes] = useState(false);

  return (
    <li className={`py-3 ${item.blocked ? "rounded-lg bg-danger-50/60 px-3 -mx-1" : ""}`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <div className="min-w-0 flex-1 basis-52">
          <p className="text-sm font-medium text-navy-900">
            {item.title}
            {!item.required && (
              <span className="ml-2 text-[11px] font-normal text-navy-400">optional</span>
            )}
          </p>
          <p className="mt-0.5 text-xs text-navy-500">Due {item.due}</p>
        </div>
        <OwnerSelect
          value={item.owner}
          ariaLabel={`Owner for ${item.title}`}
          onChange={(o) => dispatch({ type: "launch/itemOwner", launchId, itemId: item.id, owner: o })}
        />
        <select
          aria-label={`Status for ${item.title}`}
          value={item.status}
          onChange={(e) =>
            dispatch({
              type: "launch/itemStatus",
              launchId,
              itemId: item.id,
              status: e.target.value as ItemStatus,
            })
          }
          className="rounded-lg border border-navy-200 bg-white px-2 py-1 text-sm text-navy-800 hover:border-navy-400"
        >
          {statusOptions.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        {item.blocked ? (
          <button
            onClick={() => dispatch({ type: "launch/clearBlocker", launchId, itemId: item.id })}
            className="rounded-md border border-danger-600 px-2 py-1 text-xs font-medium text-danger-600 hover:bg-danger-50"
          >
            Clear blocker
          </button>
        ) : (
          <button
            onClick={() => setShowBlocker(true)}
            className="rounded-md border border-navy-200 px-2 py-1 text-xs font-medium text-navy-500 hover:border-caution-600 hover:text-caution-700"
          >
            ⚑ Flag blocker
          </button>
        )}
        {(item.notes || item.blockerNote) && (
          <button
            onClick={() => setShowNotes((v) => !v)}
            className="text-xs font-medium text-navy-500 underline-offset-2 hover:underline"
          >
            {showNotes ? "Hide notes" : "Notes"}
          </button>
        )}
        {item.decisionNeeded && <Chip label="Needs decision" />}
        {item.blocked && <Chip label="Blocked" />}
        {item.status === "Complete" && <Chip label="Complete" />}
      </div>
      {showNotes && (
        <div className="mt-2 space-y-1 rounded-lg bg-navy-50 p-2.5 text-xs text-navy-600">
          {item.blockerNote && (
            <p>
              <span className="font-semibold text-danger-600">Blocker: </span>
              {item.blockerNote}
            </p>
          )}
          {item.notes && <p>{item.notes}</p>}
        </div>
      )}
      {showBlocker && (
        <BlockerModal item={item} launchId={launchId} onClose={() => setShowBlocker(false)} />
      )}
    </li>
  );
}

export function ContractLaunch() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const launch = state.launches.find((l) => l.id === id) ?? state.launches[0];
  const other = state.launches.find((l) => l.id !== launch.id);

  const blockedItems = launch.items.filter((i) => i.blocked);
  const decisionItems = launch.items.filter((i) => i.decisionNeeded && i.status !== "Complete");
  const readiness = launchReadiness(launch);

  const duplicateTemplate = () =>
    dispatch({
      type: "toast",
      text: "In the full product this launch template would be duplicated for a new site — same sections, fresh checklist.",
    });

  return (
    <div className="space-y-6">
      {/* Launch header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl font-semibold text-navy-950">{launch.name}</h1>
            <Chip label={launch.statusLabel} />
          </div>
          <p className="mt-1 text-sm text-navy-500">
            {launch.market} · Owner <span className="font-medium text-navy-700">{launch.owner}</span>{" "}
            · Launch target <span className="font-medium text-navy-700">{launch.target}</span> ·
            Phase: <span className="font-medium text-navy-700">{launch.phase}</span>
          </p>
          <p className="mt-1 text-xs text-caution-700">{launch.confirmation}</p>
          {launch.opportunityId && (
            <div className="mt-2">
              <SourceLink label="Source opportunity" route={`/opportunities/${launch.opportunityId}`} />
            </div>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          <GhostButton onClick={duplicateTemplate}>⧉ Duplicate launch template</GhostButton>
          {other && (
            <Link
              to={`/launches/${other.id}`}
              className="text-xs font-medium text-navy-500 underline-offset-2 hover:underline"
            >
              Switch to: {other.name} →
            </Link>
          )}
        </div>
      </div>

      {/* Readiness + blocked + decisions */}
      <div className="grid gap-3 lg:grid-cols-3">
        <Card className="p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-navy-500">Readiness</p>
          <div className="mt-2">
            <Meter
              value={readiness}
              label="from completed required items — not legal or operational sign-off"
            />
          </div>
          <p className="mt-2 text-xs text-navy-500">
            {launch.items.filter((i) => i.required && i.status === "Complete").length} of{" "}
            {launch.items.filter((i) => i.required).length} required items complete. Leadership
            approval is a human step and is never inferred.
          </p>
        </Card>

        <Card className="border-l-4 border-l-danger-600 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-danger-600">
            What is blocked?
          </p>
          {blockedItems.length > 0 ? (
            <ul className="mt-2 space-y-2">
              {blockedItems.map((i) => (
                <li key={i.id} className="text-sm text-navy-800">
                  <p className="font-medium">{i.title}</p>
                  <p className="text-xs text-navy-500">
                    Owner {i.owner} · due {i.due}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-navy-500">Nothing is flagged as blocked right now.</p>
          )}
        </Card>

        <Card className="border-l-4 border-l-caution-600 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-caution-700">
            Decision needed
          </p>
          {decisionItems.length > 0 ? (
            <ul className="mt-2 space-y-2">
              {decisionItems.map((i) => (
                <li key={i.id} className="text-sm text-navy-800">
                  <p className="font-medium">{i.title}</p>
                  <p className="text-xs text-navy-500">
                    Owner {i.owner} · due {i.due}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-navy-500">No open decisions on this launch.</p>
          )}
        </Card>
      </div>

      {/* Readiness sections */}
      <section>
        <SectionHeading
          title="Launch checklist"
          hint="Sections mirror how the work was described: insurance/legal, staffing, equipment, training/SOP, site readiness, reporting, customer communication, leadership approval."
        />
        <div className="space-y-4">
          {LAUNCH_SECTIONS.map((section) => {
            const items = launch.items.filter((i) => i.section === section);
            if (items.length === 0) return null;
            const complete = items.filter((i) => i.status === "Complete").length;
            return (
              <Card key={section} className="p-4">
                <div className="mb-1 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-navy-900">{section}</h3>
                  <span className="text-xs text-navy-400">
                    {complete}/{items.length} complete
                  </span>
                </div>
                <ul className="divide-y divide-navy-50">
                  {items.map((i) => (
                    <ItemRow key={i.id} item={i} launchId={launch.id} />
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
