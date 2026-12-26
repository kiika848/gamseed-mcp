import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const root = join(import.meta.dirname, '..');
const names = readdirSync(root).filter((n) => /^README(\.[\w-]+)?\.md$/.test(n));
const read = (n) => readFileSync(join(root, n), 'utf8');
const all = (s, re) => [...s.matchAll(re)].map((m) => m[1]);
const links = (s) => all(s, /\]\(([^)\s]+)\)/g);
/** 言語が違っても同じはずのもの：見出しの段・コマンド・接続の値・リンク・表の行数・頼み方の数 */
const shape = (s) => ({
  headings: all(s, /^(#+) /gm),
  // 貼り付け用の文は言語ごとに違ってよい。その下のコマンドは同じ
  code: all(s, /```\n([\s\S]*?)```/g).map((c) => c.split('\n').map((l) => (/^(claude|node|\/plugin) |^https:\S+$|^$/.test(l) ? l : '（文）'))),
  inline: all(s.replace(/```[\s\S]*?```/g, ''), /`([^`\n]+)`/g),
  links: links(s).filter((l) => !/^(#|README)/.test(l)).sort(),
  rows: s.match(/^\|/gm).length,
  asks: s.match(/^\s*> /gm).length,
});
/** GitHub が見出しから作る #リンク */
const slug = (h) => h.toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, '').trim().replace(/\s/g, '-');

test('README は5つの言語にある', () => {
  assert.deepEqual(names.sort(), ['README.en.md', 'README.es.md', 'README.ko.md', 'README.md', 'README.zh-CN.md']);
});
for (const n of names) {
  test(`${n} は、日本語版と中身がそろっていて、リンクが切れていない`, () => {
    const s = read(n);
    assert.deepEqual(shape(s), shape(read('README.md')));
    const anchors = all(s, /^#+ (.+)$/gm).map(slug);
    for (const l of links(s)) {
      if (l.startsWith('#')) assert.ok(anchors.includes(decodeURI(l.slice(1))), l);
      else if (!l.startsWith('https://')) assert.ok(existsSync(join(root, l)), l);
    }
    // 自分以外のすべての言語へ行ける
    assert.deepEqual(links(s).filter((l) => l.startsWith('README')).sort(), names.filter((x) => x !== n).sort());
  });
}
test('接続先は .mcp.json と同じで、空いた古いアカウント名を案内しない（他人に取られると、別のリポジトリにつながる）', () => {
  const servers = JSON.parse(read('.mcp.json')).mcpServers;
  // 遊ぶ・作るの両方が、1つのプラグインに入っている
  assert.deepEqual(Object.keys(servers).sort(), ['gamseed', 'gamseed-play']);
  for (const n of names) {
    // Claude の入力済みの追加画面も、同じ接続先を指す。押すと入力が消えることがあるので、リンクにはしない
    assert.ok(!links(read(n)).some((l) => l.includes('add-custom-connector')), n);
    const added = all(read(n), /^(https:\S+add-custom-connector\S+)$/gm).map((l) => new URL(l).searchParams.get('connectorUrl'));
    assert.deepEqual([...new Set(added)].sort(), Object.values(servers).map((s) => s.url).sort(), n);
    for (const [name, { url }] of Object.entries(servers)) assert.ok(read(n).includes(`\`${url}\``) && read(n).includes(`\`${name}\``), `${n} ${name}`);
  }
  // 貼る1行は、遊ぶ・作るの2つ。URL のあとに空白がないと、続く文字まで URL として開かれることがある
  for (const n of names) assert.equal(all(read(n), /(https:\/\/gamseed\.store\/agent-setup\/prompt\.md) /g).length, 2, n);
  for (const n of [...names, '.claude-plugin/plugin.json', '.claude-plugin/marketplace.json']) assert.ok(!read(n).includes('kousindjango'), n);
});
