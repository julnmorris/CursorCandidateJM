import { millennium } from "@/content/millennium";
import Image from "next/image";

function StakeholderChart({ rows }: { rows: string[][] }) {
  const executive = rows.find(([label]) => label.endsWith(" · CIO"));
  const leads = rows.filter((row) => row !== executive);

  function node([label, copy]: string[]) {
    const [name, role] = label.split(" · ");
    return (
    <details key={label} id={name.toLowerCase().replaceAll(" ", "-")} className="h-fit scroll-mt-6 border border-line bg-graphite">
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
  const stakeholders = millennium.sections.find((section) => section.layout === "org-chart");
  return (
    <main className="relative isolate mx-auto max-w-5xl px-6 py-16 sm:px-10 sm:py-24">
      <div className="noise -z-10" aria-hidden="true" />
      <Image src="/millennium-wordmark.png" alt="Millennium" width={274} height={73} className="mb-5 h-auto w-36 object-contain sm:w-44" unoptimized />
      <p className="eyebrow">Prospecting account plan</p>
      <h1 className="briefing-title mt-4">Millennium Management</h1>
      <p className="mt-5 text-sm text-muted">Interview case study.</p>
      <p className="mt-4 leading-7"><strong>Public context.</strong> Millennium uses Claude Code broadly and has an AI Lab that evaluates emerging technology. <a className="underline" href="https://www.mlp.com/life-at-millennium/millennium-and-anthropic-to-co-develop-ai-powered-digital-risk-analyst/">Millennium announcement</a></p>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-mist"><strong>Account hypothesis.</strong> {millennium.thesis}</p>
      <p className="mt-4 max-w-3xl leading-7 text-muted">{millennium.firstAsk}</p>
      <nav aria-label="Account plan sections" className="mt-6 flex flex-wrap gap-4 text-sm underline">
        <a href="#evaluation">90-day plan</a><a href="#scorecard">Scorecard</a><a href="#stakeholders">Org chart</a>
      </nav>
      <section className="mt-8 card p-5">
        <h2 className="text-lg font-bold">Hypothesis / pre-discovery</h2>
        <p className="mt-2 text-muted"><strong>Next commitment:</strong> a named repository owner and one recurring backlog category. <strong>Biggest risk:</strong> no meaningful gap versus the incumbent within Millennium’s approved controls and cost ceiling.</p>
      </section>
      {stakeholders && (
        <section id="stakeholders" className="mt-12 scroll-mt-6 border-t border-line pt-8">
          <h2 className="mb-4 text-2xl font-bold uppercase">{stakeholders.title}</h2>
          <StakeholderChart rows={stakeholders.rows} />
        </section>
      )}
      <section className="mt-12">
        <h2 className="text-2xl font-bold uppercase">Three routes into the account</h2>
        <p className="mt-3 text-muted">First, confirm account ownership and existing Cursor or Grok Build activity internally. Use direct outbound to the relevant lead, or request a warm introduction where an internal teammate has a real relationship.</p>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {millennium.routes.map(([title, angle, ask, fallback]) => (
            <article key={title} className="card p-4 text-sm leading-6">
              <h3 className="font-bold"><a className="underline" href={`#${title.split(" / ")[1].toLowerCase().replaceAll(" ", "-")}`}>{title}</a></h3>
              <p className="mt-2 text-muted">{angle}</p>
              <p className="mt-2"><strong>Ask.</strong> {ask}</p>
              <p className="mt-2 text-muted"><strong>Fallback.</strong> {fallback}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="evaluation" className="mt-12 scroll-mt-6">
        <h2 className="text-2xl font-bold uppercase">Proposed 90-day evaluation</h2>
        <p className="mt-3 leading-7 text-muted">The AE owns qualification, stakeholders, commercial decisions, and forecast. Field Engineering owns the technical evaluation and partners on security and deployment.</p>
        <p className="mt-2 text-sm"><a className="underline" href="https://job-boards.greenhouse.io/spacex/jobs/8965817002">Financial Services Field Engineer</a> · <a className="underline" href="https://job-boards.greenhouse.io/spacex/jobs/8961585002">Strategic Enterprise AE</a></p>
        <ol className="mt-5 space-y-3">
          {millennium.swimlane.map(([period, engineering, security, commercial, gate]) => (
            <li key={period} className="card p-4 sm:p-5">
              <h3 className="font-bold">{period}</h3>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                {[["Engineering", engineering], ["Security and vendor risk", security], ["Commercial", commercial]].map(([track, copy]) => (
                  <div key={track} className="border-t border-line pt-2 text-sm leading-6"><strong>{track}</strong><p className="text-muted">{copy}</p></div>
                ))}
              </div>
              <p className="mt-3 border-t border-line pt-2 text-sm"><strong>Gate.</strong> {gate}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 border-l-2 border-line pl-4 text-muted"><strong>Synthetic demo path.</strong> If vendor approval slips, Field Engineering demonstrates the workflow in a synthetic repository. The AE moves the customer pilot and readout dates. Customer repository access waits for approval.</p>
      </section>
      <section id="scorecard" className="mt-12 scroll-mt-6">
        <h2 className="text-2xl font-bold uppercase">Workflow and scorecard</h2>
        <h3 className="mt-4 font-semibold">Synthetic dependency-update example</h3>
        <ol className="mt-3 grid gap-2 sm:grid-cols-4">{millennium.workflow.map((step, index) => <li key={step} className="card p-3 text-sm">{index + 1}. {step}</li>)}</ol>
        <table className="mt-5 w-full table-fixed text-left text-sm">
          <thead><tr><th className="w-1/2 p-2">Metric</th><th className="p-2">Claude Code</th><th className="p-2">Grok Build</th></tr></thead>
          <tbody>{millennium.metrics.map((metric) => <tr key={metric} className="border-t border-line"><th scope="row" className="p-2 font-medium">{metric}</th><td className="p-2 text-muted">To be measured</td><td className="p-2 text-muted">To be measured</td></tr>)}</tbody>
        </table>
        <h3 className="mt-5 font-semibold">Control checklist</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">{millennium.controls.map((control) => <li key={control}>{control}</li>)}</ul>
        <p className="mt-4 text-muted">Use the same approved model in both tools on matched work to compare the coding workflow. Run a separate approved Grok or Composer comparison to test model economics.</p>
        <dl className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            ["Paid expansion", "Proposed target: at least 15% lower median active effort, no material quality decline, zero policy breaches, and cost within the agreed ceiling. Require a funding owner and approval."],
            ["Narrower retest", "Retest one workflow if the signal is limited or sample size is too small, with scope and approval agreed."],
            ["Close the opportunity", "Close the tested opportunity if the incumbent wins, the gap is immaterial, or required controls or funding cannot be secured."]
          ].map(([term, detail]) => <div className="card p-4" key={term}><dt className="font-semibold">{term}</dt><dd className="mt-2 text-sm leading-6 text-muted">{detail}</dd></div>)}
        </dl>
        <p className="mt-5 text-sm leading-6 text-muted"><strong>Illustrative Product feedback.</strong> If security requires per-user audit exports, document the requested fields in the review checklist and reproduce any missing events with a synthetic sample. Keep the customer pilot on hold if reviewers require that control for approval.</p>
      </section>
      {millennium.sections.filter((section) => section.title !== "90-day evaluation" && section.layout !== "org-chart").map((section) => (
        <section key={section.title} className="mt-14 scroll-mt-6 border-t border-line pt-8">
          <h2 className="mb-4 text-2xl font-bold uppercase">{section.title}</h2>
          {section.rows.map(([label, copy]) => section.expandable ? (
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
