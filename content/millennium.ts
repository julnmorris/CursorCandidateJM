export const millennium = {
  thesis: "Propose a controlled comparison of Grok Build and Claude Code on one repeatable engineering workflow. Use the AI Lab as a discovery route and earn a second team only if the results justify it.",
  firstAsk: "Ask Gideon Mann and a shared-services lead for 25 minutes. Leave with one named repository owner and one concrete backlog category.",
  sections: [
    {
      title: "Stakeholders and outreach",
      layout: "org-chart",
      expandable: true,
      rows: [
        ["Gideon Mann · AI Lab", "Open with the Lab brief. Ask where current agents leave repeat work and seek a platform lead to co-design the benchmark."],
        ["Sanket Kumar · Shared services engineering", "Run a parallel engineering conversation. Ask for a team, repository owner, and repeatable backlog category."],
        ["Rob Newton · Infrastructure", "Bring developer platform and security owners into a data-flow review before repository access."],
        ["Vlad Torgovnik · CIO", "Seek an executive introduction after the engineering gap is validated. Confirm a decision owner and agree on a results review."],
        ["Pranat Pathak · Core Technology", "Bring a concrete second-team use case to the first readout and confirm a potential owner."],
        ["Rut Pugsasin · Technology business management", "Confirm cost center, spend authority, procurement path, and incumbent renewal timing."]
      ]
    },
    {
      title: "90-day evaluation",
      rows: [
        ["Pilot scope", "Run a four- to six-week comparison with 12–20 engineers across two squads on approved, low-sensitivity repositories. Match tickets by complexity and rotate engineers across tools. Use the same approved model for a subset where feasible."],
        ["Scorecard", "Lead with median active engineer and reviewer minutes per accepted ticket. Track merge time, first-pass acceptance, rework, regressions, cost per accepted ticket, and weekly active use."],
        ["Expansion gate", "Propose at least 15% lower median active effort on a repeatable workflow, no material quality decline, zero policy breaches, and a cost ceiling agreed upfront."],
        ["Security before access", "Confirm models, clients, processing paths, retention, identities, permissions, and audit coverage. Keep portfolio data, trading strategy code, and production credentials out of scope."]
      ]
    },
    {
      title: "Path to enterprise",
      rows: [
        ["Month 3 · First decision", "Review results with the champion and decision owner. Advance with an approved deployment, measurable benefit, and a credible funding path."],
        ["Month 6 · Paid second team", "Repeat the workflow under a second owner and validate observed usage, cost, and procurement. Keep the original scope if benefits fail to replicate."],
        ["Month 12 · Enterprise decision", "Present a central agreement with staged enrollment, operational ownership, and a usage budget. Possible outcomes include approval, narrower paid deployment, or closure."]
      ]
    },
    {
      title: "Competitive alternatives and discovery",
      expandable: true,
      rows: [
        ["Claude Code", "Use the incumbent as the baseline and compare against incremental cost under current entitlements. A flat result favors keeping it on the tested workflow."],
        ["Codex, Copilot, and internal tools", "Qualify entitlements, deployment constraints, and incumbent overlap before treating these as active alternatives."],
        ["Discovery priorities", "Confirm where accepted changes still take meaningful effort, what can leave the environment, who approves a second agent, and who owns incremental spend."]
      ]
    }
  ]
};
