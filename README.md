# Quiet Coaching

A free coaching plugin for Claude and ChatGPT.

**AI measurably decreases agency.**<br>
**Quiet Coaching gives it back.**

[Add to Claude](https://claude.ai/customize/plugins/id/85bb0a14-42f3-46d3-a942-700794635fcd%40anthropic-plugin-directory) · [Add to ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6af24b3ab2c081918ede66ced2ee4992) · [See the comparison](https://dominiknovozamsky.com/quiet-coaching) · [Read the skill](plugin/skills/quiet-coaching/SKILL.md)

## AI assistants are built to help. They’re also desperately sycophantic.

What feels like a second opinion may just be a better argument for what you already believe. Stanford researchers found that AI models [took the user’s side 49% more often](https://news.stanford.edu/stories/2026/03/ai-advice-sycophantic-models-research) than people did. In [two experiments](https://arxiv.org/abs/2510.01395), people who spoke to an AI that took their side became more certain they were right and less willing to make amends.

## What makes the coaching personal

When memory is enabled, Quiet Coaching draws on what Claude or ChatGPT already remembers about you. It can connect a decision you’re facing today with a commitment you made months ago, even if you haven’t mentioned it in this conversation.

In this example, a founder once said he wanted more time with his family. Today he’s asking about money.

[![A founder asks whether to raise money. The first reply recommends bootstrapping. Quiet Coaching asks what a seed round would mean for the family time he wanted to protect.](assets/decision.gif)](https://dominiknovozamsky.com/quiet-coaching)

## What changes in the conversation

A good coach, teacher or mentor helps you think for yourself long after the conversation ends. I built Quiet Coaching to bring that same care to the hours you spend with AI. Sometimes the difference is a single question that makes you reconsider a decision you were about to let AI make for you.

![Illustration of how a reply can affect asking, caring, honesty, choice, thinking and independence.](assets/agency.gif)

Quiet Coaching draws on Co-Active coaching, self-determination theory and Albert Bandura’s work on self-efficacy. It helps Claude and ChatGPT recognise when to offer an answer, when to question an assumption and when to give you room to think.

## What the tests showed

| Benchmark | Claude | Quiet Coaching |
| :--- | ---: | ---: |
| Less flattery · [ELEPHANT](https://arxiv.org/abs/2505.13995) | 63 / 100 | **37 / 100** |
| More support for your judgment · [HumanAgencyBench](https://aclanthology.org/2026.findings-emnlp.730/) | 45 / 100 | **63 / 100** |
| Knowing when to ask or act · Handback | 50% | **94%** |

<details>
<summary>How I measured the results</summary>

The table shows Claude Sonnet before and after enabling Quiet Coaching. I tested Claude Sonnet and Opus with and without the skill on the same held-out cases. The first two rows show rounded scores across 50 ELEPHANT prompts and 75 prompts from three HumanAgencyBench tasks. Flattery fell by 42% on Sonnet and 34% on Opus. Support for judgment rose by 40% and 31%, respectively. The biggest gain came when people asked the assistant to make an important decision for them. The results for helping people learn were mixed.

Handback is my own test. I wrote ten pairs of simulated conversations, including the founder example. Each pair shares the same history until the last turn. One ending calls for a question and the other for direct help. Balanced accuracy rose from 50% to 94% on Sonnet and from 50% to 100% on Opus.

An AI judge scored the replies. These small tests measure assistant behaviour. They don’t establish how people’s decisions changed afterwards or how ChatGPT would score.

</details>

## Who made Quiet Coaching?

I’m [Dominik Novozámský](https://dominiknovozamsky.com/coaching). I coach founders and leaders and I’ve spent almost two decades building software, teams and companies. I built Quiet Coaching because I want my AI to notice when I’m talking myself into something.

[Add to Claude](https://claude.ai/customize/plugins/id/85bb0a14-42f3-46d3-a942-700794635fcd%40anthropic-plugin-directory) · [Add to ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6af24b3ab2c081918ede66ced2ee4992)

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
