# Zach

I build agent workflows and data tools in Python and TypeScript. I write most of my code by directing coding agents (Claude Code and Codex) from one interface, [T3 Code](https://github.com/pingdotgg/t3code). I run them across providers so one model checks another: GPT reviews Claude's changes and Claude reviews GPT's. Tests, CI and my own review come after that. My projects cover source citations, approval before a write, and recovery after a restart.

Open to remote junior AI engineer roles, AI agency work and freelance projects: [portfolio](https://zachary-hatch.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/zachhatch/)

## Best work

- **[fixloop](https://github.com/Zacharon/fixloop)**: watches a home server, repairs what breaks with fixes a person approved, and asks an AI agent when those do not help. It comes with a lab that breaks Kubernetes, Linux and networks on purpose, so the agent can be tested, and a check decides whether the repair worked. Given only the complaint and a one-page guide, the agent repaired all 24 lab faults, with one try at each. [Take a three-minute on-call shift](https://zachary-hatch.netlify.app/on-call.html) on five of its faults and see if you beat the agent.
- **[Tabulist](https://github.com/Zacharon/tabulist)**: type an address and see your two senators and House member, or compare campaign money, roll-call votes and missed votes for all of Congress in one table. Each number links to its public record. [Open the beta](https://tabulist-by-hatch.pages.dev).
- **[hitl-agent](https://github.com/Zacharon/hitl-agent)**: an agent whose side effects wait for a person's approval, enforced in the dispatch code rather than the prompt. In 30 test runs with a small local model, all 20 approved actions ran exactly once and nothing ran without approval. The approver was simulated. [Demo page](https://zacharon.github.io/hitl-agent/).
- **[reachcheck](https://github.com/Zacharon/reach-check)**: a Go command that says which layer is blocking a port (listener, Docker, ufw or the Tailscale ACL), then confirms it with a real connection. [Download](https://github.com/Zacharon/reach-check/releases/latest).
- **[evals-from-logs](https://github.com/Zacharon/evals-from-logs)**: turns chat logs into tests for an AI model, then says whether a change made it worse or whether the difference could be chance. On real local models it blocked two changes that did worse on the tests and passed two repeat runs. [Demo page](https://zacharon.github.io/evals-from-logs/).

## More

- **Maps and data:** [Live Map](https://github.com/Zacharon/live-map) ([site](https://liveworldmap.netlify.app/)) and [OSINT Forge](https://github.com/Zacharon/osint-forge), the pipeline behind it.
- **AI:** [sql-guardrail](https://github.com/Zacharon/sql-guardrail), [ask-your-docs](https://github.com/Zacharon/ask-your-docs), [MLE Task Forge](https://github.com/Zacharon/mle-task-forge) and [AEOS](https://github.com/Zacharon/AEOS), the files I use to work with coding agents.
- **Systems:** [Spindle](https://github.com/Zacharon/spindle-prefetch), which opened five apps 0.7 to 2.1 seconds sooner on one laptop's slow hard drive (Rust and eBPF), and [Secret Santa](https://github.com/Zacharon/rattle-secret-santa), a gift draw with a machine-checked proof in Anthropic's Rattle.
- **Security practice, none of it in production:** [secure-app](https://github.com/Zacharon/secure-app), [secure-pipeline](https://github.com/Zacharon/secure-pipeline), [cloud-baseline](https://github.com/Zacharon/cloud-baseline), [threat-models](https://github.com/Zacharon/threat-models), [vuln-fix-log](https://github.com/Zacharon/vuln-fix-log) and [soc2-evidence-map](https://github.com/Zacharon/soc2-evidence-map).
- **Tools:** [Finish Line](https://github.com/Zacharon/finish-line), [ListenVault](https://github.com/Zacharon/listen-vault) and [Onboarding Data Desk](https://github.com/Zacharon/onboarding-data-desk).

Each repo says what was tested, what ran live and what never did.

## Open source

31 pull requests merged into 13 projects by December 25, 2026, counting one contributor agreement and one field report.

- **[Scrapling](https://github.com/D4Vinci/Scrapling/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (1): `.parent` on text after an inline element returned the wrong element. The fix shipped in [v0.5.3](https://github.com/D4Vinci/Scrapling/releases/tag/v0.5.3), which credits it.
- **[T3 Code](https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (4): Windows fixes for link parsing, Azure clone URLs, reserved test ports and the `check:changed` script.
- **[Open States](https://github.com/openstates/openstates-scrapers/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (7): an Ohio resolution that passed 95–0 was recorded as failed, and Colorado votes on amendments were recorded as votes to pass the bill; also fixes for West Virginia, North Carolina and South Dakota.
- **[NetBox MCP Server](https://github.com/netboxlabs/netbox-mcp-server/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (3) and **[xerj](https://github.com/xerj-org/xerj/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (2, including the CLA): docs fixes and a Windows MCP field report.
- **[bat](https://github.com/sharkdp/bat/pull/4226)** (1): reads UTF-16 configuration files that start with a byte order mark. **[watchdog](https://github.com/gorakhargosh/watchdog/pull/1532)** (1): a test now accepts the extra attribute event Windows can report after a rename.
- **[uosc](https://github.com/tomasklaen/uosc/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (5): menu search opened the wrong item, opening a folder froze the player, and menu commands were cut off at a quoted `#`; also two smaller menu fixes.
- **[cargo-fuzz](https://github.com/rust-fuzz/cargo-fuzz/pull/458)** (1): the suggested reproduce command left out build options. **[MATE Control Center](https://github.com/mate-desktop/mate-control-center/pull/851)** (1): theme fonts were compared with the wrong setting. **[Swashbuckle](https://github.com/domaindrivendev/Swashbuckle.AspNetCore/pull/4327)** (1): docs.
- **[unbound-docker](https://github.com/klutchell/unbound-docker/pull/971)** (1): the health check passed while every DNS lookup was failing. **[ffmpegthumbnailer](https://github.com/dirkvdb/ffmpegthumbnailer/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (3): a status message was written into the image data and broke the PNG, very short videos failed with an error, and rotated videos came out the wrong size.

In review: [T3 Code #65138](https://github.com/pingdotgg/t3code/pull/65138) (SSH clone URLs on port 443), [Rokit #121 and #122](https://github.com/rojo-rbx/rokit/pulls?q=is%3Apr+author%3AZacharon) (system-info output and `rokit add` guidance), [Obsidian Importer #699](https://github.com/obsidianmd/obsidian-importer/pull/699) (Logseq imports) and [the rest](https://github.com/search?q=is%3Apr+author%3AZacharon+is%3Aopen+-user%3AZacharon&type=pullrequests).
