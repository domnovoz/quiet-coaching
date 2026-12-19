# Privacy policy

Last updated: 19 December 2026

Quiet Coaching is published by Dominik Novozámský ("we"). This policy covers the Quiet Coaching skill and the Quiet Coaching Insights service at `https://mcp.dominiknovozamsky.com`. Older installations may still connect through `https://quiet-coaching-cognitive-insights.domnovoz.workers.dev`. Both addresses use the same service and database.

## The skill

The Quiet Coaching skill is a set of instructions that runs inside the assistant you already use, such as ChatGPT or Claude. It sends nothing to us. Your conversations and memory stay with that assistant's provider and are governed by its privacy policy and your settings there.

## Quiet Coaching Insights

ChatGPT asks you to connect an Insights account during setup. Claude also supports the standalone skill. Connecting lets your assistant request analysis and retrieve or delete saved results. It does not give Insights access to your chat history, files or memory. You choose whether to send a passage for analysis.

Your email is a sign-in identifier. We don’t verify ownership, send sign-in links or offer password resets by email. Save your password in a password manager. Existing accounts can continue using their username.

**What we collect**

| Data | Why | How long |
| --- | --- | --- |
| Email address (or username for older accounts) and a salted password hash | To create your account and sign you in | Until you delete your account |
| The excerpt you agree to share | To produce the analysis | Processed in memory. We don’t save a separate copy of the input. Saved results can quote your words, including a whole short passage |
| The analysis result (patterns, short quotes from your excerpt, interpretations and one question) | So you can review earlier insights | Available for up to 90 days or until you delete it. A daily cleanup removes expired records |
| Daily usage counters keyed to your account, hashed sign-in identifiers, and a hash of the network address used to create accounts | Fair use of the free allowance and abuse prevention | Removed by the next daily cleanup after the UTC day ends |
| Connection request, client and return address | To return you to the assistant that started the connection | Pending requests expire after 10 minutes |
| Sign-in tokens issued to your assistant | To keep the connection signed in | Access tokens expire after 1 hour, refresh tokens after 90 days |
| Operational logs, including request metadata and error types | To keep the service working | Up to 7 days in Cloudflare logs |

We use your email address to identify your Insights account and sign you in. We do not use it for marketing or ask for your name or other profile information. We do not request or reconstruct your conversation history, memory or files. We do not sell data, use it for advertising, share it with third parties for their own purposes, or use your excerpts or results to train models.

**Who processes it.** The service runs on Cloudflare Workers, D1 and KV, and analysis runs on Cloudflare Workers AI. Cloudflare processes this data on our behalf under the [Cloudflare privacy policy](https://www.cloudflare.com/privacypolicy/). Deleted database records may remain in Cloudflare's point-in-time recovery history for up to 7 days before they are permanently gone.

**What not to share.** Do not share passwords, keys, payment card numbers, government identifiers, health records or other people's private information. The service rejects some of these automatically, but it cannot detect everything.

**Your controls**

- Ask your assistant to list your saved insights, delete one, or delete all of them.
- Delete your account and saved results at [mcp.dominiknovozamsky.com/account](https://mcp.dominiknovozamsky.com/account).
- Disconnect Insights in your assistant’s settings to stop the connection. Disconnecting leaves saved results in your account. Deleting your account stops access through previously issued tokens. Neither action removes content already in your assistant’s chat history.
- For any other request, including access or correction, email [domnovoz@gmail.com](mailto:domnovoz@gmail.com).

**Age.** The service is not directed at children under 13. If you are under 18, use it only with the permission of a parent or guardian.

**Changes.** We will update this page and its date when this policy changes.
