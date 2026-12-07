"use client";

import { useEffect, useState } from "react";

const roster = "https://www.mlp.com/people/leadership/";
const people = [
  ["vlad-torgovnik","Vlad Torgovnik","Chief Information Officer","Oversees technology infrastructure, operations, and middle-office functions."],
  ["gideon-mann","Gideon Mann","Global Head of Artificial Intelligence, Technology","Leads an AI advisory group that helps teams across Millennium navigate AI."],
  ["sanket-kumar","Sanket Kumar","Global Head of Equities, Quantitative Strategies and Shared Services Technology","Leads technology strategy for Millennium’s relative-value fundamental equity, quantitative strategies, and equity arbitrage businesses."],
  ["rob-newton","Rob Newton","Global Head of Technology Infrastructure","Leads global infrastructure planning across engineering, cloud, networks, compute, endpoints, and data centers."],
  ["pranat-pathak","Pranat Pathak","Global Head of Fixed Income, Commodities and Core Technology and International Chief Information Officer","Oversees international IT and leads technology strategy for fixed income, commodities, firmwide risk management, and other core technology functions."],
  ["rut-pugsasin","Rut Pugsasin","Global Head of Technology Business Management","Manages Technology’s global portfolio of project work, including budgets and headcount."]
];

const paths = [
  { label: "All stakeholders", stages: [] },
  {
    label: "Open the account",
    stages: [
      [[1, "Help shape the comparison and introduce a technical owner."], [2, "Nominate a shared-services team and a recurring task."]],
      [[-1, "A named repository owner and one workflow worth benchmarking against Claude Code."]]
    ]
  },
  {
    label: "Get to a pilot decision",
    stages: [
      [[3, "Review deployment feasibility and introduce platform and security approvers. If approval takes longer, demo using a synthetic repository and reschedule the customer pilot once approvals are in place."], [5, "Identify the funding owner and approval process."]],
      [[0, "Once the pilot proposal is credible, designate a decision owner and join the pilot readout."]],
      [[-1, "Decide whether to fund the next phase using evaluation results and required approvals."]]
    ]
  },
  {
    label: "Expand after the pilot",
    stages: [
      [[4, "Nominate an engineering owner in a second Core Technology team who can reproduce the result."]],
      [[0, "Use evidence from both teams to support an enterprise decision.", "Vlad Torgovnik or confirmed budget sponsor"]]
    ]
  }
] satisfies { label: string; stages: [number, string, string?][][] }[];

export function StakeholderMap() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    function selectLinkedPath() {
      if (window.location.hash === "#pilot-decision") setActive(2);
    }
    selectLinkedPath();
    window.addEventListener("hashchange", selectLinkedPath);
    return () => window.removeEventListener("hashchange", selectLinkedPath);
  }, []);
  const path = paths[active];

  return (
    <section id="stakeholders" className="mt-12 scroll-mt-6 border-t border-line pt-8">
      <h2 className="text-2xl font-bold">Millennium Technology Leadership and Buying Paths</h2>
      <fieldset className="mt-4">
        <legend className="sr-only">Stakeholder view</legend>
        <div id="pilot-decision" className="flex scroll-mt-6 flex-wrap gap-2">
          {paths.map(({ label }, index) => (
            <label key={label} className="cursor-pointer">
              <input type="radio" name="stakeholder-view" checked={active === index} onChange={() => {
                if (window.location.hash === "#pilot-decision") window.history.replaceState(null, "", "#stakeholders");
                setActive(index);
              }} className="peer sr-only" />
              <span className="block border border-line px-3 py-2 text-sm peer-checked:bg-mist peer-checked:font-semibold peer-checked:text-ink peer-focus-visible:ring-2 peer-focus-visible:ring-white">{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {["Firm Management", "Technology Management"].map((band, bandIndex) => (
        <div key={band} className="mt-5 border-t border-line pt-4">
          <h3 className="mb-3 font-semibold">{band}</h3>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(bandIndex === 0 ? [0] : [1, 2, 3, 4, 5]).map((index) => {
              const [slug, name, title, remit] = people[index];
              const stage = path.stages.findIndex((entries) => entries.some(([person]) => person === index));
              return (
                <li id={slug} key={slug} className={`card scroll-mt-6 p-4 ${stage >= 0 ? "ring-1 ring-mist" : ""}`}>
                  <h4 className="font-semibold">{name}</h4>
                  {stage >= 0 && <p className="mt-1 text-xs font-semibold">Stage {stage + 1}</p>}
                  <p className="mt-1 text-sm">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{remit}</p>
                  <a className="focus-ring mt-2 inline-block text-sm underline" href={`${roster}${slug}/`} target="_blank" rel="noreferrer" aria-label={`Millennium bio for ${name} (opens in a new tab)`}>Millennium bio</a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      {path.stages.length > 0 && (
        <div className="mt-6">
          <h3 className="font-semibold">Proposed engagement path</h3>
          <ol className="mt-3 flex flex-col gap-3 lg:flex-row">
            {path.stages.map((entries, stage) => (
              <li key={stage} className="flex min-w-0 flex-1 flex-col gap-3 lg:flex-row">
                {stage > 0 && <span aria-hidden="true" className="flex items-center self-center lg:self-start lg:pt-4"><span className="h-5 border-l border-dashed border-muted lg:h-0 lg:w-5 lg:border-l-0 lg:border-t" /><span className="ml-1 text-muted"><span className="lg:hidden">▼</span><span className="hidden lg:inline">▶</span></span></span>}
                <div className="card min-w-0 flex-1 p-4">
                  <p className="text-xs font-semibold text-muted">Stage {stage + 1}</p>
                  {entries.map(([index, ask, label]) => (
                    <div key={index} className="mt-2 text-sm leading-6">
                      <strong>{label ?? people[index]?.[1] ?? "Output"}</strong>
                      <p className="text-muted">{ask}</p>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
      <p className="mt-5 text-sm text-muted">Titles and remits are sourced from Millennium. Engagement paths and buying roles are proposed for this case study. <a className="focus-ring underline" href={roster}>Leadership roster</a></p>
    </section>
  );
}
