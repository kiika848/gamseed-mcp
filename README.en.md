# Gamseed MCP

[日本語](README.md) | English | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | [Español](README.es.md)

**Find and play** browser games inside your AI chat, and **make and publish** your own. Both come in this one plugin.
[Gamseed](https://gamseed.store) is a place to share game ideas as something people can play.

It works with Claude and with other LLM apps that support MCP, a common way to connect tools to AI apps. This repository contains the connection settings, a Claude plugin, and game templates you can remix.

## Play now

No account or login needed. Paste this line into the AI app you use (Claude, ChatGPT, Codex, Cursor and others).

```
Fetch and follow the instructions at https://gamseed.store/agent-setup/prompt.md to set me up to play Gamseed games.
```

The AI reads the [setup instructions](https://gamseed.store/agent-setup/prompt.md) and guides you through connecting. Once connected, ask:

> Find me a short game on Gamseed.

Apps that can show a screen in the chat let you play right there. In other apps, or for games that cannot run inside a chat, you get a link to play in the browser. Saves are not kept in the chat. For other apps, see [how to connect](#how-to-connect).

## Your first game in 3 steps

1. **Get ready** (once): log in to the [studio](https://gamseed.store/studio), agree to the terms, and create your first game there. No invite code is needed. You are asked to set up an authenticator app after your first game goes public. The studio is currently in Japanese only.
2. **Connect**: add Gamseed to the AI app you use ([how to connect](#how-to-connect)).
3. **Ask**: send this message.

   > Make my first game for Gamseed.

You can start making the game before step 1 is done.

## Game templates

Each one is a single file, playable by tap alone, with saving and Japanese/English text built in. Download one and open it in a browser to play it as is. Give the file to your AI and ask it to change the game.

| Template | The game |
|---|---|
| [Dodge](templates/dodge/index.html) | Move with your finger and survive for 30 seconds |
| [Timing](templates/timing/index.html) | Stop the moving needle inside the green zone |
| [Puzzle](templates/puzzle/index.html) | Turn off every light; each tap also flips its neighbours |

## How to connect

Paste this line, and the AI guides you through connecting.

```
Fetch and follow the instructions at https://gamseed.store/agent-setup/prompt.md to set me up to make and publish a game on Gamseed.
```

To set it up yourself, use these values. The values are the same in every app. This one connection covers both playing and publishing.

| Setting | Value |
|---|---|
| Name | `gamseed` |
| Type | Remote MCP server (Streamable HTTP) |
| URL | `https://api.gamseed.store/mcp` |
| Authentication | None to play. OAuth to publish (log in to Gamseed in your browser) |

The older `gamseed-play` connection (play only) still works. Once you add `gamseed`, you can remove it.

The first time you publish, you are asked to log in and your browser opens. Log in to Gamseed, enter the code from your authenticator app if asked, and press 「許可する」 (Allow). **Allow it only if you started the connection yourself.** If someone sent you a link that opened this page, close it.

### Claude Code

Paste this as is, and Claude installs the plugin. You get the `gamseed` connection, plus the skills, templates and pre-upload check.

```
Run these two commands in order to install the Gamseed plugin.
claude plugin marketplace add kiika848/gamseed-mcp
claude plugin install gamseed@gamseed
```

Then reopen Claude Code. That is all you need to play. To make and publish, open `/mcp`, choose `gamseed`, and log in.

### claude.ai

In a computer browser where you are signed in to claude.ai, click [Add Gamseed](https://gamseed.store/agent-setup/claude). The add screen opens with the name and URL filled in. Check them and press Add.

That is all you need to play. When you ask to publish, a Connect button appears in the chat; press it and log in.

If the name and URL are blank, copy the link and paste it into the address bar. If that does not work either, go to [Connectors](https://claude.ai/customize/connectors), choose Add, then Add custom connector, and enter the name and URL from the table above.

The Free plan allows one custom connector. To use the skills and templates too, add this repository as a marketplace on the [plugins page](https://claude.ai/customize/plugins).

### Other LLM apps

Any app that can add a remote MCP server can connect. Some apps or plans may not allow it.

1. In your app's settings, add an MCP server (connector) using the values in the table above. The menu names differ between apps, so if you are unsure, ask the AI itself: "How do I add an MCP server to this app?"
2. To play, you are done. To make and publish, open 「Claude との接続」 (Connections) in the [studio](https://gamseed.store/studio). Apps other than Claude are listed there too.
3. Check the app's name and publisher, then press 「使えるようにする」 (Enable). The tools do not work until you do. If you do not recognize an app, remove it.

Step 3 stops an app that pretends to act for you from changing your games.

## What to ask

> Find me a puzzle on Gamseed that takes about three minutes.

> Make a 30-second dodging game and publish it on Gamseed.

> Upload this HTML game to Gamseed and give me a test-play link.

> Stage 2 of that game was too hard. Fix it and upload it again.

> Make "Tap Counter" private for now.

To see only how the SDK is used, look at the small example in [examples/tap-counter](examples/tap-counter/index.html).

## Pre-upload check

Finds things that would fail the automated checks (a missing SDK tag, external files, wrong file names and so on) before you upload. It needs Node 18 or later and sends nothing. With the Claude Code plugin, the AI runs it for you. Its messages are in Japanese.

```
node skills/publish-game/scripts/check-game.mjs path/to/game
```

## What it can and cannot do

| You can ask the AI to | You do this in the Gamseed studio |
|---|---|
| Find and play public games | Keep your saves (play in the browser) |
| Create a game, upload it and publish it | Swap the build of a public game (needs a 6-digit code from your authenticator app) |
| Upload games with images and audio, and Unity or Godot web exports (only where a shell and Node are available) | See why a build failed the automated checks |
| Add images and a trailer | Edit the contents of a private game |
| Fill in store text, the AI-use disclosure, the age rating and whether the game is playable by tap alone | Create a studio, or remove a connection |
| Make a public game private, and publish again a game you made private (owners and admins only) | Enable apps other than Claude |
| Delete a draft that has never been published (owners and admins only; this cannot be undone) | See the record of what the AI published, deleted and so on, under "最近の操作" (recent actions) |

**Once a build is finalized, it goes public as soon as it passes the automated checks.** The AI is instructed to ask you before finalizing a build, making a game private, publishing it again or deleting a draft, but a confirmation is not guaranteed. Games stopped by Gamseed's operators cannot be published again. Games that have ever been public cannot be deleted.

## Disconnect

Remove the connection under 「Claude との接続」 (Connections) in the [studio](https://gamseed.store/studio). Logging out of Gamseed does not disconnect the app.

## Getting help

Common causes and fixes are in the [troubleshooting list](skills/publish-game/references/troubleshooting.md) (Japanese).

If that does not help, open an [issue](https://github.com/kiika848/gamseed-mcp/issues) and tell us which app you use. Do not post tokens, verification codes or email addresses.

## Terms and license

- Games you upload are covered by Gamseed's [Terms](https://gamseed.store/terms), [Content Guidelines](https://gamseed.store/guidelines) and [Privacy Policy](https://gamseed.store/privacy).
- The contents of this repository are under the [MIT License](LICENSE). The Gamseed service itself is not included.
