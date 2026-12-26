# gamseed-mcp

[English](README.en.md)

Claude に頼んで作った HTML ゲームを、そのまま [Gamseed](https://gamseed.store) に載せて公開できます。
Gamseed は、ゲームのアイデアを遊べる形で共有できる場所です。

このリポジトリには、Claude Code のプラグイン（MCP の接続先とスキル）と、改造して使えるゲームのひな形が入っています。

## 3ステップで最初の1本

1. **準備する**（最初の1回だけ）：https://gamseed.store/studio でログインし、二段階認証を設定して、最初の作品を作ります。スマホの認証アプリ（Google Authenticator など）が要ります。参加コードは要りません。
2. **Claude とつなぐ**：[Claude Code](#claude-code-でつなぐ) か [claude.ai](#claudeai-でつなぐ) からつなぎます。
3. **頼む**：次の一言を送ります。

   > Gamseed に載せる、最初のゲームを作って。

Claude が「よける・止める・解く」の3つから選んでもらい、[ひな形](templates)を改造して、遊んで確かめてから公開まで進めます。準備の前でも、ゲーム作りは始められます。

| ひな形 | どんなゲームか |
|---|---|
| [よける](templates/dodge/index.html) | 指で動かして、30秒逃げきる |
| [止める](templates/timing/index.html) | 動く針を、緑の所でぴたっと止める |
| [解く](templates/puzzle/index.html) | 押すと隣も切り替わる明かりを、全部消す |

どれも1ファイルで、スマホのタップだけで遊べます。保存・日本語と英語の切り替えも入っています。ブラウザで直接開いても遊べます。

## Claude Code でつなぐ

Claude Code の中で、順に実行します。

```
/plugin marketplace add kousindjango/gamseed-mcp
```

```
/plugin install gamseed@gamseed
```

そのあと `/mcp` を開き、`gamseed` を選んでログインします。ブラウザが開くので、Gamseed にログインし、認証アプリのコードを求められたら入れて、「許可する」を押します。

プラグインを使わず、MCP だけをつなぐこともできます（ターミナルで実行）。

```
claude mcp add --transport http gamseed https://api.gamseed.store/mcp
```

この場合、スキル・ひな形・投稿前チェックは入りません。

## claude.ai でつなぐ

1. 設定の「コネクタ」で、カスタムコネクタを追加します。
2. URL に `https://api.gamseed.store/mcp` を入れます。
3. 「接続」を押し、Gamseed にログインし、認証アプリのコードを求められたら入れて、「許可する」を押します。

## 頼み方

> 30秒で終わる、避けるだけのゲームを作って、Gamseed に公開して。

> このフォルダの HTML ゲームを Gamseed に載せて、テストプレイのリンクをちょうだい。

> さっきのゲーム、2面が難しすぎたから直して上げ直して。

> 「タップカウンター」をいったん非公開にして。

SDK の使い方だけを見たいときは、小さな見本 [examples/tap-counter](examples/tap-counter/index.html) があります。

## 投稿前チェック

自動チェックに落ちる書き方（SDK の読み忘れ、外のファイル、名前の間違いなど）を、上げる前に見つけます。Claude が使いますが、自分でも動かせます（Node 18 以上。何も送りません）。

```
node skills/publish-game/scripts/check-game.mjs <ゲームのフォルダ>
```

## できること・できないこと

| できること | Gamseed の開発者画面で行うこと |
|---|---|
| 作品を作り、ゲームを上げて公開する | 公開中の作品のビルドを入れ替える（認証アプリの6桁が要ります） |
| 画像や音を含むゲーム、Unity・Godot の Web 書き出しを上げる（シェルと Node が使える環境だけ） | 自動チェックで不合格になった理由を見る |
| 画像とトレーラーを入れる | 非公開の作品の中身を直す |
| ストアの文章、AI の使用の申告、年齢区分、タップだけで遊べるかの申告を入れる | スタジオを作る、接続を取り消す |
| 公開中の作品を非公開にする、自分たちで非公開にした作品を公開に戻す（オーナーと管理者だけ） | |

**ビルドを確定すると、自動チェックを通りしだい、そのまま公開されます。** Claude には、確定・非公開・公開に戻す操作の前にあなたに確かめるよう案内していますが、確認が必ず出るとは限りません。運営が止めた作品は、公開に戻せません。

## 接続を取り消す

Gamseed の[開発者画面](https://gamseed.store/studio)の「Claude との接続」から取り消せます。Gamseed からログアウトしただけでは、接続は切れません。

## 困ったとき

よくある原因と直し方は、[困ったときの一覧](skills/publish-game/references/troubleshooting.md)にあります。

それでも直らないときは、このリポジトリの [Issues](https://github.com/kousindjango/gamseed-mcp/issues) に書いてください。トークン・確認コード・メールアドレスは書かないでください。

## 規約とライセンス

- 載せる作品には、Gamseed の[利用規約](https://gamseed.store/terms)・[投稿のガイドライン](https://gamseed.store/guidelines)・[プライバシーポリシー](https://gamseed.store/privacy)が適用されます。
- このリポジトリの中身は [MIT ライセンス](LICENSE)です。Gamseed のサービスそのものは含みません。
