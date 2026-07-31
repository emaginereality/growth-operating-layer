import { useState } from "react";
import { Card, Chip, SectionHeading } from "../components/ui";
import { SERVICE_LINES, SITE_TYPES, SOP_ROLES } from "../data/seed";
import { useStore } from "../state/store";

export function SopTraining() {
  const { state, dispatch } = useStore();
  const [serviceLine, setServiceLine] = useState("All");
  const [siteType, setSiteType] = useState("All");
  const [role, setRole] = useState("All");
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = state.sops.filter(
    (s) =>
      (serviceLine === "All" || s.serviceLine === serviceLine) &&
      (siteType === "All" || s.siteTypes.includes(siteType)) &&
      (role === "All" || s.roles.includes(role)),
  );

  const selectCls =
    "rounded-lg border border-navy-200 bg-white px-2 py-1 text-xs text-navy-700 hover:border-navy-400";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold text-navy-950">SOP & Training</h1>
          <p className="text-sm text-navy-500">
            One standard per service, adapted per site and role. Acknowledgments show who is ready.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select aria-label="Filter by service line" className={selectCls} value={serviceLine} onChange={(e) => setServiceLine(e.target.value)}>
            {["All", ...SERVICE_LINES].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <select aria-label="Filter by site type" className={selectCls} value={siteType} onChange={(e) => setSiteType(e.target.value)}>
            {["All", ...SITE_TYPES].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <select aria-label="Filter by role" className={selectCls} value={role} onChange={(e) => setRole(e.target.value)}>
            {["All", ...SOP_ROLES].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
      </div>

      <SectionHeading
        title={`${filtered.length} procedure${filtered.length === 1 ? "" : "s"}`}
        hint="Procedures are illustrative outlines, not operational documents."
      />
      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((s) => {
          const open = openId === s.id;
          return (
            <Card key={s.id} className="p-4">
              <div className="flex items-start justify-between gap-2">
                <button
                  onClick={() => setOpenId(open ? null : s.id)}
                  className="text-left text-sm font-semibold text-navy-900 hover:text-navy-600 hover:underline"
                >
                  {s.title}
                </button>
                <Chip label={s.status} />
              </div>
              <p className="mt-0.5 text-xs text-navy-500">
                {s.serviceLine} · {s.siteTypes.join(", ")}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {s.roles.map((r) => (
                  <span
                    key={r}
                    className="rounded-md bg-navy-50 px-2 py-0.5 text-[11px] font-medium text-navy-600"
                  >
                    {r}
                  </span>
                ))}
              </div>

              {open && (
                <p className="mt-3 rounded-lg bg-navy-50 p-3 text-xs leading-relaxed text-navy-700">
                  {s.summary}
                </p>
              )}

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-navy-50 pt-3">
                <div className="text-xs text-navy-500">
                  {s.assigned > 0 ? (
                    <>
                      Acknowledged{" "}
                      <span
                        className={`font-semibold ${
                          s.acknowledged === s.assigned ? "text-success-700" : "text-navy-800"
                        }`}
                      >
                        {s.acknowledged}/{s.assigned}
                      </span>{" "}
                      · updated {s.updated}
                    </>
                  ) : (
                    <>Not yet assigned · updated {s.updated}</>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setOpenId(open ? null : s.id)}
                    className="rounded-md border border-navy-200 px-2.5 py-1 text-xs font-medium text-navy-600 hover:bg-navy-50"
                  >
                    {open ? "Close" : "Open SOP"}
                  </button>
                  <button
                    onClick={() => dispatch({ type: "sop/assign", id: s.id })}
                    className="rounded-md bg-navy-800 px-2.5 py-1 text-xs font-medium text-white hover:bg-navy-700"
                  >
                    Assign training
                  </button>
                </div>
              </div>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <Card className="p-6 text-sm text-navy-500 md:col-span-2">
            No procedure found for this combination. The AI assistant reports “not found” rather
            than inventing a procedure.
          </Card>
        )}
      </div>
    </div>
  );
}
