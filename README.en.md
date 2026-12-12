# gamseed-mcp

[日本語](README.md)

Ask Claude to make an HTML game, put it on [Gamseed](https://gamseed.store) as a draft, and play it in your browser.
Gamseed is a place to share game ideas in playable form.

This repository contains a Claude Code plugin (the MCP connection and a skill) and an example game.

## Before you start

> **Gamseed is in invite-only beta.** Without an invite code you cannot create a studio or upload a game.

1. **Invite code**: apply at https://gamseed.store/beta.
2. **Studio**: use your invite code to create one at https://gamseed.store/studio. The studio pages are currently in Japanese only.
3. **Authenticator app**: studio actions require two-factor authentication with a 6-digit code.

## Connect from Claude Code

Run these inside Claude Code, in order.

```
/plugin marketplace add kousindjango/gamseed-mcp
```

```
/plugin install gamseed@gamseed
```

Then open `/mcp`, choose `gamseed`, and log in. Your browser opens; log in to Gamseed, enter the code from your authenticator app if asked, and press 「許可する」 (Allow).

You can also connect only the MCP server, without the plugin (run in a terminal).

```
claude mcp add --transport http gamseed https://api.gamseed.store/mcp
```

## Connect from claude.ai

1. In Settings, open Connectors and add a custom connector.
2. Enter `https://api.gamseed.store/mcp` as the URL.
3. Press Connect, log in to Gamseed, enter the code from your authenticator app if asked, and press 「許可する」 (Allow).

## What to ask

> Make a 30-second dodging game and put it on Gamseed as a draft.

> Upload the HTML game in this folder to Gamseed and give me a test-play link.

> Stage 2 of that draft was too hard. Fix it and upload it again.

To try it right away, ask Claude to upload the example in [examples/tap-counter](examples/tap-counter/index.html).

## What it can and cannot do

| Claude can | You do this in the Gamseed studio pages |
|---|---|
| Create a draft game | Add images and a trailer |
| Send text files such as HTML, CSS and JavaScript | Upload image and audio files, or Unity and Godot builds |
| Give you a test-play link | Announce the game as coming soon, or submit it for review |
| Fill in store text, the AI-use disclosure and the age-rating questionnaire | Change a game that is already public |

Claude cannot publish a game on its own.

## Disconnect

Remove the connection under "Claude との接続" in the [studio pages](https://gamseed.store/studio). Logging out of Gamseed does not disconnect Claude.

## Getting help

Open an [issue](https://github.com/kousindjango/gamseed-mcp/issues) in this repository. Do not post invite codes, tokens or email addresses.

## Terms and license

- Games you upload are covered by Gamseed's [Terms](https://gamseed.store/terms), [Content Guidelines](https://gamseed.store/guidelines) and [Privacy Policy](https://gamseed.store/privacy).
- The contents of this repository are under the [MIT License](LICENSE). The Gamseed service itself is not included.
