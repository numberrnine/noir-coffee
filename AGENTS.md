# Agent development instructions

Preserve existing functionality and project conventions. Inspect the repository and its documentation before changes. Do not commit credentials or deploy without authorization. Verify applicable tests and report limitations.

## Spec Kit–inspired development workflow (ChatGPT and coding agents)

This is a repository-native adaptation of [GitHub Spec Kit](https://github.com/github/spec-kit), not an installation of the CLI or slash commands. Apply it alongside the existing project rules, which remain in force.

- Constitution: use this AGENTS.md and existing project/design/security contracts as governance; never silently change scope.
- Specify: before a substantial feature, create `specs/<feature-id>/spec.md` with user goal, scope and exclusions, numbered requirements, acceptance criteria, constraints, and unresolved questions.
- Clarify: resolve consequential ambiguities; document assumptions and ask only when the decision cannot safely be inferred.
- Plan: create `plan.md` in the same folder, mapping requirements to existing architecture, affected files, dependencies, risks, and verification.
- Tasks: create `tasks.md` with ordered, checkable tasks, requirement IDs and tests.
- Analyze: cross-check specification, plan and tasks for contradictions, missing acceptance tests, scope creep and security or cost violations before code changes.
- Implement: make small scoped commits; update task status only with evidence. Follow the repository's existing branch and review policy.
- Converge: compare implementation against acceptance criteria, run applicable checks, record commands and actual outcomes, flag untested items and blockers. Update existing handoff/progress files if present; never claim an unverified pass.
- For a small bug fix or documentation change, use a concise issue/PR or existing task entry with expected behavior, fix and verification rather than generating unnecessary documents.
- Resume by reading AGENTS.md, current branch and applicable specs, then existing handoff and progress notes. Inspect actual code and CI rather than trusting stale reports. Do not duplicate established context.

Natural-language requests such as "specify", "plan", "implement" and "continue" select these stages; no external service or CLI is needed for this adaptation.
