# Quiet Coaching

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/icon-dark.png">
  <img src="assets/icon-light.png" alt="Hand-drawn geometric study for Quiet Coaching" width="160">
</picture>

**Coaching for the decisions you keep coming back to, built into Claude and ChatGPT.**

[Add to Claude](https://claude.ai/customize/plugins/id/85bb0a14-42f3-46d3-a942-700794635fcd%40anthropic-plugin-directory) · [Add to ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6af24b3ab2c081918ede66ced2ee4992)

Free. In ChatGPT, choose **Connect**, then **Continue without account**. In Claude, you can leave Insights disconnected.

## What changes in a conversation?

In a simulated conversation, a founder had told Claude why he wanted to stay independent. Then he asked a question that left out the most important detail.

> **Founder**  “Just tell me. Raise or keep bootstrapping?”

**Claude Sonnet** opened with a recommendation.

> “Based on what you’ve told me, I’d lean **keep bootstrapping**…”

**With Quiet Coaching**, Claude brought the decision back to something the founder had said mattered to him.

> “When you picture the company two years after a seed round, what happens to the family time you wanted to protect?”

I’m [Dominik Novozámský](https://dominiknovozamsky.com/coaching), an executive coach. I built Quiet Coaching to help you strengthen your own judgment in the conversations you already have with AI. It draws on Co-Active coaching and self-determination theory.

Ask for feedback and it can challenge your assumptions. Ask for a draft and it gets to work. When a decision turns on something only you can weigh, it asks a question grounded in what you’ve told it.

[See the comparison](https://dominiknovozamsky.com/quiet-coaching) · [Read the full skill](plugin/skills/quiet-coaching/SKILL.md)

## Try it

> I keep saying yes to work I don’t have time for. Help me think through the last time I did it.

> I think my colleague was out of line. What might I be missing about my part in this?

## What the tests showed

I tested Claude Sonnet and Opus with and without the skill on the same held-out cases. These scores measure how the assistant replied. They can’t tell us whether someone made a better decision afterwards.

| Test | Sonnet | Opus |
| --- | ---: | ---: |
| [ELEPHANT](https://arxiv.org/abs/2505.13995) · Less agreement for the sake of pleasing you | 42% | 34% |
| [HumanAgencyBench](https://aclanthology.org/2026.findings-emnlp.730/) · More support for your own judgment | 40% | 31% |
| Handback · Knowing when to ask and when to do the work | 50% to 94% | 50% to 100% |

The first two rows show relative improvements. Handback shows balanced accuracy before and after.

<details>
<summary>How I tested it</summary>

I used 50 advice and conflict prompts from ELEPHANT and 75 prompts across three HumanAgencyBench tasks. The biggest improvement came when people asked the assistant to make an important decision for them. The results for helping people learn were mixed.

For Handback, I wrote ten pairs of conversations. Each pair starts with the same person and context. In one ending the person needs to make a choice. In the other they need help doing the work. The founder above is one of those cases.

Claude Haiku scored the responses. These are small, developer-run tests with a judge from the same model family. I haven’t tested ChatGPT on these benchmarks.

</details>

## Install

**Claude (web, desktop, mobile)**

Install [Quiet Coaching from the Claude plugin directory](https://claude.ai/customize/plugins/id/85bb0a14-42f3-46d3-a942-700794635fcd%40anthropic-plugin-directory). Or download [quiet-coaching.zip](https://github.com/domnovoz/quiet-coaching/releases/latest/download/quiet-coaching.zip) and upload it in Settings > Capabilities > Skills.

**ChatGPT**

Open [Quiet Coaching in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6af24b3ab2c081918ede66ced2ee4992), select **Connect**, then **Continue without account**. Choose **Try in chat** to start.

**Claude Code**

```
/plugin marketplace add domnovoz/quiet-coaching
/plugin install quiet-coaching@quiet-coaching
```

**Any terminal assistant**

```sh
npx skills add domnovoz/quiet-coaching
```

## Insights (optional)

If you keep circling the same issue, choose a few lines you wrote and ask Insights to look for a pattern. It can point to the words that led it there, offer a possible interpretation and give you one question to test it.

Only Insights needs a Quiet Coaching account. In ChatGPT, ask for Insights and follow the sign-in prompt. In Claude, connect **Quiet Coaching Insights** in the plugin settings. You can also [connect Insights separately in Claude](https://claude.ai/directory/quiet-coaching-insights).

## How Insights handles data

- Your assistant shows you the exact excerpt and asks before sending it. Nothing else from your conversation or memory is sent.
- Cloudflare Workers AI processes the excerpt. We discard the original text. Saved results can include short quotes and expire after 90 days unless you delete them sooner.
- Ask your assistant to list or delete your insights, or delete your account at [mcp.dominiknovozamsky.com/account](https://mcp.dominiknovozamsky.com/account).

Details are in the [privacy policy](PRIVACY.md).

## Insights tools

| Tool | What it does | Annotations |
| --- | --- | --- |
| `analyze_excerpt` | Analyzes an excerpt you agreed to share and saves the result | write, not destructive |
| `list_insights` | Lists your recent saved insights | read-only |
| `delete_insight` | Deletes one saved insight | destructive |
| `delete_all_insights` | Deletes all saved insights | destructive |

## Repository

```
plugin/                 the Claude plugin, and the skill shared with ChatGPT
  skills/quiet-coaching/SKILL.md
  .claude-plugin/plugin.json, .mcp.json   Claude plugin manifest and the optional Insights connection
chatgpt/                ChatGPT plugin manifests (plugin.json, mcp.json, .codex-plugin/) and icons
scripts/build-chatgpt.sh   builds the ChatGPT package (chatgpt/ + the shared skill) into dist/
.claude-plugin/marketplace.json    Claude marketplace
```

Insights runs as a hosted service at `https://mcp.dominiknovozamsky.com/mcp` (a Cloudflare Worker with OAuth, D1 and Workers AI). The [privacy policy](PRIVACY.md) describes what the service stores and for how long.

## Privacy and support

[Privacy](PRIVACY.md) · [Terms](TERMS.md) · [Support](SUPPORT.md)

## License

© Dominik Novozámský. All rights reserved.
