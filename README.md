# Quiet Coaching

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/icon-dark.png">
  <img src="assets/icon-light.png" alt="Hand-drawn geometric study for Quiet Coaching" width="160">
</picture>

[Add to Claude](https://claude.ai/customize/plugins/id/85bb0a14-42f3-46d3-a942-700794635fcd%40anthropic-plugin-directory) · [Add to ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6af24b3ab2c081918ede66ced2ee4992)

Coaching-informed conversation for ChatGPT and Claude. Quiet Coaching supports your agency: your ability to choose what you want, act on it, reflect and adapt. When the path is clear you get direct help; when your own answer matters more, you get a precise reflection or one focused question, grounded in what you have said and, where your settings allow, in memory.

Install it and it works. No account, no sign-in.

**Quiet Coaching Insights** is a separate, optional add-on. When you want to understand a recurring pattern more deeply, share a short excerpt you choose and get up to three patterns grounded in your own words, a tentative interpretation of each and one open question. It needs a free account with your email and a password.

[Read the skill](plugin/skills/quiet-coaching/SKILL.md) · [Privacy](PRIVACY.md) · [Terms](TERMS.md) · [Support](SUPPORT.md)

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

## Add Insights

- **Claude:** connect [Quiet Coaching Insights](https://claude.ai/directory/quiet-coaching-insights) from the Claude directory. In Claude Code: `/plugin install quiet-coaching-insights@quiet-coaching`.
- **Anywhere else:** add `https://mcp.dominiknovozamsky.com/mcp` as a custom connector.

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
  .claude-plugin/plugin.json   Claude plugin manifest
insights/               the optional Insights add-on: Claude plugin with .mcp.json, and chatgpt-mcp.json
chatgpt/                ChatGPT plugin manifests (plugin.json, .codex-plugin/) and icons
scripts/build-chatgpt.sh   builds the ChatGPT package (chatgpt/ + the shared skill) into dist/
.claude-plugin/marketplace.json    Claude marketplace
```

Insights runs as a hosted service at `https://mcp.dominiknovozamsky.com/mcp` (a Cloudflare Worker with OAuth, D1 and Workers AI). Its server code is maintained privately; what it stores and for how long is described in the [privacy policy](PRIVACY.md).

## License

All rights reserved. No license has been selected yet.
