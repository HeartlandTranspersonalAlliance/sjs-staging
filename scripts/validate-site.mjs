import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const base = process.env.SITE_BASE || '/';
const origin = process.env.SITE_ORIGIN || (base === '/' ? 'https://safejourneysanctum.org' : 'https://heartlandtranspersonalalliance.github.io');
const staging = new URL(origin).hostname === 'heartlandtranspersonalalliance.github.io';
const notFoundPath = '/404.html';
const guestPolicy = 'We prioritize no touch whenever possible.';
const errors = [];
const pages = new Map();
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (file.endsWith('.html')) pages.set('/' + relative(root, file).replace(/index\.html$/, ''), readFileSync(file, 'utf8'));
  }
}
walk(root);
function attrs(tag) {
  // Astro may serialize empty attributes as `alt` rather than `alt=""`.
  return Object.fromEntries([...tag.matchAll(/\s([\w:-]+)(?:="([^"]*)")?/g)].map(m => [m[1], m[2] ?? '']));
}
function checkLink(value, from) {
  if (!value || /^(https?:|mailto:|tel:|data:|\/\/)/.test(value)) return;
  const url = new URL(value.replaceAll('&amp;', '&'), 'https://local.test' + base.replace(/\/$/, '') + from);
  let path = decodeURIComponent(url.pathname);
  if (base !== '/') {
    if (!path.startsWith(base)) { errors.push(`${from}: link escapes site base: ${value}`); return; }
    path = '/' + path.slice(base.length);
  }
  const html = pages.get(path) ?? pages.get(path + '/');
  if (!html && !existsSync(join(root, path))) errors.push(`${from}: missing target ${value}`);
  if (url.hash && html && !html.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`)) errors.push(`${from}: missing anchor ${value}`);
}
for (const [path, html] of pages) {
  // Legacy article routes are intentionally redirect-only.
  if (html.includes('http-equiv="refresh"')) {
    const target = html.match(/<a\b[^>]*href="([^"]+)"/);
    if (!target) errors.push(`${path}: redirect missing fallback link`);
    else checkLink(target[1], path);
    continue;
  }
  if ((html.match(/<h1\b/g) || []).length !== 1) errors.push(`${path}: expected one h1`);
  if (!html.includes('name="description"')) errors.push(`${path}: missing description`);
  const robots = html.match(/<meta\b[^>]*name="robots"[^>]*>/)?.[0];
  const noindex = robots && attrs(robots).content?.includes('noindex');
  if ((staging || path === notFoundPath) && !noindex) errors.push(`${path}: expected noindex`);
  if (!staging && path !== notFoundPath && noindex) errors.push(`${path}: production content must be indexable`);
  if (/fonts\.(googleapis|gstatic)\.com|g38MyF11DWDqsCLU7/.test(html)) errors.push(`${path}: obsolete remote font or volunteer URL`);
  if ((html.match(/as="font"/g) || []).length !== 2) errors.push(`${path}: expected two self-hosted font preloads`);
  const canonicalTag = html.match(/<link\b[^>]*rel="canonical"[^>]*>/)?.[0];
  if (path === notFoundPath) {
    if (canonicalTag) errors.push(`${path}: error page must not declare a canonical URL`);
  } else if (!canonicalTag || attrs(canonicalTag).href !== origin + base.replace(/\/$/, '') + path) {
    errors.push(`${path}: wrong canonical URL`);
  }
  const copy = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '').replace(/<[^>]+>/g, ' ');
  if (/\b(?:touch(?:es|ed|ing)?|handshake(?:s)?)\b/i.test(copy.replaceAll(guestPolicy, ''))) {
    errors.push(`${path}: guest touch copy must use the approved wording`);
  }
  if (html.includes('inside-sanctuary-handshake-night')) errors.push(`${path}: obsolete volunteer hero image`);
  if (/assets\/placeholders|four days and nights|By request \/ dates to be announced|temporary donation destination|Not typically offered/.test(html)) errors.push(`${path}: stale copy/assets`);
  for (const match of html.matchAll(/<(?:a|img|script|link)\b[^>]*>/g)) {
    const a = attrs(match[0]);
    if (a.href) checkLink(a.href, path);
    if (a.src) checkLink(a.src, path);
    if (a.srcset) for (const item of a.srcset.split(',')) checkLink(item.trim().split(/\s+/)[0], path);
    if (match[0].startsWith('<img')) {
      if (!('alt' in a)) errors.push(`${path}: image missing alt`);
      if (!a.width || !a.height) errors.push(`${path}: image missing dimensions: ${a.src}`);
    }
  }
}
const home = pages.get('/');
assert(pages.has(notFoundPath), 'Publish the custom GitHub Pages error document');
for (const path of ['/faq/', '/volunteer/']) {
  assert(pages.get(path).includes(guestPolicy), `${path}: publish the approved guest policy`);
}
assert(!readdirSync(root, { recursive: true }).some(name => name.includes('inside-sanctuary-handshake-night')), 'Remove the obsolete greeting image from the published files');
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
const robots = readFileSync(join(root, 'robots.txt'), 'utf8');
const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => {
  const url = new URL(match[1]);
  assert.equal(url.origin, origin, 'Sitemap uses the intended origin');
  if (base !== '/') assert(url.pathname.startsWith(base), 'Sitemap keeps the staging base');
  return '/' + url.pathname.slice(base.length);
});
const publicPaths = [...pages].filter(([path, html]) => path !== notFoundPath && !html.includes('http-equiv="refresh"')).map(([path]) => path);
assert.deepEqual(sitemapPaths.sort(), publicPaths.sort(), 'Sitemap contains indexable content pages once');
if (staging) {
  assert(!robots.includes('Sitemap:'), 'Do not advertise the staging sitemap');
} else {
  assert(robots.includes(`Sitemap: ${origin}/sitemap.xml`), 'Production robots advertises the sitemap');
}
assert(home.indexOf('Volunteer with SJS') < home.indexOf('Bring SJS to your event'), 'Volunteering leads the homepage');
assert(home.includes('nonordinary states'), 'Keep intentionally undefined terminology');
assert(home.includes('/organizers/'), 'Organizer entry point');
assert(home.includes('srcset='), 'Responsive photography');
assert(home.includes('role="group" aria-label="Primary actions"'), 'Primary actions have group semantics');
const homeNews = home.match(/<div class="news-list"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
for (const html of [homeNews, pages.get('/news/')]) {
  const cosmic = html.indexOf('/news/cosmic-kinection-2026/');
  const getter = html.indexOf('/news/getter/');
  assert(cosmic >= 0 && getter > cosmic, 'Cosmic Kinection appears before Getter in both news lists');
}
assert(!home.includes('Recent field work'), 'Homepage field recap is unified with news');
for (const path of ['/volunteer/', '/faq/', '/news/getter/', '/news/cosmic-kinection-2026/']) {
  assert(pages.get(path).includes('https://forms.gle/iZt6DJF9YRQfXHHx5'), `Current general volunteer application: ${path}`);
}
assert(pages.get('/donate/').includes('Monthly support'), 'Monthly giving remains');
assert(pages.get('/donate/').includes('https://heartlandta.org'), 'HTA donation destination remains');
assert(pages.get('/events/').includes('Inquiries welcome'), 'Inquiry-only events');
assert(pages.get('/events/').includes('Available by request'), 'Training by request');
for (const option of ['Opioid overdose response (naloxone)', 'CPR', 'Peer support']) assert(pages.get('/training/').includes(option), `Training option: ${option}`);
assert(pages.get('/why-sjs/').includes('Fentanyl reagent testing'), 'Testing service remains');
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Validated ${pages.size} pages: links, anchors, image dimensions, responsive assets, headings, metadata, and agreed content.`);
