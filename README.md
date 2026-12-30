# Zachary Hatch

I build AI tools that wait for approval and data imports that stop to ask when a row looks wrong. I work in Python and TypeScript from Fancy Gap, Virginia.

**[Try the approval demo](https://zachary-hatch.netlify.app/)** · **[Talk to me about a job or project](https://zachary-hatch.netlify.app/#contact)**

In the demo, approve or deny a renewal email. Then try the same request again and see what changes. The whole exchange is simulated.

## Try my work

- **For an engineering team** · [Read a merged Open States fix](https://github.com/openstates/openstates-scrapers/pull/5891). An Ohio resolution passed 95–0 and the software recorded it as a failure. I corrected how the importer reads the action.
- **For an onboarding team** · [Check a column of asset IDs](https://zacharon.github.io/Zacharon/import-check/). Try the sample or paste one column. The check runs in your browser and flags duplicates and possible matches like `000050` and `50`. [See how those decisions affect a work order](https://github.com/Zacharon/onboarding-data-desk#five-questions-from-a-sample-import).
- **For anyone following Congress** · [See where your senators split](https://tabulist.zantar8804.chatgpt.site/senate/#ny). New York’s pair differed on 42 of 966 shared yes-or-no votes through December 20, 2026. Choose any state, then open the Senate record for a vote. [Explore the rest of Tabulist](https://tabulist-by-hatch.pages.dev/).
- **For Android users** · [Try a night check in MindWand](https://mindwand-test.zantar8804.chatgpt.site/#night-check). Choose **Not yet**, then **Too big**, and see what changes for tomorrow. The sample works without an invite.

I’m open to remote AI engineering roles, agency work and freelance projects. [Message me on LinkedIn](https://www.linkedin.com/in/zachhatch/).

I direct Claude Code and Codex through [T3 Code](https://github.com/pingdotgg/t3code). They write most of the code. I set the requirements, have one model review the other’s changes, then run tests and review the results myself.

## More projects to try

- **[fixloop](https://github.com/Zacharon/fixloop)**: watches a home server, repairs what breaks with fixes a person approved, and asks an AI agent when those do not help. It comes with a lab that breaks Kubernetes, Linux and networks on purpose, so the agent can be tested, and a check decides whether the repair worked. Given only the complaint and a one-page guide, the agent repaired all 24 lab faults, with one try at each. [Take a three-minute on-call shift](https://zachary-hatch.netlify.app/on-call.html) on five of its faults and see if you beat the agent.
- **[hitl-agent](https://github.com/Zacharon/hitl-agent)**: an agent whose side effects wait for a person's approval, with a check in the code that performs the action. In 30 test runs with a small local model, all 20 approved actions ran exactly once and nothing ran without approval. The approver was simulated. [Demo page](https://zacharon.github.io/hitl-agent/).
- **[reachcheck](https://github.com/Zacharon/reach-check)**: a Go command that says which layer is blocking a port (listener, Docker, ufw or the Tailscale ACL), then confirms it with a real connection. [Download](https://github.com/Zacharon/reach-check/releases/latest).
- **[evals-from-logs](https://github.com/Zacharon/evals-from-logs)**: turns chat logs into tests for an AI model, then says whether a change made it worse or whether the difference could be chance. On real local models it blocked two changes that did worse on the tests and passed two repeat runs. [Demo page](https://zacharon.github.io/evals-from-logs/).

## Project index

- **Maps and data:** [Live Map](https://github.com/Zacharon/live-map) ([site](https://liveworldmap.netlify.app/)) and [OSINT Forge](https://github.com/Zacharon/osint-forge), the pipeline behind it.
- **AI:** [sql-guardrail](https://github.com/Zacharon/sql-guardrail), [ask-your-docs](https://github.com/Zacharon/ask-your-docs), [MLE Task Forge](https://github.com/Zacharon/mle-task-forge) and [AEOS](https://github.com/Zacharon/AEOS), the files I use to work with coding agents.
- **Systems:** [Spindle](https://github.com/Zacharon/spindle-prefetch), which opened five apps 0.7 to 2.1 seconds sooner on one laptop's slow hard drive (Rust and eBPF), and [Secret Santa](https://github.com/Zacharon/rattle-secret-santa), a gift draw with a machine-checked proof in Anthropic's Rattle.
- **Security practice, none of it in production:** [secure-app](https://github.com/Zacharon/secure-app), [secure-pipeline](https://github.com/Zacharon/secure-pipeline), [cloud-baseline](https://github.com/Zacharon/cloud-baseline), [threat-models](https://github.com/Zacharon/threat-models), [vuln-fix-log](https://github.com/Zacharon/vuln-fix-log) and [soc2-evidence-map](https://github.com/Zacharon/soc2-evidence-map).
- **Tools:** [Finish Line](https://github.com/Zacharon/finish-line), [ListenVault](https://github.com/Zacharon/listen-vault) and [Onboarding Data Desk](https://github.com/Zacharon/onboarding-data-desk).

Each repo says what was tested, what ran live and what never did.

## Open source

[45 pull requests merged across 17 open-source projects](https://github.com/search?q=is%3Apr+author%3AZacharon+is%3Amerged+is%3Apublic+-user%3AZacharon&type=pullrequests) as of December 29, 2026 UTC. That includes a [contributor agreement](https://github.com/xerj-org/xerj/pull/1942) and a [field report](https://github.com/xerj-org/xerj/pull/1943).

- **[T3 Code](https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (4): Windows fixes in the app I run my coding agents from, covering link parsing, Azure clone URLs, reserved test ports and the `check:changed` script.
- **[Open States](https://github.com/openstates/openstates-scrapers/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (11) including [Colorado amendment votes](https://github.com/openstates/openstates-scrapers/pull/6075), [Vermont committee sponsors](https://github.com/openstates/openstates-scrapers/pull/6211) and [North Dakota bill versions](https://github.com/openstates/openstates-scrapers/pull/6210).
- **[Scrapling](https://github.com/D4Vinci/Scrapling/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (1): `.parent` on text after an inline element returned the wrong element. The fix shipped in [v0.5.3](https://github.com/D4Vinci/Scrapling/releases/tag/v0.5.3), which credits it.
- **[unbound-docker](https://github.com/klutchell/unbound-docker/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (3) including a [health check fix](https://github.com/klutchell/unbound-docker/pull/971) for a server that appeared healthy while DNS lookups failed.
- **[NetBox MCP Server](https://github.com/netboxlabs/netbox-mcp-server/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon)** (4) including [browser support for a newer MCP revision](https://github.com/netboxlabs/netbox-mcp-server/pull/259), tool descriptions that keep their changelog and prefix guidance, and two docs fixes.

Other contributions include [ESLint Perfectionist](https://github.com/azat-io/eslint-plugin-perfectionist/pull/814), [DKMS](https://github.com/dkms-project/dkms/pull/629), [argcomplete](https://github.com/kislyuk/argcomplete/pull/625), [uosc](https://github.com/tomasklaen/uosc/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon) (7), [ffmpegthumbnailer](https://github.com/dirkvdb/ffmpegthumbnailer/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon) (3), [bat](https://github.com/sharkdp/bat/pull/4226), [watchdog](https://github.com/gorakhargosh/watchdog/pull/1532), [cargo-fuzz](https://github.com/rust-fuzz/cargo-fuzz/pull/458), [MATE Control Center](https://github.com/mate-desktop/mate-control-center/pull/851), [Swashbuckle](https://github.com/domaindrivendev/Swashbuckle.AspNetCore/pull/4327) and [tar1090](https://github.com/wiedehopf/tar1090/pulls?q=is%3Apr+is%3Amerged+author%3AZacharon) (2).

[See my open pull requests](https://github.com/search?q=is%3Apr+author%3AZacharon+is%3Aopen+is%3Apublic+-user%3AZacharon&type=pullrequests)
