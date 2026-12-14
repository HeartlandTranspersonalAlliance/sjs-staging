import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
const base = process.env.SITE_BASE || '/';
function routes(dir = 'dist'): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const file = join(dir, e.name);
    if (e.isDirectory()) return routes(file);
    if (!file.endsWith('.html') || readFileSync(file, 'utf8').includes('http-equiv="refresh"')) return [];
    return [base + relative('dist', file).replace(/index\.html$/, '')];
  });
}
test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).origin === 'http://127.0.0.1:4343' ? route.continue() : route.abort());
});
for (const route of routes()) {
  test(`page health and accessibility: ${route}`, async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('response', r => { if (r.url().startsWith('http://127.0.0.1:4343') && r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    expect((await page.goto(route))?.ok()).toBeTruthy();
    await expect(page.locator('h1')).toHaveCount(1);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
    await page.locator('img').evaluateAll(images => images.forEach(i => { (i as HTMLImageElement).loading = 'eager'; }));
    await expect.poll(async () => await page.locator('img').evaluateAll(images => images.filter(i => !(i as HTMLImageElement).complete || !(i as HTMLImageElement).naturalWidth).map(i => i.getAttribute('src')))).toEqual([]);
    const result = await new AxeBuilder({ page }).analyze();
    await testInfo.attach('axe-review', { body: JSON.stringify(result.incomplete), contentType: 'application/json' });
    expect(result.violations).toEqual([]);
    expect(errors).toEqual([]);
    if (route === base) await page.screenshot({ path: testInfo.outputPath('homepage.png'), fullPage: true });
  });
}
test('keyboard navigation and volunteer journey', async ({ page }, testInfo) => {
  await page.goto(base);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  if (testInfo.project.name === 'mobile') {
    const menu = page.locator('.mobile-menu > summary');
    await menu.focus(); await page.keyboard.press('Enter');
    await expect(page.locator('.mobile-menu')).toHaveAttribute('open', '');
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(page.locator('.mobile-menu')).not.toHaveAttribute('open');
    await expect(menu).toBeFocused();
  }
  await page.goto(base + 'volunteer/');
  const applicationJump = page.getByRole('link', { name: 'See requirements and apply' });
  await expect(applicationJump).toBeInViewport();
  await applicationJump.click();
  await expect(page).toHaveURL(base + 'volunteer/#before-you-apply');
  await expect(page.getByRole('heading', { name: 'Before you apply' })).toBeInViewport();
  await expect(page.locator('a[href="https://forms.gle/iZt6DJF9YRQfXHHx5"]').first()).toBeVisible();
  await page.goto(base + 'donate/');
  await expect(page.getByRole('link', { name: 'Ask about donating' })).toBeInViewport();
  await expect(page.locator('main a[href*="heartlandta.org"]').first()).toBeVisible();
});

test('homepage volunteer journey and navigation at layout boundaries', async ({ page }) => {
  for (const viewport of [
    { width: 320, height: 640 }, { width: 390, height: 844 },
    { width: 900, height: 800 }, { width: 901, height: 800 },
    { width: 1023, height: 800 }, { width: 1024, height: 800 },
    { width: 1280, height: 320 }
  ]) {
    await page.setViewportSize(viewport);
    await page.goto(base);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
    const mobileMenu = viewport.width < 1024;
    const primaryLinks = ['Get support', 'Resources', 'For organizers', 'Volunteer'];
    if (!mobileMenu) {
      const header = page.getByRole('navigation', { name: 'Primary navigation' });
      for (const name of primaryLinks) {
        await expect(header.getByRole('link', { name, exact: true })).toBeInViewport();
      }
    }
    const disclosure = page.locator(mobileMenu ? '.mobile-menu > summary' : '.more-menu > summary');
    await disclosure.click();
    const panel = page.locator(mobileMenu ? '.mobile-panel' : '.more-panel');
    await expect(panel).toBeVisible();
    if (mobileMenu) {
      const choices = await panel.getByRole('link').allTextContents();
      expect(choices.slice(0, 4).map(choice => choice.trim())).toEqual(primaryLinks);
      for (const name of primaryLinks) {
        await expect(panel.getByRole('link', { name, exact: true })).toBeInViewport({ ratio: 1 });
      }
    }
    const donate = panel.getByRole('link', { name: 'Donate', exact: true });
    await donate.scrollIntoViewIfNeeded();
    await expect(donate).toBeInViewport();
    await page.keyboard.press('Escape');
    await expect(disclosure).toBeFocused();
    await page.locator('.home-hero').getByRole('link', { name: 'Volunteer with SJS', exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${base}volunteer/`));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Volunteer with Safe Journey Sanctum');
    await expect(page.locator('a[href="https://forms.gle/iZt6DJF9YRQfXHHx5"]').first()).toBeVisible();
  }
});

test('volunteer entry point works without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 640 } });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:4343${base}`);
  await page.locator('.mobile-menu > summary').click();
  await page.locator('.mobile-panel').getByRole('link', { name: 'Volunteer', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Volunteer with Safe Journey Sanctum');
  await context.close();
});

test('reading pages put guidance and planning links within reach', async ({ page }) => {
  await page.goto(base + 'resources/');
  const contents = page.getByRole('navigation', { name: 'On this page' });
  await expect(page.getByRole('link', { name: 'Call 911', exact: true })).toBeInViewport();
  await expect(contents).toBeInViewport();
  await expect(contents.getByRole('link')).toHaveCount(5);
  await contents.locator('a[href="#difficult-experiences"]').click();
  await expect(page).toHaveURL(base + 'resources/#difficult-experiences');
  await expect(page.locator('#difficult-experiences:target h2')).toBeInViewport();

  await page.goto(base + 'organizers/');
  await expect(page.getByRole('link', { name: 'Email about your event', exact: true }).first()).toBeInViewport();
  await contents.locator('a[href="#event-details"]').click();
  await expect(page).toHaveURL(base + 'organizers/#event-details');
  await expect(page.locator('#event-details:target')).toBeInViewport();
});

test('field photographs appear on their intended pages', async ({ page }) => {
  for (const [route, photo] of [
    ['organizers', 'finished-sanctuary-night'], ['volunteer', 'welcome-booth-volunteers'],
    ['events', 'festival-setup-day'], ['resources', 'supplies-booth-detail'], ['model', 'welcome-booth-night'],
  ]) {
    await page.goto(`${base}${route}/`);
    const image = page.locator(`main img[src*="${photo}"]`);
    await expect(image).toBeVisible();
    await expect(image).toHaveAttribute('alt', /\S/);
    await expect(image).toHaveAttribute('srcset', /\S/);
  }
});

test('text enlargement keeps critical pages within the viewport', async ({ page }) => {
  for (const [route, width] of [
    ['volunteer/', 320], ['volunteer/', 390], ['faq/', 320],
    ['resources/', 320], ['resources/', 768], ['donate/', 390],
  ] as const) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(base + route);
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `${route} at ${width}px`).toBeLessThanOrEqual(width + 1);
  }
});

test('legacy article and section URLs resolve without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const siteRoot = `http://127.0.0.1:4343${base}`;
  for (const slug of ['getter', 'welcome-to-safe-journey-sanctum', 'cosmic-kinection-2026']) {
    await page.goto(`${siteRoot}${slug}/`);
    await expect(page).toHaveURL(`${siteRoot}news/${slug}/`);
  }
  for (const [previous, current, fragment] of [
    ['why-sjs/', 'organizers/', 'services'],
    ['why-sjs/#capabilities', 'organizers/', 'services'],
    ['impact/', 'news/', 'event-recaps'],
  ]) {
    await page.goto(`${siteRoot}${previous}`);
    await expect(page).toHaveURL(`${siteRoot}${current}#${fragment}`);
    await expect(page.locator(`#${fragment}:target`)).toBeVisible();
  }
  await context.close();
});

test('missing URLs serve a useful custom 404', async ({ page }) => {
  const response = await page.goto(base + 'example-missing-page/');
  expect(response?.status()).toBe(404);
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  for (const [name, path] of [['Home', ''], ['Resources', 'resources/'], ['Contact', 'contact/']]) {
    await expect(main.getByRole('link', { name, exact: true })).toHaveAttribute('href', base + path);
  }
});

test('Atom keeps legacy entry IDs and links to current articles', async ({ page, request }) => {
  const response = await request.get(base + 'feed.xml');
  expect(response.ok()).toBeTruthy();
  const feed = await page.evaluate(xml => {
    const atom = 'http://www.w3.org/2005/Atom';
    const document = new DOMParser().parseFromString(xml, 'application/xml');
    return {
      isAtom: document.documentElement.localName === 'feed' && document.documentElement.namespaceURI === atom,
      entries: [...document.getElementsByTagNameNS(atom, 'entry')].map(entry => ({
        id: entry.getElementsByTagNameNS(atom, 'id')[0]?.textContent,
        href: [...entry.getElementsByTagNameNS(atom, 'link')]
          .find(link => [null, 'alternate'].includes(link.getAttribute('rel')))?.getAttribute('href'),
      })),
    };
  }, await response.text());
  expect(feed.isAtom).toBeTruthy();
  const origin = base === '/' ? 'https://safejourneysanctum.org' : 'https://heartlandtranspersonalalliance.github.io';
  for (const slug of ['getter', 'welcome-to-safe-journey-sanctum']) {
    expect(feed.entries).toContainEqual({ id: `https://safejourneysanctum.org/${slug}`, href: `${origin}${base}news/${slug}/` });
  }
  expect(feed.entries.some(entry => entry.href === `${origin}${base}news/cosmic-kinection-2026/`)).toBeTruthy();
  for (const asset of ['getter-group.jpg', 'dale-patrick.jpg']) {
    expect((await request.get(base + 'assets/images/blog/' + asset)).ok()).toBeTruthy();
  }
});


test('commitment announcement and audience deep links work', async ({ page }) => {
  await page.goto(base);
  await page.getByRole('link', { name: 'Read our commitments' }).click();
  const route = base + 'our-commitment-to-you/';
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Our commitment to you');
  const jumps = page.getByRole('navigation', { name: 'Jump to a commitment' });

  for (const [id, label] of [
    ['guests', 'For guests'],
    ['organizers', 'For event organizers'],
    ['volunteers', 'For volunteers']
  ]) {
    await jumps.getByRole('link', { name: label }).click();
    await expect(page).toHaveURL(new RegExp(route + '#' + id + '$'));
    await expect(page.locator(`#${id}:target h2`)).toBeInViewport();
  }

  await expect(page.locator('#volunteers').getByRole('heading', { name: 'Growth, learning, and accountability' })).toBeVisible();
  // Enter from another document to exercise a direct link, not a second in-page scroll.
  await page.goto(base);
  await page.goto(route + '#organizers');
  await expect(page.locator('#organizers:target h2')).toBeInViewport();
});

test('organizers and volunteers can find the current policies', async ({ page }) => {
  await page.goto(base + 'organizers/');
  await expect(page.locator('main').getByText(/SJS is insured\./)).toBeVisible();

  await page.goto(base + 'volunteer/');
  const training = page.getByText(/two-hour training course developed by Dr\. Christine Ziemer/);
  await expect(training).toBeVisible();
  const screening = page.getByText(/Starting in 2027, everyone joining the SJS volunteer team/);
  await expect(screening).toContainText('We pay for the check.');
  await expect(screening).toContainText('If you work in social work and have recently passed a background check');

  await page.goto(base + 'training/');
  await expect(training).toBeVisible();

  await page.goto(base + 'faq/#volunteering-and-training');
  const question = page.getByText('Do I need a background check to volunteer?', { exact: true });
  await question.click();
  await expect(screening).toBeVisible();
});

test('menu and footer give the same names and destinations for each section', async ({ page }, testInfo) => {
  await page.goto(base + 'training/');
  const mobile = testInfo.project.name === 'mobile';
  const menu = page.locator(mobile ? '.mobile-menu' : '.more-menu');
  await menu.locator('summary').click();
  await expect(menu.locator('[aria-current="page"]')).toHaveText('Group training');
  const footer = page.getByRole('navigation', { name: 'Footer navigation' });
  for (const name of ['At an event', 'About SJS', 'Get involved']) {
    const group = menu.getByRole('group', { name, exact: true });
    const section = footer.getByRole('region', { name, exact: true });
    await expect(group).toBeVisible();
    for (const link of await group.getByRole('link').all()) {
      const label = (await link.innerText()).trim();
      const target = await link.getAttribute('href');
      expect(target).toBeTruthy();
      await expect(section.getByRole('link', { name: label, exact: true })).toHaveAttribute('href', target!);
    }
  }
  await menu.getByRole('link', { name: 'Contact', exact: true }).click();
  await expect(page).toHaveURL(base + 'contact/');
  const main = page.getByRole('main');
  await expect(main.getByText(/Use our event planning checklist/)).toBeVisible();
  for (const [label, path] of [
    ['event planning checklist', 'organizers/#event-details'],
    ['See volunteer requirements', 'volunteer/#before-you-apply'],
    ['Explore ways to give', 'donate/'],
    ['Learn about free peer support at an event', 'faq/#getting-support'],
  ]) {
    await expect(main.getByRole('link', { name: label })).toHaveAttribute('href', base + path);
  }
});

test('event inquiries are separate from past recaps and volunteer training', async ({ page }) => {
  await page.goto(base + 'events/');
  const main = page.getByRole('main');
  await expect(main.getByRole('link', { name: /Email about circles/ })).toHaveAttribute('href', /^mailto:.*integration%20circle/);
  await expect(main.getByRole('link', { name: /Explore group training/ })).toHaveAttribute('href', base + 'training/');
  await main.getByRole('link', { name: 'See more event recaps' }).click();
  await expect(page).toHaveURL(base + 'news/#event-recaps');
  await expect(page.locator('#event-recaps:target h2')).toBeInViewport();
});

test('enlarged navigation switches to a scrollable menu without overlapping the brand', async ({ page }) => {
  for (const width of [320, 1024, 1440]) {
    await page.setViewportSize({ width, height: 640 });
    await page.goto(base);
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.desktop-links')).toBeHidden();
    await expect(page.locator('.skip-link')).not.toBeInViewport();
    const menu = page.locator('.mobile-menu');
    await menu.locator('summary').click();
    await expect(menu.getByRole('link', { name: 'Get support' })).toBeInViewport({ ratio: 1 });
    const donate = menu.getByRole('link', { name: 'Donate' });
    await donate.scrollIntoViewIfNeeded();
    await expect(donate).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
  }
});
