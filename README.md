# Zach Hatch

I build data tools and AI-agent workflows where a person approves what matters, and I write down how each change was checked. Most of my code is written with Claude Code and Codex. Independent reviewer agents, usually from a different vendor, check each change, and I read their reviews before deciding what ships. TypeScript and Python, some Rust.

Open to remote roles and freelance work: [LinkedIn](https://www.linkedin.com/in/zachary-hatch-b742751aa/)

## Open source (12 merged PRs)

- **[T3 Code](https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (4): Windows fixes for link parsing, Azure clone URLs, reserved test ports and the `check:changed` script.
- **[Open States](https://github.com/openstates/openstates-scrapers/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (4): an Ohio resolution that passed 95–0 was recorded as failed; also West Virginia absences and Colorado committee vote counts.
- **[NetBox MCP Server](https://github.com/netboxlabs/netbox-mcp-server/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (2) and **[xerj](https://github.com/xerj-org/xerj/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (2, including the CLA): docs fixes and a Windows MCP field report.

## Projects

Every repo below says which parts were tested, which ran live and which never did.

**AI engineering**
- **[hitl-agent](https://github.com/Zacharon/hitl-agent)**: an agent whose side effects wait for a person's approval, enforced in the dispatch code rather than the prompt. [Demo page](https://zacharon.github.io/hitl-agent/).
- **[evals-from-logs](https://github.com/Zacharon/evals-from-logs)**: turns prompt logs into draft eval suites, run on a public human-conversation dataset. [Demo page](https://zacharon.github.io/evals-from-logs/).
- **[sql-guardrail](https://github.com/Zacharon/sql-guardrail)**: text-to-SQL that cannot destroy data. Two independent layers stop writes, each tested with the other turned off.
- **[ask-your-docs](https://github.com/Zacharon/ask-your-docs)**: search over Markdown with citations, and an eval that reports where it refuses or falls short.

**Security (one connected set)**
- **[secure-app](https://github.com/Zacharon/secure-app)** (one-time secret links), **[secure-pipeline](https://github.com/Zacharon/secure-pipeline)** (a CI gate that proves it fails when it should) and **[cloud-baseline](https://github.com/Zacharon/cloud-baseline)** (Terraform plus a policy gate, never applied to AWS).
- **[threat-models](https://github.com/Zacharon/threat-models)** models those three with STRIDE and MITRE ATT&CK. **[soc2-evidence-map](https://github.com/Zacharon/soc2-evidence-map)** maps SOC 2 criteria to hashed evidence in the other five. **[vuln-fix-log](https://github.com/Zacharon/vuln-fix-log)** plants six flaws, then exploits, fixes and regression-tests each one.

**Developer tools**
- **[Finish Line](https://github.com/Zacharon/finish-line)**: where work stands across every repo under a folder (not saved, not pushed, not merged), read from git. MIT, [v1.0.0](https://github.com/Zacharon/finish-line/releases/tag/v1.0.0).
- **[reachcheck](https://github.com/Zacharon/reach-check)**: which layer is blocking a port (listener, Docker, ufw or the Tailscale ACL), then a real connection to confirm. MIT, [binaries](https://github.com/Zacharon/reach-check/releases/tag/v1.0.0).
- **[ListenVault](https://github.com/Zacharon/listen-vault)**: a self-hosted archive of your own Spotify listening history, with backups and checked restores.

**Data and maps**
- **[Live Map](https://github.com/Zacharon/live-map)**: earthquakes, hazards and weather alerts from USGS, NASA EONET, NOAA and GDACS on one map, each linked to its source. Live at [liveworldmap.netlify.app](https://liveworldmap.netlify.app/).
- **[OSINT Forge](https://github.com/Zacharon/osint-forge)**: the Python pipeline behind it. It scrubs PII, requires human review, and stays in dry-run until a source is approved.
- **[Civic Ledger](https://github.com/Zacharon/civic-ledger)**: an early, unreleased table of U.S. officeholders' money, votes and promises, every number linked to its primary source.
- **[AEOS](https://github.com/Zacharon/AEOS)**: how I work with coding agents. Project facts live in files, each session gets a bounded handoff, and nothing becomes trusted knowledge until I approve it.

<!-- public-floorplan:start -->
## Explore the architecture

[**Open the interactive Floorplan**](https://zacharon.github.io/Zacharon/floorplans/Zacharon.html) · [Standalone HTML file](https://github.com/Zacharon/Zacharon/blob/main/docs/floorplan.html)

A map of this repository’s public source at `d2c7b02a`. Selected-entry overview; shows representative public files and package boundaries, not an exhaustive dependency or route inventory.
<!-- public-floorplan:end -->
