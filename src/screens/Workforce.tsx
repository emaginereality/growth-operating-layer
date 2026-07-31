import { Card, Chip, OwnerSelect, SectionHeading } from "../components/ui";
import { hubs } from "../data/seed";
import { useStore } from "../state/store";

export function Workforce() {
  const { state, dispatch } = useStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-navy-950">Workforce</h1>
        <p className="text-sm text-navy-500">
          People, roles, hubs, and staffing gaps. Pipeline partners: Texas Workforce Commission and
          Job Corps <span className="text-navy-400">(partnerships illustrative — need confirmation)</span>.
        </p>
      </div>

      <section>
        <SectionHeading title="Hubs" />
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {hubs.map((h) => (
            <Card key={h.id} className="p-4">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-navy-900">{h.name}</p>
                <Chip label={h.status} />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-navy-600">{h.note}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          title="Staffing gaps"
          hint="Assign an owner or escalate. Readiness labels are illustrative."
        />
        <div className="space-y-3">
          {state.gaps.map((g) => (
            <Card key={g.id} className="p-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <div className="min-w-0 flex-1 basis-56">
                  <p className="text-sm font-semibold text-navy-900">
                    {g.hub} — {g.role}
                  </p>
                  <p className="mt-0.5 text-xs text-navy-500">
                    Need: {g.need} · {g.candidateStatus}
                  </p>
                </div>
                <Chip label={g.readiness} />
                <label className="flex items-center gap-1.5 text-xs text-navy-500">
                  Owner
                  <OwnerSelect
                    value={g.owner}
                    ariaLabel={`Owner for ${g.hub} ${g.role}`}
                    onChange={(o) => dispatch({ type: "gap/assign", id: g.id, owner: o })}
                  />
                </label>
                {g.escalated ? (
                  <span className="rounded-md bg-caution-50 px-2.5 py-1 text-xs font-medium text-caution-700">
                    Escalated to leadership
                  </span>
                ) : (
                  <button
                    onClick={() => dispatch({ type: "gap/escalate", id: g.id })}
                    className="rounded-md border border-navy-200 px-2.5 py-1 text-xs font-medium text-navy-600 hover:border-caution-600 hover:text-caution-700"
                  >
                    Escalate
                  </button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading title="How workforce connects to launches" />
        <Card className="p-4 text-sm leading-relaxed text-navy-700">
          <p>
            Each contract launch pulls its staffing needs from this view: the apartment launch
            needs six technicians and three supervisors from the Dallas pipeline, and the Tarrant
            County expansion needs one Fort Worth supervisor. When a hub has no owner — Houston
            today — every opportunity that depends on that hub is flagged upstream on the Command
            Center.
          </p>
        </Card>
      </section>
    </div>
  );
}
