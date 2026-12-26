# Gamseed MCP

[日本語](README.md) | [English](README.en.md) | 简体中文 | [한국어](README.ko.md) | [Español](README.es.md)

只需对话，就能把用 AI 制作的浏览器游戏发布到 [Gamseed](https://gamseed.store)。
Gamseed 是一个以可玩的形式分享游戏创意的地方。

除 Claude 之外，支持 MCP（把工具连接到 AI 应用的通用方式）的其他 LLM 应用也可以使用。本仓库包含连接设置、Claude Code 插件，以及可以改造的游戏模板。

## 三步完成第一款游戏

1. **准备**（仅第一次）：登录[开发者页面](https://gamseed.store/studio)，设置两步验证，并在那里创建你的第一个作品。需要手机验证器应用（例如 Google Authenticator）。不需要邀请码。开发者页面目前只有日语。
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

在任何应用中，填写的值都相同。

| 项目 | 值 |
|---|---|
| 名称 | `gamseed` |
| 类型 | 远程 MCP 服务器（Streamable HTTP） |
| URL | `https://api.gamseed.store/mcp` |
| 认证 | OAuth（在浏览器中登录 Gamseed） |

浏览器打开后，登录 Gamseed；如果要求输入验证器应用的验证码，请输入，然后点击「許可する」（允许）。**只有在你自己发起连接时才点击允许。** 如果是别人发来的链接打开了这个页面，请直接关闭。

### Claude Code

在 Claude Code 中依次执行。技能、模板和上传前检查会一并安装。

```
/plugin marketplace add kiika848/gamseed-mcp
```

```
/plugin install gamseed@gamseed
```

然后打开 `/mcp`，选择 `gamseed` 并登录。

也可以不使用插件，只连接 MCP（在终端中执行）。

```
claude mcp add --transport http gamseed https://api.gamseed.store/mcp
```

### claude.ai

在设置的“连接器”中添加自定义连接器，填入上面的 URL，然后点击“连接”。

### 其他 LLM 应用

只要应用能够以 OAuth 方式添加远程 MCP 服务器，就可以连接。部分应用或套餐可能不支持添加。

1. 在应用的设置中，用上表的值添加 MCP 服务器（连接器）。各应用的菜单名称不同，如果不清楚，可以直接问那个 AI：“怎样在这个应用中添加 MCP 服务器？”
2. 打开[开发者页面](https://gamseed.store/studio)中的「Claude との接続」（连接管理）。Claude 以外的应用也会显示在这里。
3. 确认应用的名称和提供方，然后点击「使えるようにする」（启用）。在此之前无法使用工具。如果有不认识的应用，请取消它的连接。

第 3 步是为了防止冒充你的应用修改你的作品。

## 请求示例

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
