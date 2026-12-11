<context>
I'll pull both repositories and check the current project against each criterion, then weigh the InformationArbitrage proposal.

## Query 1: Projected score for the current `05-final-project` (Card Catalog)

The project should score about **21 of 24**, well above the 10-point pass mark. Three inexpensive changes could bring it to 24. The estimate below comes from the repository contents. The sandbox could not reach the live URLs, the GitHub Issues/Projects API, or the repository's Environment settings, so those three items are inferred from the repository rather than confirmed.

| # | Criterion | Max | Projected | Evidence and risk |
|---|---|---|---|---|
| 1 | Problem Description | 2 | **2** | The README clearly describes the problem, the features and the expected behaviour. *Risk:* parts of it are out of date (see below). |
| 2 | Product Specification | 2 | **1** | `_docs/specs.md` is thorough. However, I found no public task tracker, no tasks with acceptance criteria, and no commits or PRs that reference issues. The PRs are named by branch (e.g. `f18-deploy-gate`), not linked to issues. |
| 3 | Agent Team Specification | 2 | **1** (possibly 2) | `docs/ai-workflow.md` defines a developer/agent division of labour, and `.claude/agents/api-reviewer.md` adds a subagent. There is no single document that defines the team as a team and describes how its members hand work to one another. |
| 4 | Context Management | 2 | **2** | `AGENTS.md` (imported by `CLAUDE.md`) points to `_docs/specs.md`, `docs/agent-extension-pack.md`, `docs/permissions.md` and the README. *Risk:* its lower half is still homework-3 instructions. |
| 5 | Application | 2 | **2** | It works end to end: React → FastAPI → SQLAlchemy → SQLite/Postgres. *Risk:* the native local run needs **two** commands. The single-command path is Compose. |
| 6 | Testing | 2 | **2** | There are unit, integration (real Postgres 17) and frontend tests. *Risk:* `uv run pytest` needs `postgresql-17` binaries on the PATH, which contradicts the README's "no setup required". The frontend tests are a separate command. |
| 7 | Containerization | 2 | **2** | A multi-stage Dockerfile, plus Compose with `db` → `migrate` → `app`, all brought up by one `docker compose up --build`. The `.env` hash generation is a small manual prerequisite. |
| 8 | Deployment | 2 | **2** | Production at `cards.terzotech.net` and staging at `staging.cards.terzotech.net` (EC2 + RDS + Caddy). I could not verify reachability from here. |
| 9 | CI/CD | 3 | **2** | CI is strong: lint, unit, integration, a container smoke test and security scans. However, `deploy.yml` promotes staging → production **automatically**. I found no manual approval gate for production, so the workflow does not meet the 3-point wording. |
| 10 | Observability | 2 | **2** | OpenTelemetry feeds a Collector, then Prometheus, Loki and Tempo, viewed in Grafana. Logs carry `trace_id` and are linked to Tempo. Instrumentation is tested, and evidence is redacted. |
| 11 | Alerting | 1 | **1** | A Grafana alert fires on 5xx responses (`observability/alerts.yaml`). |
| 12 | On-Call Agent | 2 | **2** | A webhook triggers `claude -p`, a policy decides, and the agent can roll back. Two incident records are in `incident-response/incidents/`. |
| | **Total** | **24** | **≈21** | |

### Remediation that would recover the lost points (roughly 3–5 hours)

1. **CI/CD (+1).** In GitHub, go to Settings → Environments → `production` and add yourself as a *Required reviewer*. Then mention the approval step in `docs/release-process.md`. With that, staging deploys automatically and production waits for a manual approval, which is exactly what the 3-point criterion asks for. No workflow code needs to change.
2. **Product Specification (+1).** Open GitHub Issues, or a public GitHub Project, for the features already delivered (F08, F09, F18 and so on). Write each one with explicit acceptance criteria and link the merged PRs to them. From now on, tell the agent in `AGENTS.md` to use `gh issue` and to put `Closes #n` in its PRs. That creates evidence that the agent used the tracker.
3. **Agent Team (+1).** Add a `docs/agent-team.md` that names each agent: the main implementer, the `api-reviewer` subagent, the incident responder and the human owner. For each, state its responsibilities, inputs and outputs, permissions, and how work moves between them. Link this file from `AGENTS.md`.

### Housekeeping that protects the points already earned

- Update stale statements in the README: "Homework 3 — in progress", "Both servers must be running", and "there is no migration tool yet" (Alembic is clearly in use).
- Trim the homework-specific lower half of `AGENTS.md`.
- Add a root `Makefile` (or `dev.sh`) so that `make dev` and `make test` each run everything with one command. This removes ambiguity for reviewers on the Application and Testing criteria.

Sources:
- [DataTalksClub AI Dev Tools Zoomcamp – Final Project criteria](https://github.com/DataTalksClub/ai-dev-tools-zoomcamp/tree/main/project)
- [spycebot/ai-dev-tools – 05-final-project](https://github.com/spycebot/ai-dev-tools/tree/main/05-final-project)
</context>
<instructions>
<instruction index="1">
Please look at the text under each of following from the context:
1. Query 1: Projected score for the current `05-final-project` (Card Catalog) 
2. Remediation that would recover the lost points (roughly 3–5 hours) 
3. Housekeeping that protects the points already earned 
</instruction>
<instruction index="2">
Please complete the action items proposed by Claude.ai in the context
</instruction>
Update the repository after each iteration 
<instruction index="3">
Momplete the action items proposed by Claude.ai in the context
</instruction>
Make sure that the README.md contains all information that the reviewers expect. 
<instruction index="4">
Please complete the action items proposed by Claude.ai in the context
</instruction>
</instructions>
