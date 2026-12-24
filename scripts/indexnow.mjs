#!/usr/bin/env node
// Tells Bing (and the other IndexNow engines: Yandex, Seznam, Naver) which pages changed,
// so they re-crawl them within hours instead of waiting for the next sitemap visit.
// Run it AFTER the deploy is live: the engines fetch the key file from the live site.
//
//   npm run indexnow -- /insights/my-post/ /tools/vfd/   specific pages (paths or full URLs)
//   npm run indexnow -- --changed                        pages touched by the last commit
//   npm run indexnow -- --changed origin/main~3          pages touched since a commit
//   npm run indexnow -- --all                            every URL in the live sitemap
//
// Only ping pages that really changed: repeated pings for unchanged pages can get ignored.
// The key is public by design (it only proves the site owns these submissions).

import { execSync } from 'node:child_process';

const HOST = 'www.ssccontrol.com';
const SITE = `https://${HOST}`;
const KEY = 'a20ce1b8d46fa086e2c53636578cfc78';
const KEY_URL = `${SITE}/${KEY}.txt`;

const withSlash = (p) => (p.endsWith('/') ? p : `${p}/`);
const toUrl = (p) => (p.startsWith('http') ? p : `${SITE}${withSlash(p.startsWith('/') ? p : `/${p}`)}`);

// Maps a changed source file to the page URL(s) it affects. Shared files (components,
// data/products.js, CSS) touch many pages; for those use explicit paths or --all.
function pagesForFile(f) {
  let m;
  if ((m = f.match(/^content\/insights\/(.+)\.md$/))) return [`/insights/${m[1]}`, '/insights'];
  if ((m = f.match(/^data\/brands\/(.+)\.js$/)) && m[1] !== 'index') return [`/partners/${m[1]}`];
  if ((m = f.match(/^app\/(.*)page\.jsx$/)) && !m[1].includes('[')) return [`/${m[1]}`.replace(/\/$/, '') || '/'];
  return [];
}

async function main() {
  const args = process.argv.slice(2);
  let paths = [];
  if (args[0] === '--all') {
    const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
    paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1].trim());
  } else if (args[0] === '--changed') {
    const range = args[1] ? `${args[1]}..HEAD` : 'HEAD~1..HEAD';
    const files = execSync(`git diff --name-only --diff-filter=AMR ${range}`, { encoding: 'utf8' })
      .split('\n').filter(Boolean);
    paths = files.flatMap(pagesForFile);
  } else {
    paths = args;
  }
  const urls = [...new Set(paths.map(toUrl))].filter((u) => new URL(u).host === HOST);
  if (!urls.length) {
    console.log('No page URLs to submit. Pass paths, --changed or --all.');
    return;
  }

  // The engines reject the submission unless the key file is live.
  const keyRes = await fetch(KEY_URL);
  if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
    console.error(`Key file not live at ${KEY_URL}. Deploy first, then run again.`);
    process.exit(1);
  }

  for (let i = 0; i < urls.length; i += 10000) {
    const urlList = urls.slice(i, i + 10000);
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_URL, urlList }),
    });
    // 200 = accepted, 202 = accepted and key check pending; anything else is a problem.
    console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URL(s)`);
    if (res.status !== 200 && res.status !== 202) {
      console.error(await res.text());
      process.exit(1);
    }
  }
  urls.slice(0, 20).forEach((u) => console.log(`  ${u}`));
  if (urls.length > 20) console.log(`  ...and ${urls.length - 20} more`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
