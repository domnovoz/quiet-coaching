# Quiet Coaching

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/icon-dark.png">
  <img src="assets/icon-light.png" alt="Hand-drawn geometric study for Quiet Coaching" width="160">
</picture>

[Add to Claude](https://claude.ai/customize/plugins/id/85bb0a14-42f3-46d3-a942-700794635fcd%40anthropic-plugin-directory) · [Add to ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6af24b3ab2c081918ede66ced2ee4992)

“I said yes to the Friday call again. Friday was meant for the book.”

Your assistant can move a meeting in seconds. Quiet Coaching helps it notice that the one thing that always moves is the book.

Ask for help thinking it through and you might hear, *“What would have to be true for Friday to stay yours?”* Decide to keep the morning free and ask for a reply. You get the reply.

[See Quiet Coaching in action](https://dominiknovozamsky.com/quiet-coaching) · [Read the benchmark results](BENCHMARKS.md)

**What an account adds.** Ask Insights to look at a few lines you choose. It can point to the words behind a possible pattern, offer a reading you can challenge and give you one question to take back to the conversation. Later, ask “Show me my saved insights” to see what still fits.

ChatGPT asks you to connect during setup. On Claude you can use the skill on its own. New Insights accounts use an email and password. Existing usernames work as before. Connecting never gives Insights access to your whole chat.

[Read the skill](plugin/skills/quiet-coaching/SKILL.md) · [Privacy](PRIVACY.md) · [Terms](TERMS.md) · [Support](SUPPORT.md)

## Install

**Claude Code**

```
/plugin install quiet-coaching --marketplace domnovoz/quiet-coaching
```

Or add the marketplace first with `/plugin marketplace add domnovoz/quiet-coaching`, then `/plugin install quiet-coaching@quiet-coaching`.

**Claude (web, desktop, mobile)**

Install [Quiet Coaching from the Claude plugin directory](https://claude.ai/customize/plugins/id/85bb0a14-42f3-46d3-a942-700794635fcd%40anthropic-plugin-directory). It includes the skill and the Insights connection.

If you already installed the plugin, you have both parts. For just one part, choose either of these options.

- **Skill only.** Download [quiet-coaching.zip](https://github.com/domnovoz/quiet-coaching/releases/latest/download/quiet-coaching.zip) and upload it in Settings > Capabilities > Skills.
- **Insights only.** Connect [Quiet Coaching Insights](https://claude.ai/directory/quiet-coaching-insights) from the Claude directory.

**ChatGPT**

Install [Quiet Coaching from the ChatGPT plugin directory](https://chatgpt.com/plugins/plugin_asdk_app_6af24b3ab2c081918ede66ced2ee4992). It includes the skill and the Insights connection.

**npm**

```sh
npm install quiet-coaching
```

The skill is at `node_modules/quiet-coaching/plugin/skills/quiet-coaching/SKILL.md`.

## How Insights handles data

- Choose the exact passage yourself or approve the one your assistant suggests. Insights does not need your chat history or memory.
- Cloudflare Workers AI analyzes the passage. The result can include quotes from it and stays in your account for up to 90 days.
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
  .claude-plugin/plugin.json, .mcp.json   Claude plugin manifest and MCP connection
chatgpt/                ChatGPT plugin manifests (plugin.json, mcp.json, .codex-plugin/) and icons
scripts/build-chatgpt.sh   builds and checks the ChatGPT and standalone skill ZIPs in dist/
.claude-plugin/marketplace.json    Claude marketplace
```

Insights runs as a hosted service at `https://mcp.dominiknovozamsky.com/mcp` (a Cloudflare Worker with OAuth, D1 and Workers AI). Its server code is maintained privately; what it stores and for how long is described in the [privacy policy](PRIVACY.md).

## License

All rights reserved.
