import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';

test('a Markdown post reaches every blog surface without a custom cover', t => {
  // Keep the fixture outside src and _site, even if a dev server is running.
  const dir = mkdtempSync(resolve('.blog-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const path of ['src', 'eleventy.config.js']) {
    cpSync(path, join(dir, path), { recursive: true });
  }
  const url = '/essays/publishing-check/';
  writeFileSync(join(dir, 'src/posts/publishing-check.md'), `---
title: "Publishing & reading"
date: 2099-01-02
category: Integration
excerpt: "Test the publication workflow."
readTime: "1 min read"
layout: post.njk
permalink: /essays/{{ page.fileSlug }}/
---
A **searchable phrase** in the article.
`);
  execFileSync(process.execPath, [resolve('node_modules/@11ty/eleventy/cmd.cjs')], { cwd: dir });
  const read = path => readFileSync(join(dir, '_site', path), 'utf8');
  const home = read('index.html');
  assert.equal(home.match(/data-note="([^"]+)"/)[1], url);
  assert.ok(home.includes('src="/assets/cat-0.webp"'));
  for (const path of ['blog/index.html', 'reading-list/index.html', 'essays/publishing-check/index.html']) {
    assert.ok(read(path).includes('data-save="' + url + '"'), path);
  }
  assert.ok(read('blog/index.html').includes('data-filter="Integration"'));
  assert.ok(read('essays/publishing-check/index.html').includes('<strong>searchable phrase</strong>'));
  assert.ok(read('sitemap.xml').includes(url));
  assert.ok(read('feed.xml').split('<entry>')[1].includes(url));
  const entry = JSON.parse(read('search-index.json')).find(item => item.url === url);
  assert.match(entry.text, /searchable phrase/);
});
