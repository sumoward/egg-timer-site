import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

test('the Pages build includes and links the privacy and support pages', () => {
  execFileSync(process.execPath, [fileURLToPath(new URL('../scripts/build.mjs', import.meta.url))]);
  const read = name => readFileSync(new URL(`../dist/${name}`, import.meta.url), 'utf8');
  const home = read('index.html');
  assert.match(home, /href="privacy\.html">Privacy<\/a>/);
  assert.match(home, /href="support\.html">Support<\/a>/);
  assert.match(read('privacy.html'), /<h1>Privacy policy<\/h1>/);
  const support = read('support.html');
  assert.match(support, /<h1>Support<\/h1>/);
  assert.equal(new Set(support.match(/https:\/\/github\.com\/sumoward\/egg-timer-[a-z]+\/issues/g)).size, 14);
});
