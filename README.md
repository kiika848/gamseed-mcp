# gamseed-mcp

[English](README.en.md)

Claude に頼んで作った HTML ゲームを、そのまま [Gamseed](https://gamseed.store) の下書きに載せて、ブラウザで遊んで確かめられます。
Gamseed は、ゲームのアイデアを遊べる形で共有できる場所です。

このリポジトリには、Claude Code のプラグイン（MCP の接続先とスキル）と、見本のゲームが入っています。

## 始める前に要るもの

> **いまは招待制ベータです。** 参加コードがないと、スタジオを作れず、ゲームを載せられません。

1. **参加コード**：https://gamseed.store/beta から申し込みます。
2. **スタジオ**：届いた参加コードを使い、https://gamseed.store/studio で作ります。
3. **認証アプリ**：スタジオの操作には、6桁のコードによる二段階認証が要ります。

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

## claude.ai でつなぐ

1. 設定の「コネクタ」で、カスタムコネクタを追加します。
2. URL に `https://api.gamseed.store/mcp` を入れます。
3. 「接続」を押し、Gamseed にログインし、認証アプリのコードを求められたら入れて、「許可する」を押します。

## 頼み方

> 30秒で終わる、避けるだけのゲームを作って、Gamseed の下書きに載せて。

> このフォルダの HTML ゲームを Gamseed に載せて、テストプレイのリンクをちょうだい。

> さっきの下書き、2面が難しすぎたから直して上げ直して。

すぐ試したいときは、見本の [examples/tap-counter](examples/tap-counter/index.html) を載せるように頼んでください。

## できること・できないこと

| できること | Gamseed の開発者画面で行うこと |
|---|---|
| 作品の下書きを作る | 画像とトレーラーを入れる |
| HTML・CSS・JavaScript などの文字のファイルを送る | 画像や音のファイル、Unity・Godot のビルドを上げる |
| テストプレイのリンクを出す | 近日公開にする・審査に出す |
| ストアの文章、AI の使用の申告、年齢区分の質問票を埋める | 公開中の作品を変える |

Claude が勝手に作品を公開することはありません。

## 接続を取り消す

Gamseed の[開発者画面](https://gamseed.store/studio)の「Claude との接続」から取り消せます。Gamseed からログアウトしただけでは、接続は切れません。

## 困ったとき

このリポジトリの [Issues](https://github.com/kousindjango/gamseed-mcp/issues) に書いてください。参加コード・トークン・メールアドレスは書かないでください。

## 規約とライセンス

- 載せる作品には、Gamseed の[利用規約](https://gamseed.store/terms)・[投稿のガイドライン](https://gamseed.store/guidelines)・[プライバシーポリシー](https://gamseed.store/privacy)が適用されます。
- このリポジトリの中身は [MIT ライセンス](LICENSE)です。Gamseed のサービスそのものは含みません。
