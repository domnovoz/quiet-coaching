import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const read = file => JSON.parse(readFileSync(file, 'utf8'));
const pkg = read('package.json');
const marketplace = read('.claude-plugin/marketplace.json').plugins[0];
const claude = read('plugin/.claude-plugin/plugin.json');
const chat = read('chatgpt/plugin.json');
const compat = read('chatgpt/.codex-plugin/plugin.json');
const listing = chat.extensions['com.openai'];
for (const item of [marketplace, claude, chat, compat]) assert.equal(item.version, pkg.version);
assert.equal(claude.description, marketplace.description);
assert.equal(claude.name, marketplace.name);
assert.equal(compat.name, chat.name);
assert.deepEqual(compat.interface, { ...listing.interface, capabilities: [] });
assert.deepEqual(compat.extensions['com.openai'].review, listing.review);
assert.deepEqual(compat.extensions['com.openai'].publication, listing.publication);
assert.equal(listing.interface.websiteURL, claude.homepage);
assert.ok(listing.interface.shortDescription.length <= 30 && listing.interface.longDescription.length <= 4000);
assert.ok(listing.interface.defaultPrompt.every(prompt => prompt.length <= 128));
for (const manifest of [chat, compat]) {
  assert.equal(manifest.apps, undefined);
  assert.equal(manifest.extensions['com.openai'].apps, undefined);
}
for (const file of ['plugin/.mcp.json', 'chatgpt/mcp.json']) {
  const servers = Object.values(read(file).mcpServers);
  assert.equal(servers.length, 1);
  assert.equal(servers[0].url, 'https://mcp.dominiknovozamsky.com/mcp');
}
const skill = 'quiet-coaching/SKILL.md';
const files = ['plugin.json','.codex-plugin/plugin.json','mcp.json','assets/icon-light.png','assets/icon-dark.png','skills/' + skill];
for (const [archive, expected] of [['quiet-coaching-chatgpt',files],['quiet-coaching',[skill]]]) {
  const file = 'dist/' + archive + '.zip';
  const names = execFileSync('unzip',['-Z1',file],{encoding:'utf8'}).trim().split('\n').filter(n => !n.endsWith('/'));
  assert.deepEqual(names.sort(),expected.sort());
  for (const name of names) {
    const source = name.endsWith(skill) ? 'plugin/skills/' + skill : 'chatgpt/' + name;
    assert.deepEqual(execFileSync('unzip',['-p',file,name]),readFileSync(source));
  }
}
console.log('Verified both archives, service URLs, versions, listing and skill parity.');
