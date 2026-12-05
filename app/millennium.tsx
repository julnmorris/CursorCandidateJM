import { millennium } from "@/content/millennium";

function StakeholderChart({ rows }: { rows: string[][] }) {
  const executive = rows.find(([label]) => label.endsWith(" · CIO"));
  const leads = rows.filter((row) => row !== executive);

  function node([label, copy]: string[]) {
    const [name, role] = label.split(" · ");
    return (
      <details key={label} className="h-fit border border-line bg-graphite">
        <summary className="focus-ring cursor-pointer px-4 py-3 hover:bg-panel">
          <span className="font-semibold">{name}</span>
          <span className="mt-1 block text-sm text-muted">{role}</span>
        </summary>
        <p className="border-t border-line px-4 py-3 text-sm leading-6 text-muted">{copy}</p>
      </details>
    );
  }

  return (
    <div>
      <p className="mb-6 text-sm text-muted">Stakeholder map for outreach. Direct reporting lines are unconfirmed.</p>
      {executive && (
        <div className="mb-6 max-w-sm sm:mx-auto">
          <p className="mb-2 text-xs uppercase text-muted sm:text-center">Executive alignment</p>
          {node(executive)}
        </div>
      )}
      <div className="border-t border-line pt-5">
        <p className="mb-3 text-xs uppercase text-muted">Functional leads</p>
        <div className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">{leads.map(node)}</div>
      </div>
    </div>
  );
}

export function Millennium() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 sm:px-10 sm:py-24">
      <p className="eyebrow">Prospecting account plan · Prepared for Chris Carr</p>
      <h1 className="briefing-title mt-4">Millennium Management</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-mist">{millennium.thesis}</p>
      <p className="mt-4 max-w-3xl leading-7 text-muted">{millennium.firstAsk}</p>
      {millennium.sections.map((section) => (
        <section key={section.title} className="mt-14 border-t border-line pt-8">
          <h2 className="mb-4 text-2xl font-bold uppercase">{section.title}</h2>
          {section.layout === "org-chart" ? <StakeholderChart rows={section.rows} /> : section.rows.map(([label, copy]) => section.expandable ? (
            <details key={label} className="border-b border-line py-3">
              <summary className="focus-ring cursor-pointer font-medium">{label}</summary>
              <p className="mt-2 leading-7 text-muted">{copy}</p>
            </details>
          ) : (
            <div key={label} className="py-3">
              <h3 className="font-medium">{label}</h3>
              <p className="mt-1 leading-7 text-muted">{copy}</p>
            </div>
          ))}
        </section>
      ))}
    </main>
  );
}
