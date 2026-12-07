import { millennium } from "@/content/millennium";
import Image from "next/image";
import { StakeholderMap } from "./stakeholder-map";


export function Millennium() {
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
        <a href="#evaluation">90-day plan</a><a href="#scorecard">Scorecard</a><a href="#stakeholders">Stakeholder map</a>
      </nav>
      <section className="mt-8 card p-5">
        <h2 className="text-lg font-bold">Hypothesis / pre-discovery</h2>
        <p className="mt-2 text-muted"><strong>Next commitment:</strong> a named repository owner and one recurring backlog category. <strong>Biggest risk:</strong> no meaningful gap versus the incumbent within Millennium’s approved controls and cost ceiling.</p>
      </section>
      <StakeholderMap />
      <section className="mt-12">
        <h2 className="text-2xl font-bold">How I’d open the account</h2>
        <p className="mt-3 text-muted">First, confirm account ownership and any existing Cursor or Grok Build activity internally. Use a warm introduction where possible or reach out directly. Open both threads in parallel.</p>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <article className="card p-4 text-sm leading-6">
            <h3 className="font-bold">AI discovery / <a className="focus-ring underline" href="#gideon-mann">Gideon Mann</a></h3>
            <p className="mt-2 text-muted">Millennium’s AI Lab gives me a reason to start the conversation. I’d ask Gideon where existing coding agents still leave engineers with repetitive work or heavy review.</p>
            <p className="mt-2"><strong>Ask.</strong> Request time to identify a workflow worth benchmarking and an introduction to someone who can help design the evaluation.</p>
            <p className="mt-2 text-muted"><strong>Fallback.</strong> If Gideon can’t sponsor discovery, ask who owns coding-agent evaluations and take that referral into the engineering thread.</p>
          </article>
          <article className="card p-4 text-sm leading-6">
            <h3 className="font-bold">Engineering discovery / <a className="focus-ring underline" href="#sanket-kumar">Sanket Kumar</a></h3>
            <p className="mt-2 text-muted">Shared Services Technology is part of Sanket’s published remit by title. I’d ask him whether there’s a shared engineering team with recurring work we could benchmark against its current Claude Code workflow. <a className="focus-ring underline" href="https://www.mlp.com/people/leadership/sanket-kumar/" target="_blank" rel="noreferrer">Millennium bio</a></p>
            <p className="mt-2"><strong>Ask.</strong> Request one team, one repository owner, and one recurring backlog task suitable for a comparison.</p>
            <p className="mt-2 text-muted"><strong>Fallback.</strong> If a team can’t commit to a pilot yet, ask for a walkthrough of a recent representative change to understand where engineers and reviewers spend their time.</p>
          </article>
        </div>
        <h3 className="mt-5 font-semibold">First milestone</h3>
        <p className="mt-2 text-muted">A named repository owner and one recurring engineering task worth benchmarking against Claude Code.</p>
        <a className="focus-ring mt-3 inline-block text-sm leading-6 underline" href="#pilot-decision">As the workflow takes shape, bring in Rob Newton for a deployment feasibility review. If deployment feasibility is already blocking discovery, bring him in earlier.</a>
      </section>
      <section id="evaluation" className="mt-12 scroll-mt-6">
        <h2 className="text-2xl font-bold">Proposed first 90 days</h2>
        <ol className="mt-5 grid gap-3 md:grid-cols-3">
          {millennium.firstNinetyDays.map(([period, focus, milestone]) => (
            <li key={period} className="card flex flex-col p-4 sm:p-5">
              <h3 className="font-bold">{period}</h3>
              <p className="mb-4 mt-2 text-sm leading-6 text-muted">{focus}</p>
              <p className="mt-auto border-t border-line pt-3 text-sm leading-6"><strong>Milestone:</strong> {milestone}</p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted">The month-three decision is a target, subject to approvals and evaluation evidence.</p>
        <div className="mt-3 flex flex-wrap gap-4 text-sm">
          <a className="focus-ring underline" href="#stakeholders">Stakeholder map</a>
          <a className="focus-ring underline" href="#scorecard">Evaluation scorecard</a>
        </div>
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
