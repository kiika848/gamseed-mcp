# Gamseed MCP

[日本語](README.md) | [English](README.en.md) | 简体中文 | [한국어](README.ko.md) | [Español](README.es.md)

在 AI 聊天中**查找并游玩**浏览器游戏，也可以**制作并发布**自己的游戏。两者都包含在这一个插件里。
[Gamseed](https://gamseed.store) 是一个以可玩的形式分享游戏创意的地方。

除 Claude 之外，支持 MCP（把工具连接到 AI 应用的通用方式）的其他 LLM 应用也可以使用。本仓库包含连接设置、Claude 插件，以及可以改造的游戏模板。

## 马上开始玩

无需注册或登录。把下面这一行粘贴到你使用的 AI 应用（Claude、ChatGPT、Codex、Cursor 等）中。

```
请阅读 https://gamseed.store/agent-setup/prompt.md 并按照其中的步骤操作，让我可以玩 Gamseed 上的游戏。
```

AI 会阅读[设置说明](https://gamseed.store/agent-setup/prompt.md)，并从连接开始引导你。连接后，可以这样说：

> 帮我在 Gamseed 上找一款能很快玩完的游戏。

能在对话中显示画面的应用可以直接游玩。如果应用不显示画面，或作品无法在对话中运行，则会返回在浏览器中游玩的链接。对话中的存档不会保留。其他应用请查看[连接方法](#连接方法)。

## 三步完成第一款游戏

1. **准备**（仅第一次）：登录[开发者页面](https://gamseed.store/studio)，同意使用条款，并在那里创建你的第一个作品。不需要邀请码。第一个作品公开之后，才会要求注册验证器应用。开发者页面目前只有日语。
2. **连接**：把 Gamseed 添加到你使用的 AI 应用（[连接方法](#连接方法)）。
3. **提出请求**：发送下面这句话。

   > 帮我制作第一款要发布到 Gamseed 的游戏。

在完成准备之前，也可以先开始制作游戏。

## 游戏模板

每个模板都只有一个文件，只用点按就能玩，并且已包含存档和日语／英语切换。下载后用浏览器打开即可直接游玩。把文件交给 AI，让它帮你改造。

| 模板 | 游戏内容 |
|---|---|
| [躲避](templates/dodge/index.html) | 用手指移动，坚持 30 秒 |
| [定时](templates/timing/index.html) | 让移动的指针准确停在绿色区域 |
| [解谜](templates/puzzle/index.html) | 点按时相邻的灯也会切换，把所有灯都关掉 |

## 连接方法

粘贴下面这一行，AI 会从连接开始引导你。

```
请阅读 https://gamseed.store/agent-setup/prompt.md 并按照其中的步骤操作，让我可以在 Gamseed 上制作并发布游戏。
```

如果想自己设置，请使用以下值。在任何应用中，填写的值都相同。可以只添加需要的一个，也可以两个都添加。

| 项目 | 游玩 | 制作并发布 |
|---|---|---|
| 名称 | `gamseed-play` | `gamseed` |
| 类型 | 远程 MCP 服务器（Streamable HTTP） | 远程 MCP 服务器（Streamable HTTP） |
| URL | `https://api.gamseed.store/mcp/play` | `https://api.gamseed.store/mcp` |
| 认证 | 无 | OAuth（在浏览器中登录 Gamseed） |

连接 `gamseed` 时会打开浏览器。登录 Gamseed；如果要求输入验证器应用的验证码，请输入，然后点击「許可する」（允许）。**只有在你自己发起连接时才点击允许。** 如果是别人发来的链接打开了这个页面，请直接关闭。

### Claude Code

直接粘贴下面的内容，Claude 就会安装插件。游玩和制作两个连接，以及技能、模板和上传前检查会一并安装。

```
请依次执行下面两条命令，安装 Gamseed 插件。
claude plugin marketplace add kiika848/gamseed-mcp
claude plugin install gamseed@gamseed
```

然后重新打开 Claude Code。如果只是游玩，这样就可以了。要制作并发布时，打开 `/mcp`，选择 `gamseed` 并登录。

### claude.ai

复制以下 URL，**粘贴到**已登录 claude.ai 的电脑浏览器的**地址栏**中打开。添加页面会自动填好名称和 URL，确认后点击“添加”。如果作为链接点击，名称和 URL 可能会丢失。

游玩：

```
https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Gamseed%20Play&connectorUrl=https%3A%2F%2Fapi.gamseed.store%2Fmcp%2Fplay
```

制作并发布（添加后点击“连接”并登录）：

```
https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Gamseed&connectorUrl=https%3A%2F%2Fapi.gamseed.store%2Fmcp
```

如果添加页面打不开，或者名称和 URL 是空的，请在[连接器页面](https://claude.ai/customize/connectors)选择“添加”→“添加自定义连接器”，并填写上表中的名称和 URL。

Free 套餐只能添加一个自定义连接器。如果还想使用技能和模板，请在[插件页面](https://claude.ai/customize/plugins)把本仓库添加为插件市场。

### 其他 LLM 应用

只要应用能够添加远程 MCP 服务器，就可以连接。部分应用或套餐可能不支持添加。

1. 在应用的设置中，用上表的值添加 MCP 服务器（连接器）。各应用的菜单名称不同，如果不清楚，可以直接问那个 AI：“怎样在这个应用中添加 MCP 服务器？”
2. 如果只是游玩，到这里就完成了。要制作并发布时，打开[开发者页面](https://gamseed.store/studio)中的「Claude との接続」（连接管理）。Claude 以外的应用也会显示在这里。
3. 确认应用的名称和提供方，然后点击「使えるようにする」（启用）。在此之前无法使用工具。如果有不认识的应用，请取消它的连接。

第 3 步是为了防止冒充你的应用修改你的作品。

## 请求示例

> 在 Gamseed 上找一款三分钟左右能玩完的解谜游戏。

> 做一个 30 秒就能玩完的躲避游戏，并发布到 Gamseed。

> 把这个 HTML 游戏上传到 Gamseed，并给我试玩链接。

> 刚才那个游戏的第 2 关太难了，请修改后重新上传。

> 先把“Tap Counter”设为非公开。

如果只想了解 SDK 的用法，可以查看小示例 [examples/tap-counter](examples/tap-counter/index.html)。

## 上传前检查

在上传之前，找出会导致自动检查不通过的写法（忘记加载 SDK、引用外部文件、文件名错误等）。需要 Node 18 或更高版本，不会发送任何内容。使用 Claude Code 插件时，AI 会替你运行。检查结果以日语显示。

```
node skills/publish-game/scripts/check-game.mjs path/to/game
```

## 能做什么、不能做什么

| 可以请 AI 做的事 | 在 Gamseed 开发者页面中做的事 |
|---|---|
| 查找并游玩已公开的游戏 | 保留游玩存档（在浏览器中游玩） |
| 创建作品，上传并发布游戏 | 替换已公开作品的构建版本（需要验证器应用的 6 位验证码） |
| 上传包含图片和声音的游戏，以及 Unity、Godot 的 Web 导出（仅限可使用命令行和 Node 的环境） | 查看自动检查未通过的原因 |
| 添加图片和预告片 | 修改非公开作品的内容 |
| 填写商店文字、AI 使用声明、年龄分级，以及是否只用点按就能玩 | 创建工作室，取消连接 |
| 把已公开的作品设为非公开，或把自己设为非公开的作品重新公开（仅限所有者和管理员） | 启用 Claude 以外的应用 |

**构建版本一旦确认提交，通过自动检查后就会直接公开。** 我们已指示 AI 在确认提交、设为非公开、重新公开之前先征求你的同意，但不能保证每次都会询问。被运营方停止的作品无法重新公开。

## 取消连接

可以在[开发者页面](https://gamseed.store/studio)的「Claude との接続」（连接管理）中取消。仅退出 Gamseed 登录并不会断开连接。

## 遇到问题时

常见原因和解决方法请查看[问题排查列表](skills/publish-game/references/troubleshooting.md)（日语）。

如果仍未解决，请在 [Issues](https://github.com/kiika848/gamseed-mcp/issues) 中说明，并写明你使用的应用名称。请不要填写令牌、验证码或邮箱地址。

## 条款与许可证

- 你上传的作品适用 Gamseed 的[使用条款](https://gamseed.store/terms)、[投稿指南](https://gamseed.store/guidelines)和[隐私政策](https://gamseed.store/privacy)。
- 本仓库的内容采用 [MIT 许可证](LICENSE)。不包含 Gamseed 服务本身。
