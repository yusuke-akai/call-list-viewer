# 架電リストの見る画面

スプレッドシートの調査結果を読んで、架電先を点数順に出す画面。

## はじめに

1. このフォルダを自分のPCに置く（`git clone`）。
2. `config.example.js` を `config.js` という名前でコピーする。
3. `config.js` に、受け取ったURLと合言葉を入れる。
4. `index.html` をブラウザで開く。

## 直したい時

このフォルダをAI（Claude Code や Codex）で開いて、直したい内容を伝える。AIは `AGENTS.md` を読んでから作業する。

- 順位の付け方を変える → `scoring.js`
- 見た目や操作を変える → `index.html`

## 注意

`config.js` は人に送らない。GitHub にも上がらない設定になっている。
