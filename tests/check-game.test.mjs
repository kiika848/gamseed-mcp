import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { checkGame } from '../skills/publish-game/scripts/check-game.mjs';

const root = join(import.meta.dirname, '..');
const GOOD = '<meta name="viewport" content="width=device-width"><script src="/sdk/playfirst-bridge.js"></script><script>Playfirst.init()</script>';
function check(files) {
  const dir = mkdtempSync(join(tmpdir(), 'gamseed-'));
  try {
    for (const [p, s] of Object.entries(files)) {
      mkdirSync(dirname(join(dir, p)), { recursive: true });
      writeFileSync(join(dir, p), s);
    }
    return checkGame(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
const has = (list, word) => assert.ok(list.some((x) => x.includes(word)), `「${word}」がない：${JSON.stringify(list)}`);

const templates = readdirSync(join(root, 'templates')).map((n) => `templates/${n}`);
for (const dir of [...templates, 'examples/tap-counter']) {
  test(`${dir} は、直す所も注意もない`, () => assert.deepEqual(checkGame(join(root, dir)), { errors: [], warnings: [] }));
}

test('ひな形はどれも、外に頼らず1ファイルで、改造する所がまとまっている', () => {
  assert.equal(templates.length, 3);
  for (const t of templates) {
    assert.deepEqual(readdirSync(join(root, t)), ['index.html']);
    const html = readFileSync(join(root, t, 'index.html'), 'utf8');
    assert.match(html, /const GAME = \{/);
    const [, script] = html.match(/<script>([\s\S]*)<\/script>/);
    runInNewContext(`(async function(){${script}})`, {}); // 構文が正しい
  }
});

test('正しいゲームは通る。Unity・Godot の書き出しは、中の JavaScript を調べない', () => {
  assert.deepEqual(check({ 'index.html': GOOD }), { errors: [], warnings: [] });
  assert.deepEqual(check({ 'index.html': '<script src="/sdk/playfirst-bridge.js"></script><script src="g.js"></script>', 'g.js': 'eval("")', 'g.wasm': '' }), { errors: [], warnings: [] });
});

test('自動チェックに落ちるものを見つける', () => {
  has(check({ 'a.html': '' }).errors, 'index.html がありません');
  has(check({ 'index.html': '<script>Playfirst.init()</script>' }).errors, 'SDK の読み込み');
  has(check({ 'index.html': '<!--' + GOOD + '-->' }).errors, 'SDK の読み込み');
  has(check({ 'index.html': '<script src="/sdk/playfirst-bridge.js"></script>' }).errors, 'init()');
  has(check({ 'index.html': GOOD + '<script src="https://cdn.example/three.js"></script>' }).errors, '外のファイル');
  has(check({ 'index.html': GOOD + '<img src="Cat.png">', 'cat.png': '' }).errors, 'Cat.png が見つかりません');
  has(check({ 'index.html': GOOD + '<img src="/cat.png">', 'cat.png': '' }).errors, '先頭の /');
  has(check({ 'index.html': GOOD, '画像.png': '' }).errors, '英数字');
  has(check({ 'index.html': GOOD, '.env': 'X=1' }).errors, '鍵');
  has(check({ 'index.html': GOOD, 'node_modules/a/i.js': '' }).errors, '要らないフォルダ');
});

test('公開後に黙って壊れるものを知らせる', () => {
  const js = (code) => check({ 'index.html': GOOD + '<script src="g.js"></script>', 'g.js': code }).warnings;
  has(js('localStorage.setItem("a",1)'), 'localStorage');
  has(js('if (confirm("?")) x()'), 'confirm');
  has(js('window.open("x")'), '別のタブ');
  has(js('new Function("a")'), 'eval');
  has(js('fetch("https://api.example/x")'), '外への通信');
  assert.deepEqual(js('fetch("levels.json"); game.confirm(1); const myalert = 1;\n  // confirm() は出ない'), []);
});

test('スキルが指すファイルは、すべてある', () => {
  for (const s of readdirSync(join(root, 'skills'))) {
    const text = readFileSync(join(root, 'skills', s, 'SKILL.md'), 'utf8');
    assert.match(text, new RegExp(`^---\\nname: ${s}\\ndescription: .+\\n---\\n`));
    for (const [, p] of text.matchAll(/`((?:\.\.\/|scripts\/|references\/)[^`\s]+\.(?:html|mjs|md))`/g)) readFileSync(join(root, 'skills', s, p));
  }
});
