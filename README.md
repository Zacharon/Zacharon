# Zach

I build agent workflows and data tools in Python and TypeScript. I write most of my code by directing coding agents (Claude Code, Codex and Grok) from one interface, [T3 Code](https://github.com/pingdotgg/t3code). I run them across providers so one model checks another: GPT reviews Claude's changes and Claude reviews GPT's. Tests, CI and my own review come after that. My projects cover source citations, approval before a write, and recovery after a restart.

Open to remote junior AI engineer roles, AI agency work and freelance projects: [LinkedIn](https://www.linkedin.com/in/zachhatch/)

See it all in one place on [my portfolio](https://zachary-hatch.vercel.app): skills, case studies and services.

[Try Live Map](https://liveworldmap.netlify.app/) to explore natural hazards and weather alerts worldwide and trace each event to its source.

## Open source (16 merged PRs in 7 projects)

- **[Scrapling](https://github.com/D4Vinci/Scrapling/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (1): `.parent` on text after an inline element returned the wrong element. The fix shipped in [v0.5.3](https://github.com/D4Vinci/Scrapling/releases/tag/v0.5.3), which credits it.
- **[T3 Code](https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (4): Windows fixes for link parsing, Azure clone URLs, reserved test ports and the `check:changed` script.
- **[Open States](https://github.com/openstates/openstates-scrapers/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (4): an Ohio resolution that passed 95–0 was recorded as failed; also West Virginia absences and Colorado committee vote counts.
- **[NetBox MCP Server](https://github.com/netboxlabs/netbox-mcp-server/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (3) and **[xerj](https://github.com/xerj-org/xerj/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (2, including the CLA): docs fixes and a Windows MCP field report.
- **[bat](https://github.com/sharkdp/bat/pull/4226)** (1): reads UTF-16 configuration files that start with a byte order mark. **[watchdog](https://github.com/gorakhargosh/watchdog/pull/1532)** (1): a test now accepts the extra attribute event Windows can report after a rename.

In review: [Open States #6075](https://github.com/openstates/openstates-scrapers/pull/6075) (Colorado amendment votes), [Rokit #121 and #122](https://github.com/rojo-rbx/rokit/pulls?q=is%3Apr+author%3AZacharon) (system-info output and `rokit add` guidance) and [Obsidian Importer #699](https://github.com/obsidianmd/obsidian-importer/pull/699) (Logseq imports).

## Projects

Each repo below says which parts I tested, which ran live and which never did.

**AI engineering**
- **[hitl-agent](https://github.com/Zacharon/hitl-agent)**: an agent whose side effects wait for a person's approval, enforced in the dispatch code rather than the prompt. [Demo page](https://zacharon.github.io/hitl-agent/).
- **[evals-from-logs](https://github.com/Zacharon/evals-from-logs)**: turns prompt logs into draft eval suites, run on a public human-conversation dataset. [Demo page](https://zacharon.github.io/evals-from-logs/).
- **[sql-guardrail](https://github.com/Zacharon/sql-guardrail)**: a read-only SQLite text-to-SQL demo with two independent checks for writes. [See the test results](https://github.com/Zacharon/sql-guardrail#results).
- **[ask-your-docs](https://github.com/Zacharon/ask-your-docs)**: search over Markdown with citations, and an eval that reports where it refuses or falls short.

**Security (one connected set)**
- **[secure-app](https://github.com/Zacharon/secure-app)** (one-time secret links), **[secure-pipeline](https://github.com/Zacharon/secure-pipeline)** (a CI gate that proves it fails when it should) and **[cloud-baseline](https://github.com/Zacharon/cloud-baseline)** (Terraform plus a policy gate, never applied to AWS).
- **[threat-models](https://github.com/Zacharon/threat-models)** models those three with STRIDE and MITRE ATT&CK. **[soc2-evidence-map](https://github.com/Zacharon/soc2-evidence-map)** maps SOC 2 criteria to hashed evidence in the other five. **[vuln-fix-log](https://github.com/Zacharon/vuln-fix-log)** plants six flaws, then exploits, fixes and regression-tests each one.

**Developer tools**
- **[Finish Line](https://github.com/Zacharon/finish-line)**: where work stands across every repo under a folder (not saved, not pushed, not merged), read from git. MIT, [v1.0.0](https://github.com/Zacharon/finish-line/releases/tag/v1.0.0).
- **[reachcheck](https://github.com/Zacharon/reach-check)**: which layer is blocking a port (listener, Docker, ufw or the Tailscale ACL), then a real connection to confirm. MIT, [binaries](https://github.com/Zacharon/reach-check/releases/tag/v1.0.0).
- **[ListenVault](https://github.com/Zacharon/listen-vault)**: a self-hosted archive of your own Spotify listening history, with backups and checked restores.

**Testing**
- **[qa-portfolio](https://github.com/Zacharon/qa-portfolio)**: test plans, cases and bug reports for my own public repos, with the gaps stated up front.

**Data and maps**
- **[Live Map](https://github.com/Zacharon/live-map)**: earthquakes, hazards and weather alerts from USGS, NASA EONET, NOAA and GDACS on one map, each linked to its source. Live at [liveworldmap.netlify.app](https://liveworldmap.netlify.app/).
- **[OSINT Forge](https://github.com/Zacharon/osint-forge)**: the Python pipeline behind it. It scrubs PII, requires human review, and stays in dry-run until a source is approved.
- **[Civic Ledger](https://github.com/Zacharon/civic-ledger)**: an early, unreleased table of U.S. officeholders' money, votes and promises, every number linked to its primary source.
- **[AEOS](https://github.com/Zacharon/AEOS)**: how I work with coding agents. Project facts live in files, each session gets a bounded handoff, and nothing becomes trusted knowledge until I approve it.
