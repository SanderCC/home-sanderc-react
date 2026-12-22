import { test, expect } from '@playwright/test';

test.use({ video: 'off', screenshot: 'off' });

const PAGES = ['', 'experience/', 'education/', 'skills/', 'portfolio/', 'about/', 'privacy/'];
const PREFIXES = { en: '/', nl: '/nl/', fr: '/fr/' } as const;

for (const width of [320, 390, 768, 900, 1280]) {
  test(`no sideways scroll and large touch targets at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    for (const prefix of ['/nl/', '/fr/']) {
      for (const path of PAGES) {
        await page.goto(prefix + path);
        const result = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          small: [...document.querySelectorAll<HTMLElement>('a, button, summary')]
            .filter((el) => getComputedStyle(el).pointerEvents !== 'none') // .fold titles can't be pressed on larger screens
            .filter((el) => el.offsetParent && el.getBoundingClientRect().height < 44)
            .map((el) => el.textContent),
        }));
        expect(result, prefix + path).toEqual({ overflow: 0, small: [] });
      }
    }
  });
}

test('every page has its own SEO data', async ({ page }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const [lang, prefix] of Object.entries(PREFIXES)) {
    for (const path of PAGES) {
      await page.goto(prefix + path);
      const seo = await page.evaluate(() => ({
        lang: document.documentElement.lang,
        h1: document.querySelectorAll('h1').length,
        canonical: document.querySelector<HTMLLinkElement>('link[rel=canonical]')!.href,
        alternates: document.querySelectorAll('link[rel=alternate][hreflang]').length,
        description: document.querySelector<HTMLMetaElement>('meta[name=description]')!.content,
        noAlt: [...document.images].filter((i) => !i.alt).length,
        jsonLd: JSON.parse(document.querySelector('script[type="application/ld+json"]')!.textContent!)['@graph'].length,
      }));
      expect(seo).toMatchObject({
        lang,
        h1: 1,
        canonical: `https://sanderc.net${prefix}${path}`,
        alternates: 4,
        noAlt: 0,
      });
      expect(seo.jsonLd).toBeGreaterThanOrEqual(3);
      expect(seo.description.length).toBeLessThanOrEqual(160);
      titles.add(await page.title());
      descriptions.add(seo.description);
    }
  }
  expect(titles.size).toBeGreaterThanOrEqual(16); // "Portfolio" is the same word in all three languages
  expect(descriptions.size).toBe(21);
});

test('links to other websites open in a new tab, own pages do not', async ({ page }) => {
  for (const path of [...PAGES, 'does-not-exist/']) {
    await page.goto('/nl/' + path);
    const wrong = await page.evaluate(() =>
      [...document.querySelectorAll('a')]
        .filter((a) => (a.host !== location.host) !== (a.target === '_blank'))
        .map((a) => a.href),
    );
    expect(wrong, path).toEqual([]);
  }
});

test('the switch shows technical explanations', async ({ page }) => {
  await page.goto('/nl/');
  const plain = page.getByText('Ik verbind ze, zodat je niets meer dubbel');
  const tech = page.getByText('message queues met RabbitMQ');
  await expect(plain).toBeVisible();
  await expect(tech).toBeHidden();
  await page.getByRole('button', { name: 'technische taal' }).click();
  await expect(tech).toBeVisible();
  await expect(plain).toBeHidden();
  await expect(page.getByRole('button', { name: 'technische taal' })).toHaveAttribute('aria-pressed', 'true');
});

test('the phone menu opens, navigates and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/nl/');
  await page.locator('.site-header .menu summary').click();
  await page.locator('.site-header .menu-panel').getByRole('link', { name: 'Projecten' }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator('.site-header .menu-panel')).toBeHidden();
});

test('the navigation joins the switch while scrolling', async ({ page }) => {
  for (const prefix of ['/nl/', '/fr/']) {
    for (const width of [320, 390, 768, 1000, 1180, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(prefix);
      const bar = page.locator('.explain-bar');
      const navigation = width < 1000 ? bar.locator('.menu summary') : bar.locator('.nav-wide');
      await expect(navigation).toBeHidden();
      const height = (await bar.boundingBox())!.height;
      await page.evaluate(() => window.scrollTo({ top: 2500, behavior: 'instant' }));
      await expect(navigation).toBeVisible();
      expect((await bar.boundingBox())!.height, `${prefix} ${width}`).toBe(height);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth),
      ).toBe(0);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.explain-bar .menu summary').click();
  await page.locator('.explain-bar .menu-panel a[href="#about"]').click();
  await expect(page).toHaveURL(/#about$/);
  await expect(page.locator('.explain-bar .menu-panel')).toBeHidden();
});

test('the privacy page is linked in the footer and lines up with its title', async ({ page }) => {
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/nl/');
    await page.locator('footer').getByRole('link', { name: 'Privacy' }).click();
    await expect(page).toHaveURL(/\/nl\/privacy\/$/);
    const title = (await page.locator('h1').boundingBox())!;
    const text = (await page.locator('main h2').first().boundingBox())!;
    expect(text.x).toBe(title.x);
  }
});

test('an open phone menu hangs below its bar over the full width', async ({ page }) => {
  for (const width of [320, 393, 768]) {
    await page.setViewportSize({ width, height: 852 });
    await page.goto('/nl/');
    for (const scroll of [0, 2500]) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), scroll);
      const bar = page.locator(scroll ? '.explain-bar' : '.topbar');
      const summary = bar.locator('.menu summary');
      await expect(summary).toBeVisible();
      await page.waitForTimeout(400); // the button slides in
      const before = (await bar.boundingBox())!;
      const button = (await summary.boundingBox())!;
      await page.mouse.click(button.x + 20, button.y + 20);
      await page.waitForTimeout(400);
      const panel = (await bar.locator('.menu-panel').boundingBox())!;
      expect(await bar.boundingBox(), `bar at ${width}, ${scroll}`).toEqual(before);
      expect(await summary.boundingBox(), `button at ${width}, ${scroll}`).toEqual(button);
      for (const link of await bar.locator('.menu-panel a').all())
        await expect(link).toHaveCSS('color', 'rgb(255, 255, 255)');
      expect(panel.x).toBe(0);
      expect(panel.width).toBe(width);
      expect(panel.y).toBeGreaterThanOrEqual(before.y + before.height);
      expect(panel.y).toBeLessThanOrEqual(before.y + before.height + 10);
      await page.keyboard.press('Escape');
      await expect(bar.locator('.menu-panel')).toBeHidden();
    }
  }
});

test('the home page is short on phones and complete on larger screens', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 659 });
  await page.goto('/nl/');
  const folds = page.locator('.fold');
  const open = page.locator('.fold[open]');
  const total = await folds.count();
  expect(total).toBeGreaterThan(5);
  await expect(open).toHaveCount(0);
  await folds.first().locator('summary').click();
  await expect(open).toHaveCount(1);
  await expect(folds.first().locator('.fold-body')).toBeVisible();
  await folds.first().locator('summary').click();
  await expect(page.locator('.cards .shot').first()).toBeHidden();
  await expect(page.locator('#projects .btn-primary')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollHeight / 659)).toBeLessThan(13);

  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(open).toHaveCount(total);
  await expect(page.locator('.cards .shot').first()).toBeVisible();
  await expect(page.locator('.timeline')).toBeVisible();
  await expect(page.locator('#projects .btn-primary')).toBeHidden();
});

test('all images are loaded without scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/nl/');
  await expect
    .poll(() =>
      page.evaluate(() =>
        [...document.images].filter((i) => i.getClientRects().length).every((i) => i.complete && i.naturalWidth > 0),
      ),
    )
    .toBe(true);
});

test('switching keeps the text you are reading in place', async ({ page }) => {
  await page.goto('/nl/');
  await page.evaluate(() => window.scrollTo({ top: 1500, behavior: 'instant' }));
  const heading = page.getByRole('heading', { name: 'HaspelPlanner' });
  await heading.evaluate((el) => window.scrollBy({ top: el.getBoundingClientRect().top - 200, behavior: 'instant' }));
  // A plain mouse click: locator.click() scrolls sticky elements back to their original place.
  const button = (await page.getByRole('button', { name: 'technische taal' }).boundingBox())!;
  await page.mouse.click(button.x + 20, button.y + 20);
  await expect(page.locator('html')).toHaveClass(/tech/);
  await page.waitForTimeout(400);
  expect(Math.abs((await heading.evaluate((el) => el.getBoundingClientRect().top)) - 200)).toBeLessThan(60);
});

test('nothing moves until the page is loaded and calm', async ({ page }) => {
  await page.goto('/nl/', { waitUntil: 'commit' });
  await page.waitForSelector('.explain-switch');
  const animation = () =>
    page.evaluate(() => getComputedStyle(document.querySelector('.explain-switch')!, '::before').animationName);
  expect(await animation()).toBe('none');
  await expect(page.locator('html')).toHaveClass(/calm/);
  expect(await animation()).toBe('peek');
  expect(await page.evaluate(() => [...document.images].every((i) => i.complete))).toBe(true);
});

test.describe('language', () => {
  test.use({ locale: 'nl-BE' });
  test('a Dutch browser gets Dutch, and a picked language is remembered', async ({ page }) => {
    await page.goto('/about/');
    await expect(page).toHaveURL(/\/nl\/about\/$/);
    await page.locator('.langs-wide').getByRole('link', { name: 'EN, English' }).click();
    await expect(page).toHaveURL(/:\d+\/about\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
});

test('the portfolio lists all projects', async ({ page }) => {
  await page.goto('/portfolio/');
  await expect(page.locator('article')).toHaveCount(8);
  await expect(page.locator('a[href="https://dinnerpicker.eu"]')).toBeVisible();
});
