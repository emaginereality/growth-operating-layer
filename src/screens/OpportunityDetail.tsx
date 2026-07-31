import { Link, useNavigate, useParams } from "react-router-dom";
import { Card, Chip, PrimaryButton, SectionHeading } from "../components/ui";
import { opportunities } from "../data/seed";
import { useStore } from "../state/store";

export function OpportunityDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dispatch } = useStore();
  const opp = opportunities.find((o) => o.id === id);

  if (!opp) {
    return (
      <Card className="p-6">
        <p className="text-sm text-navy-600">Opportunity not found.</p>
        <Link to="/opportunities" className="mt-2 inline-block text-sm text-navy-600 underline">
          Back to opportunities
        </Link>
      </Card>
    );
  }

  const prepareLaunch = () => {
    if (opp.launchId) {
      navigate(`/launches/${opp.launchId}`);
    } else {
      dispatch({
        type: "toast",
        text: "In the full product this would create a launch workspace from the template. Opening the template example.",
      });
      navigate("/launches/launch-apartments");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Link to="/opportunities" className="text-xs font-medium text-navy-500 hover:underline">
          ← All opportunities
        </Link>
        <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-xl font-semibold text-navy-950">{opp.name}</h1>
              <Chip label={opp.confidence} />
              <Chip label={opp.stage} />
            </div>
            <p className="mt-1 text-sm text-navy-500">
              {opp.market} · Owner <span className="font-medium text-navy-700">{opp.owner}</span> ·
              Target <span className="font-medium text-navy-700">{opp.targetDate}</span>
            </p>
          </div>
          <PrimaryButton onClick={prepareLaunch}>
            {opp.launchId ? "Open launch workspace" : "Prepare launch"}
          </PrimaryButton>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-navy-700">{opp.summary}</p>
      </div>

      {/* Upcoming commitment — surfaced first per PRD §12 */}
      <Card className="border-l-4 border-l-navy-700 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-navy-500">
          Next commitment
        </p>
        <p className="mt-1 text-sm font-medium text-navy-900">{opp.nextAction}</p>
        <p className="mt-0.5 text-xs text-navy-500">
          Owner {opp.owner} · Target {opp.targetDate}
        </p>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <section>
          <SectionHeading title="Open questions" hint="Missing information beats long notes." />
          <Card className="p-4">
            <ul className="space-y-2.5">
              {opp.openQuestions.map((q) => (
                <li key={q} className="flex items-start gap-2 text-sm text-navy-700">
                  <span className="mt-0.5 text-caution-600" aria-hidden>
                    ?
                  </span>
                  {q}
                </li>
              ))}
              {opp.openQuestions.length === 0 && (
                <li className="text-sm text-navy-400">No open questions recorded.</li>
              )}
            </ul>
          </Card>
        </section>

        <section>
          <SectionHeading title="Requirements" />
          <Card className="p-4">
            <ul className="space-y-2.5">
              {opp.requirements.map((r) => (
                <li key={r} className="flex items-start gap-2 text-sm text-navy-700">
                  <span className="mt-0.5 text-navy-400" aria-hidden>
                    •
                  </span>
                  {r}
                </li>
              ))}
              {opp.requirements.length === 0 && (
                <li className="text-sm text-navy-400">Requirements not yet gathered.</li>
              )}
            </ul>
          </Card>
        </section>

        <section>
          <SectionHeading title="Contacts & roles" hint="Illustrative contacts — no real personal information." />
          <Card className="divide-y divide-navy-50 p-4">
            {opp.contacts.map((c) => (
              <div key={c.name} className="py-2.5 first:pt-0 last:pb-0">
                <p className="text-sm font-medium text-navy-900">{c.name}</p>
                <p className="text-xs text-navy-500">{c.role}</p>
                <p className="mt-1 text-xs text-navy-600">{c.note}</p>
              </div>
            ))}
            {opp.contacts.length === 0 && (
              <p className="text-sm text-navy-400">No contacts recorded yet.</p>
            )}
          </Card>
        </section>

        <section>
          <SectionHeading title="Documents" hint="Placeholder — file storage is not connected in this prototype." />
          <Card className="p-4">
            <ul className="space-y-2.5">
              {opp.documents.map((d) => (
                <li key={d.name} className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-2 text-navy-700">
                    <span className="text-navy-300" aria-hidden>
                      ▤
                    </span>
                    {d.name}
                  </span>
                  <span className="text-xs text-navy-500">{d.status}</span>
                </li>
              ))}
              {opp.documents.length === 0 && (
                <li className="text-sm text-navy-400">No documents yet.</li>
              )}
            </ul>
          </Card>
        </section>

        <section>
          <SectionHeading title="Notes" />
          <Card className="p-4">
            <ul className="space-y-2.5">
              {opp.notes.map((n) => (
                <li key={n} className="text-sm leading-relaxed text-navy-700">
                  {n}
                </li>
              ))}
            </ul>
          </Card>
        </section>

        <section>
          <SectionHeading title="Activity timeline" />
          <Card className="p-4">
            <ol className="relative space-y-4 border-l border-navy-100 pl-4">
              {opp.timeline.map((t) => (
                <li key={t.date + t.text}>
                  <span
                    className="absolute -left-[5px] mt-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-navy-300"
                    aria-hidden
                  />
                  <p className="text-xs font-medium text-navy-400">{t.date}</p>
                  <p className="text-sm text-navy-700">{t.text}</p>
                </li>
              ))}
            </ol>
          </Card>
        </section>
      </div>
    </div>
  );
}
