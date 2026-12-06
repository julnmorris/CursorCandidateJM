export const millennium = {
  thesis: "My proposed entry for SpaceX SI is a controlled comparison of Grok Build and Claude Code on one recurring shared-services engineering workflow. If it meaningfully reduces delivery effort while meeting quality, cost, and security requirements, use the evidence to earn a paid second-team deployment.",
  routes: [
    ["AI Lab / Gideon Mann", "The Lab evaluates emerging technology. Ask where existing coding agents still leave repeat work.", "Request a short discovery meeting and an introduction to a platform or repository owner.", "If the Lab cannot sponsor discovery, pursue Shared Services in parallel."],
    ["Shared Services / Sanket Kumar", "Shared engineering work offers a repeatable comparison against current practice. Open this thread in parallel.", "Ask for one team, one repository owner, and one recurring backlog task.", "If no team volunteers, ask the AI Lab to identify a candidate workflow."],
    ["Infrastructure / Rob Newton", "Engage as scope takes shape, or sooner if security is the obstacle.", "Request a feasibility review and introductions to platform and security approvers.", "If approval slips, run a synthetic demo and reschedule the customer pilot."]
  ],
  swimlane: [
    ["Weeks 1–2", "Identify the workflow, team, and repository owner.", "Name approvers and start vendor intake.", "Confirm sponsor and budget ownership.", "AE + Field Engineering: named repo owner, recurring ticket category, and named security contact."],
    ["Weeks 3–4", "Agree the Claude Code baseline, matched tickets, and acceptance rubric.", "Review SSO/SCIM, auditability, model permissions, data handling, and deployment scope.", "Agree decision criteria and schedule the readout.", "Field Engineering + customer approvers: signed-off scope, baseline, and documented approval before repo access."],
    ["Weeks 5–8", "Run the comparison on approved work and capture accepted changes and reviewer effort.", "Verify policy adherence and record exceptions.", "Confirm funding path and map procurement and legal requirements.", "Field Engineering: comparable scorecard data and evidence of control compliance."],
    ["Weeks 9–12", "Present results, limitations, and repeatability by workflow.", "Review exceptions and approval scope for a second team.", "Seek a funded next step and update the forecast.", "AE + sponsor: decision against agreed criteria, named funding owner, and documented next commitment."]
  ],
  workflow: ["Dependency-update ticket", "Proposed code and regression tests", "CI checks", "Human review"],
  metrics: ["Median engineer + reviewer minutes per accepted change", "First-pass acceptance and rework", "Regressions", "Incremental cost per accepted change"],
  controls: ["SSO/SCIM and deprovisioning", "Audit evidence and access", "Allowed models and permissions", "Code and prompt handling, including retention"],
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
      title: "Proposed expansion map",
      rows: [
        ["Month 3 · Paid adoption decision", "Decide whether the first workflow merits paid adoption using the scorecard, security approval, and a named funding owner."],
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
