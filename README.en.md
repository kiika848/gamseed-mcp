# gamseed-mcp

[日本語](README.md)

Ask Claude to make an HTML game and publish it on [Gamseed](https://gamseed.store).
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

> Make a 30-second dodging game and publish it on Gamseed.

> Upload the HTML game in this folder to Gamseed and give me a test-play link.

> Stage 2 of that game was too hard. Fix it and upload it again.

> Make "Tap Counter" private for now.

To try it right away, ask Claude to upload the example in [examples/tap-counter](examples/tap-counter/index.html).

## What it can and cannot do

| Claude can | You do this in the Gamseed studio pages |
|---|---|
| Create a game, upload it and publish it | Swap the build of a public game (needs a 6-digit code from your authenticator app) |
| Upload games with images and audio, and Unity or Godot web exports (only where a shell and Node are available) | See why a build failed the automated checks |
| Add images and a trailer | Edit the contents of a private game |
| Fill in store text, the AI-use disclosure, the age rating and whether the game is playable by tap alone | Create a studio, or disconnect Claude |
| Make a public game private, and publish again a game you made private (owners and admins only) | |

**Once a build is finalized, it goes public as soon as it passes the automated checks.** Claude is instructed to ask you before finalizing a build, making a game private or publishing it again, but a confirmation is not guaranteed. Games stopped by Gamseed's operators cannot be published again.

## Disconnect

Remove the connection under "Claude との接続" in the [studio pages](https://gamseed.store/studio). Logging out of Gamseed does not disconnect Claude.

## Getting help

Open an [issue](https://github.com/kousindjango/gamseed-mcp/issues) in this repository. Do not post invite codes, tokens or email addresses.

## Terms and license

- Games you upload are covered by Gamseed's [Terms](https://gamseed.store/terms), [Content Guidelines](https://gamseed.store/guidelines) and [Privacy Policy](https://gamseed.store/privacy).
- The contents of this repository are under the [MIT License](LICENSE). The Gamseed service itself is not included.
