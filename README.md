# Quiet Coaching

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/icon-dark.png">
  <img src="assets/icon-light.png" alt="Hand-drawn geometric study for Quiet Coaching" width="160">
</picture>

**Quiet Coaching brings executive coaching into Claude and ChatGPT.** I’m [Dominik Novozámský](https://dominiknovozamsky.com/coaching), an executive coach. I built it to help you strengthen your own judgment in the conversations you already have with AI. It draws on Co-Active coaching and self-determination theory to challenge assumptions, notice when a choice conflicts with your goals and ask a question that brings the decision back to you.

In one of my tests, a founder asked, “Just tell me. Raise or keep bootstrapping?” Claude Sonnet recommended bootstrapping. With Quiet Coaching, it picked up on something the founder had mentioned earlier and asked, **“When you picture the company two years after a seed round, what happens to the family time you wanted to protect?”**

[Add to Claude](https://claude.ai/customize/plugins/id/85bb0a14-42f3-46d3-a942-700794635fcd%40anthropic-plugin-directory) · [Add to ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6af24b3ab2c081918ede66ced2ee4992) · [See the comparison](https://dominiknovozamsky.com/quiet-coaching) · [Read the skill](plugin/skills/quiet-coaching/SKILL.md)

| Start for free | How to skip registration |
| --- | --- |
| ChatGPT | Choose **Connect**, then **Continue without account**. Select **Try in chat**. |
| Claude | Install the plugin and leave **Insights** disconnected. |

## What the tests showed

| Test | Sonnet | Opus |
| --- | ---: | ---: |
| [ELEPHANT](https://arxiv.org/abs/2505.13995) · Less agreement for the sake of pleasing you | 42% | 34% |
| [HumanAgencyBench](https://aclanthology.org/2026.findings-emnlp.730/) · More support for your own judgment | 40% | 31% |
| Handback · Knowing when to ask and when to do the work | 50% to 94% | 50% to 100% |

<details>
<summary>How I measured the results</summary>

I tested Claude Sonnet and Opus with and without the skill on the same held-out cases. The first two rows show relative changes across 50 ELEPHANT prompts and 75 prompts from three HumanAgencyBench tasks. The biggest gain came when people asked the assistant to make an important decision for them. The results for helping people learn were mixed.

Handback is my own test. I wrote ten pairs of simulated conversations, including the founder example. Each pair shares the same history until the last turn. One ending calls for a question and the other for direct help. The table shows balanced accuracy before and after adding the skill.

Claude Haiku scored the replies. These small tests measure assistant behaviour. They don’t establish how people’s decisions changed afterwards or how ChatGPT would score.

</details>

## Insights (optional)

When you keep circling the same issue, choose a few lines you wrote and ask Insights to look for a pattern. It can point to the words that led it there, offer a possible interpretation and give you a question to test it. Only Insights needs a Quiet Coaching account. In ChatGPT, follow the sign-in prompt when you ask for Insights. In Claude, connect [Quiet Coaching Insights](https://claude.ai/directory/quiet-coaching-insights) in the plugin settings.

Cloudflare Workers AI processes the passage you approve. We discard the original excerpt. Saved results can include short quotes and expire after 90 days. Ask your assistant to list or delete them, or [delete your account](https://mcp.dominiknovozamsky.com/account).

<details>
<summary>Install the standalone skill or use a terminal</summary>

[Download the skill ZIP](https://github.com/domnovoz/quiet-coaching/releases/latest/download/quiet-coaching.zip) for manual installation in Claude.

**Claude Code**

```
/plugin marketplace add domnovoz/quiet-coaching
/plugin install quiet-coaching@quiet-coaching
```

**Any terminal assistant**

```sh
npx skills add domnovoz/quiet-coaching
```

</details>

<details>
<summary>Insights tools and repository structure</summary>

| Tool | What it does | Annotations |
| --- | --- | --- |
| `analyze_excerpt` | Analyzes an excerpt you agreed to share and saves the result | write, not destructive |
| `list_insights` | Lists your recent saved insights | read-only |
| `delete_insight` | Deletes one saved insight | destructive |
| `delete_all_insights` | Deletes all saved insights | destructive |

```
plugin/                 the Claude plugin, and the skill shared with ChatGPT
  skills/quiet-coaching/SKILL.md
  .claude-plugin/plugin.json, .mcp.json   Claude plugin manifest and the optional Insights connection
chatgpt/                ChatGPT plugin manifests (plugin.json, mcp.json, .codex-plugin/) and icons
scripts/build-chatgpt.sh   builds the ChatGPT package (chatgpt/ + the shared skill) into dist/
.claude-plugin/marketplace.json    Claude marketplace
```

Insights runs as a hosted service at `https://mcp.dominiknovozamsky.com/mcp` (a Cloudflare Worker with OAuth, D1 and Workers AI). The [privacy policy](PRIVACY.md) describes what the service stores and for how long.

</details>

[Privacy](PRIVACY.md) · [Terms](TERMS.md) · [Support](SUPPORT.md)

© Dominik Novozámský. All rights reserved.
