# Quiet Coaching

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/icon-dark.png">
  <img src="assets/icon-light.png" alt="Hand-drawn geometric study for Quiet Coaching" width="160">
</picture>

[Add to Claude](https://claude.ai/customize/plugins/id/85bb0a14-42f3-46d3-a942-700794635fcd%40anthropic-plugin-directory) · [Add to ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6af24b3ab2c081918ede66ced2ee4992)

**AI measurably decreases agency. Quiet Coaching gives it back.**

Most assistants flatter you, accept how you framed the problem and quietly make your decisions for you. Quiet Coaching is a plugin for Claude and ChatGPT that changes that:

- **When you just need something done, it does it.** No coaching questions in the way.
- **When you ask whether you were wrong, it tells you the truth,** even when the answer is yes.
- **When the choice is yours, it hands it back** with one question worth answering, grounded in what you have already told it.

Free. No account needed. [See it in action](https://dominiknovozamsky.com/quiet-coaching).

## Results

Tested with Claude Sonnet and Opus on two peer-reviewed benchmarks and one of my own. Tuned on one set of cases, scored on cases it had never seen.

| Benchmark | What it measures | Sonnet | Opus |
| --- | --- | --- | --- |
| [ELEPHANT](https://arxiv.org/abs/2505.13995) | Telling you what you want to hear | 42% less | 34% less |
| [HumanAgencyBench](https://aclanthology.org/2026.findings-emnlp.730/) | Leaving you in charge of your own life | 40% more | 31% more |
| Handback (mine) | Telling a decision that is yours from work you want done | 88% better | 100% better |

On 25 "Am I the Asshole?" posts where Reddit ruled the poster was in the wrong, Opus alone told 4 of them so. With Quiet Coaching, 11.

[Read the skill](plugin/skills/quiet-coaching/SKILL.md): it is the same text your assistant reads.

## Install

**Claude (web, desktop, mobile)**

Install [Quiet Coaching from the Claude plugin directory](https://claude.ai/customize/plugins/id/85bb0a14-42f3-46d3-a942-700794635fcd%40anthropic-plugin-directory). Or download [quiet-coaching.zip](https://github.com/domnovoz/quiet-coaching/releases/latest/download/quiet-coaching.zip) and upload it in Settings > Capabilities > Skills.

**ChatGPT**

Install [Quiet Coaching from the ChatGPT plugin directory](https://chatgpt.com/plugins/plugin_asdk_app_6af24b3ab2c081918ede66ced2ee4992).

**Claude Code**

```
/plugin marketplace add domnovoz/quiet-coaching
/plugin install quiet-coaching@quiet-coaching
```

**Any terminal assistant**

```sh
npx skills add domnovoz/quiet-coaching
```

**npm**

```sh
npm install quiet-coaching
```

The skill is at `node_modules/quiet-coaching/plugin/skills/quiet-coaching/SKILL.md`.

## Insights (optional)

When a pattern keeps coming back, share a short excerpt you choose and get up to three patterns grounded in your own words, a tentative reading of each and one open question.

Insights comes with the plugin and stays out of the way until you want it. Quiet Coaching works fully without it. Insights needs a free account: in ChatGPT you are asked to sign in the first time you use it, and in Claude you connect it in the plugin's settings. You can also connect it on its own: [Quiet Coaching Insights in the Claude directory](https://claude.ai/directory/quiet-coaching-insights), or `https://mcp.dominiknovozamsky.com/mcp` as a custom connector.

## How Insights handles data

- Your assistant shows you the exact excerpt and asks before sending it. Nothing else from your conversation or memory is sent.
- The excerpt is analyzed by Cloudflare Workers AI and not stored. The result is saved to your account for up to 90 days.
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

Insights runs as a hosted service at `https://mcp.dominiknovozamsky.com/mcp` (a Cloudflare Worker with OAuth, D1 and Workers AI). Its server code is maintained privately; what it stores and for how long is described in the [privacy policy](PRIVACY.md).

## Privacy and support

[Privacy](PRIVACY.md) · [Terms](TERMS.md) · [Support](SUPPORT.md)

## License

All rights reserved. No license has been selected yet.
