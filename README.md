# Gamseed MCP

日本語 | [English](README.en.md) | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | [Español](README.es.md)

AI チャットの中でブラウザゲームを**探して遊び**、自分でも**作って公開**できます。どちらも、この1つのプラグインに入っています。
[Gamseed](https://gamseed.store) は、ゲームのアイデアを遊べる形で共有できる場所です。

Claude のほか、MCP（AI アプリに道具をつなぐ共通の仕組み）に対応した LLM アプリから使えます。このリポジトリには、接続の設定、Claude のプラグイン、改造して使えるゲームのひな形が入っています。

## すぐ遊ぶ

登録もログインも要りません。使っている AI アプリ（Claude、ChatGPT、Codex、Cursor など）に、次の1行を貼ります。

```
https://gamseed.store/agent-setup/prompt.md を読んで、その手順どおりに進めて、Gamseed のゲームを遊べるようにして。
```

AI が[手順書](https://gamseed.store/agent-setup/prompt.md)を読み、つなぐところから案内します。つながったら、こう頼みます。

> Gamseed で、短く遊べるゲームを探して。

会話の中に画面を出せるアプリでは、そのまま遊べます。画面が出ないアプリや、会話の中で動かない作品では、ブラウザで遊ぶリンクが返ります。会話の中のセーブは残りません。ほかのアプリは[つなぎ方](#つなぎ方)を見てください。

## 3ステップで最初の1本

1. **準備する**（最初の1回だけ）：[開発者画面](https://gamseed.store/studio)でログインし、利用規約に同意して、最初の作品を作ります。参加コードは要りません。認証アプリの登録は、最初の作品が公開されたあとに求められます。
2. **つなぐ**：使っている AI アプリに Gamseed を追加します（[つなぎ方](#つなぎ方)）。
3. **頼む**：次の一言を送ります。

   > Gamseed に載せる、最初のゲームを作って。

準備が終わる前でも、ゲーム作りは始められます。

## ゲームのひな形

どれも1ファイルで、スマホのタップだけで遊べます。セーブと、日本語・英語の切り替えも入っています。ダウンロードしてブラウザで開けば、そのまま遊べます。AI にファイルを渡して「これを改造して」と頼んでください。

| ひな形 | どんなゲームか |
|---|---|
| [よける](templates/dodge/index.html) | 指で動かして、30秒逃げきる |
| [止める](templates/timing/index.html) | 動く針を、緑の所でぴたっと止める |
| [解く](templates/puzzle/index.html) | 押すと隣も切り替わる明かりを、全部消す |

## つなぎ方

次の1行を貼ると、AI がつなぐところから案内します。

```
https://gamseed.store/agent-setup/prompt.md を読んで、その手順どおりに進めて、私のゲームを Gamseed に載せられるようにして。
```

自分で設定するときは、次の値を使います。どのアプリでも、追加する値は同じです。使うほうだけでも、両方でも追加できます。

| 項目 | 遊ぶ | 作って載せる |
|---|---|---|
| 名前 | `gamseed-play` | `gamseed` |
| 種類 | リモートの MCP サーバー（Streamable HTTP） | リモートの MCP サーバー（Streamable HTTP） |
| URL | `https://api.gamseed.store/mcp/play` | `https://api.gamseed.store/mcp` |
| 認証 | なし | OAuth（ブラウザで Gamseed にログイン） |

`gamseed` をつなぐと、ブラウザが開きます。Gamseed にログインし、認証アプリのコードを求められたら入れて、「許可する」を押します。**自分で接続を始めたときだけ許可してください。** 人から届いたリンクでこの画面が開いたときは、閉じてください。

### Claude Code

次の文をそのまま貼ると、Claude がプラグインを入れます。遊ぶ・作るの両方の接続と、スキル・ひな形・投稿前チェックが一緒に入ります。

```
次の2つを順に実行して、Gamseed のプラグインを入れて。
claude plugin marketplace add kiika848/gamseed-mcp
claude plugin install gamseed@gamseed
```

そのあと Claude Code を開き直します。遊ぶだけなら、これで使えます。作って載せるときは、`/mcp` を開き、`gamseed` を選んでログインします。

### claude.ai

次の URL をコピーし、claude.ai にログインしたパソコンのブラウザの**アドレス欄に貼って**開きます。名前と URL の入った追加画面が出るので、確かめて「追加」を押してください。リンクとして押すと、名前と URL が消えることがあります。

遊ぶ：

```
https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Gamseed%20Play&connectorUrl=https%3A%2F%2Fapi.gamseed.store%2Fmcp%2Fplay
```

作って載せる（追加したあと「接続」を押してログインします）：

```
https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Gamseed&connectorUrl=https%3A%2F%2Fapi.gamseed.store%2Fmcp
```

追加画面が開かないときや、名前と URL が空のときは、[コネクタの画面](https://claude.ai/customize/connectors)で「追加」→「カスタムコネクタを追加」を選び、上の表の名前と URL を入れます。

Free プランで追加できるカスタムコネクタは1つです。スキルやひな形も使うときは、[プラグインのページ](https://claude.ai/customize/plugins)で、このリポジトリをマーケットプレイスとして追加します。

### そのほかの LLM アプリ

リモートの MCP サーバーを追加できるアプリなら、つなげます。アプリやプランによっては、追加できないことがあります。

1. アプリの設定で、上の表の値を使って MCP サーバー（コネクタ）を追加します。画面の名前はアプリごとに違うので、分からなければその AI に「MCP サーバーの追加のしかたを教えて」と聞いてください。
2. 遊ぶだけなら、これで終わりです。作って載せるときは、[開発者画面](https://gamseed.store/studio)の「Claude との接続」を開きます。Claude 以外のアプリも、ここに出ます。
3. アプリの名前と提供元を確かめて、「使えるようにする」を押します。押すまでは、道具を使えません。心当たりのないアプリは、取り消してください。

3 は、あなたのふりをしたアプリに作品を変えられないようにするためです。

## 頼み方

> Gamseed で、3分くらいで遊べるパズルを探して。

> 30秒で終わる、避けるだけのゲームを作って、Gamseed に公開して。

> この HTML ゲームを Gamseed に載せて、テストプレイのリンクをちょうだい。

> さっきのゲーム、2面が難しすぎたから直して上げ直して。

> 「タップカウンター」をいったん非公開にして。

SDK の使い方だけを見たいときは、小さな見本 [examples/tap-counter](examples/tap-counter/index.html) があります。

## 投稿前チェック

自動チェックに落ちる書き方（SDK の読み忘れ、外のファイル、名前の間違いなど）を、上げる前に見つけます。Node 18 以上で動き、何も送りません。Claude Code のプラグインでは、AI がこれを使います。

```
node skills/publish-game/scripts/check-game.mjs path/to/game
```

## できること・できないこと

| AI に頼めること | Gamseed の開発者画面で行うこと |
|---|---|
| 公開中のゲームを探して遊ぶ | 遊んだセーブを残す（ブラウザで遊びます） |
| 作品を作り、ゲームを上げて公開する | 公開中の作品のビルドを入れ替える（認証アプリの6桁が要ります） |
| 画像や音を含むゲーム、Unity・Godot の Web 書き出しを上げる（シェルと Node が使える環境だけ） | 自動チェックで不合格になった理由を見る |
| 画像とトレーラーを入れる | 非公開の作品の中身を直す |
| ストアの文章、AI の使用の申告、年齢区分、タップだけで遊べるかの申告を入れる | スタジオを作る、接続を取り消す |
| 公開中の作品を非公開にする、自分たちで非公開にした作品を公開に戻す（オーナーと管理者だけ） | Claude 以外のアプリを使えるようにする |

**ビルドを確定すると、自動チェックを通りしだい、そのまま公開されます。** AI には、確定・非公開・公開に戻す操作の前にあなたに確かめるよう案内していますが、確認が必ず出るとは限りません。運営が止めた作品は、公開に戻せません。

## 接続を取り消す

[開発者画面](https://gamseed.store/studio)の「Claude との接続」から取り消せます。Gamseed からログアウトしただけでは、接続は切れません。

## 困ったとき

よくある原因と直し方は、[困ったときの一覧](skills/publish-game/references/troubleshooting.md)にあります。

それでも直らないときは、[Issues](https://github.com/kiika848/gamseed-mcp/issues) に、使っているアプリの名前と一緒に書いてください。トークン・確認コード・メールアドレスは書かないでください。

## 規約とライセンス

- 載せる作品には、Gamseed の[利用規約](https://gamseed.store/terms)・[投稿のガイドライン](https://gamseed.store/guidelines)・[プライバシーポリシー](https://gamseed.store/privacy)が適用されます。
- このリポジトリの中身は [MIT ライセンス](LICENSE)です。Gamseed のサービスそのものは含みません。
