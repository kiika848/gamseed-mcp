#!/usr/bin/env node
// 投稿前チェック：Gamseed の自動チェックに落ちる・公開後に黙って壊れる書き方を、上げる前に見つける。
// 使い方：node check-game.mjs <ゲームのフォルダ>   （Node 18 以上。何も送らず、何も書き換えない）
// 終了コード：0＝直す所なし（注意だけのときも 0）、1＝直す所あり、2＝調べられなかった
import { lstatSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const SDK = '/sdk/playfirst-bridge.js';
const SAFE = /^[A-Za-z0-9._-]+$/;

function walk(dir, rel = '') {
  return readdirSync(join(dir, rel)).flatMap((name) => {
    const path = rel ? `${rel}/${name}` : name;
    const st = lstatSync(join(dir, path));
    if (st.isSymbolicLink()) return [{ path, link: true }];
    if (st.isDirectory()) return name === 'node_modules' || name === '.git' ? [{ path, folder: true }] : walk(dir, path);
    return [{ path, size: st.size }];
  });
}
/** コメントに書いた見本を、本物と間違えない */
/** 行まるごとのコメントだけを除く（行の途中の // は、URL と見分けにくいので触らない） */
const withoutLineComments = (s) => s.replace(/^[ \t]*\/\/.*$/gm, '');
const withoutHtmlComments = (s) => s.replace(/<!--[\s\S]*?(-->|$)/g, '');

export function checkGame(dir) {
  const errors = [], warnings = [];
  const files = walk(dir);
  const names = new Set(files.map((f) => f.path));
  const engine = files.some((f) => /\.(pck|unityweb|wasm)(\.br|\.gz)?$/.test(f.path)); // Unity・Godot は書き出しの JavaScript が大きいので、中身の検査はしない

  for (const f of files) {
    if (f.folder) errors.push(`${f.path}：遊ぶのに要らないフォルダです。遊ぶのに要るファイルだけのフォルダを指定してください`);
    else if (f.link) errors.push(`${f.path}：リンクは送れません。本物のファイルに置き換えてください`);
    else if (/(^|\/)(\.env[^/]*|[^/]*\.(pem|key))$/.test(f.path)) errors.push(`${f.path}：鍵のファイルかもしれません。フォルダから外してください`);
    else if (!f.path.split('/').every((s) => SAFE.test(s))) errors.push(`${f.path}：名前に使えるのは英数字と . _ - だけです`);
  }
  if (!names.has('index.html')) {
    errors.push('index.html がありません。フォルダのすぐ下に置いてください');
    return { errors, warnings };
  }

  const read = (p) => readFileSync(join(dir, p), 'utf8');
  const html = withoutHtmlComments(read('index.html'));
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
  const srcs = scripts.map((m) => /\ssrc\s*=\s*["']?([^"'\s>]+)/i.exec(m[1])?.[1]).filter(Boolean);
  if (!srcs.includes(SDK)) errors.push(`index.html に SDK の読み込みがありません。ゲームのスクリプトより前に <script src="${SDK}"></script> を足してください`);

  if (!engine) {
    const code = [
      { path: 'index.html', text: scripts.map((m) => m[2]).join('\n') },
      ...files.filter((f) => /\.m?js$/.test(f.path)).map((f) => ({ path: f.path, text: read(f.path) })),
    ].map((c) => ({ ...c, text: withoutLineComments(c.text) }));
    // sdk.init() のように別の名前で呼ぶ書き方もあるので、「SDK の名前」と「init の呼び出し」が両方あるかで見る
    const all = code.map((c) => c.text).join('\n');
    if (!/\bPlayfirst\b/.test(all) || !/\binit\s*\(/.test(all)) errors.push('SDK の init() を呼んでいません。起動したらまず await Playfirst.init() を呼んでください（呼ばないと自動チェックに通りません）');
    for (const { path, text } of code) {
      if (/\b(fetch|importScripts|import)\s*\(\s*["'`]https?:|\bfrom\s*["']https?:|new\s+(WebSocket|EventSource)\s*\(/.test(text)) warnings.push(`${path}：外への通信があるようです。ふつうは止められます。ファイルをフォルダに入れるか、通信をやめてください`);
      if (/\b(eval|new\s+Function)\s*\(/.test(text)) warnings.push(`${path}：eval・new Function は止められ、その部分が動きません`);
      if (/\blocalStorage\b/.test(text)) warnings.push(`${path}：localStorage は消えることがあります。残したいデータは Playfirst.save に置いてください`);
      if (/\bwindow\.open\s*\(/.test(text)) warnings.push(`${path}：ゲームから別のタブは開けません。見せたい URL は文字で出してください`);
      if (/(^|[^\w$.])(alert|confirm|prompt)\s*\(/.test(text)) warnings.push(`${path}：alert・confirm・prompt は表示されません。ゲームの画面の中で聞いてください`);
    }
    if (!/<meta\b[^>]*name\s*=\s*["']?viewport/i.test(html)) warnings.push('index.html に viewport がないので、スマホで小さく表示されます。<meta name="viewport" content="width=device-width, initial-scale=1"> を足してください');
  }

  for (const m of html.matchAll(/<(script|link|img|audio|video|source|iframe)\b[^>]*?\s(?:src|href)\s*=\s*["']?([^"'\s>]+)/gi)) {
    const url = m[2];
    if (url === SDK || /^(data|blob|#|javascript|about):?/i.test(url)) continue;
    if (/^(https?:)?\/\//i.test(url)) errors.push(`index.html：外のファイル（${url}）は読めません。ダウンロードしてフォルダに入れてください`);
    else if (url.startsWith('/')) errors.push(`index.html：${url} は先頭の / を取り、相対パスにしてください`);
    else {
      const p = posix.normalize(url.split(/[?#]/)[0]);
      if (!names.has(p)) errors.push(`index.html：${url} が見つかりません（大文字と小文字も区別します）`);
    }
  }
  return { errors: [...new Set(errors)], warnings: [...new Set(warnings)] };
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2];
  if (!dir) {
    console.error('使い方：node check-game.mjs <ゲームのフォルダ>');
    process.exit(2);
  }
  try {
    const { errors, warnings } = checkGame(dir);
    for (const e of errors) console.log(`✗ 直す：${e}`);
    for (const w of warnings) console.log(`△ 注意：${w}`);
    console.log(errors.length ? `\n直す所が ${errors.length} 件あります。直してから、もう一度確かめてください。` : '\n✓ 直す所は見つかりませんでした。次は、実際に遊んで確かめてください。');
    process.exitCode = errors.length ? 1 : 0;
  } catch (e) {
    console.error(`調べられませんでした：${e.message}`);
    process.exitCode = 2;
  }
}
