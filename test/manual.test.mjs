import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();

function read(rel) {
  return readFileSync(join(root, rel), 'utf8');
}

function exists(rel) {
  try {
    statSync(join(root, rel));
    return true;
  } catch {
    return false;
  }
}

test('required project files exist', (t) => {
  const files = [
    'idea.md', 'README.md', 'LICENSE', 'package.json', 'STATUS.md',
    'docs/install.md', 'docs/models.md', 'docs/chat.md', 'docs/quick-reference.md',
    'site/index.html', 'site/install.html', 'site/models.html', 'site/chat.html',
    'site/quick-reference.html', 'site/style.css',
  ];
  for (const file of files) {
    assert.ok(exists(file), `missing file: ${file}`);
  }
});

test('README has a Usage section with copy-paste commands', (t) => {
  const readme = read('README.md');
  assert.ok(/^## Usage/m.test(readme), 'README missing ## Usage section');
  assert.ok(readme.includes('```'), 'README missing code blocks for copy-paste commands');
  assert.ok(readme.includes('ollama --version'), 'README missing ollama --version command');
  assert.ok(readme.includes('ollama pull'), 'README missing ollama pull command');
  assert.ok(readme.includes('ollama run'), 'README missing ollama run command');
});

test('README credits Asdale Dynamics, LLC', (t) => {
  const readme = read('README.md');
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README does not credit Asdale Dynamics, LLC');
});

test('LICENSE has exact copyright line', (t) => {
  const license = read('LICENSE');
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE missing exact copyright line');
});

test('LICENSE is MIT', (t) => {
  const license = read('LICENSE');
  assert.ok(license.includes('MIT License'), 'LICENSE not identified as MIT');
});

test('docs exist and total 3000+ words across 3+ docs', (t) => {
  const docs = readdirSync(join(root, 'docs')).filter((f) => f.endsWith('.md'));
  assert.ok(docs.length >= 3, `expected 3+ docs, found ${docs.length}`);
  let total = 0;
  for (const doc of docs) {
    const text = read(`docs/${doc}`);
    const words = text.split(/\s+/).filter((w) => w.length > 0);
    total += words.length;
  }
  assert.ok(total >= 3000, `docs have ${total} words, need 3000+`);
});

test('HTML site pages have working local links', (t) => {
  const pages = readdirSync(join(root, 'site')).filter((f) => f.endsWith('.html'));
  const localFiles = new Set(readdirSync(join(root, 'site')));
  for (const page of pages) {
    const html = read(`site/${page}`);
    const links = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    for (const link of links) {
      if (link.startsWith('http') || link.startsWith('#') || link.startsWith('../LICENSE')) continue;
      const file = link.replace(/^\.\//, '');
      assert.ok(localFiles.has(file), `broken local link in ${page}: ${link}`);
    }
  }
});

test('no stubs, TODOs, or placeholder content', (t) => {
  const checks = [];
  const walk = (dir) => {
    for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(md|html|js|mjs|json)$/.test(entry.name)) checks.push(full);
    }
  };
  walk('.');
  const junk = /TODO|FIXME|placeholder|lorem ipsum|XXX|stub/i;
  for (const file of checks) {
    if (file === 'package.json' || file === 'idea.md' || file.startsWith('test/')) continue;
    const text = read(file);
    assert.ok(!junk.test(text), `placeholder content found in ${file}`);
  }
});
