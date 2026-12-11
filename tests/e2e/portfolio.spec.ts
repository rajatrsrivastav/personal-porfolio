import { expect, test } from '@playwright/test';

const articleSlugs = [
  'a-complaint-was-marked-resolved-the-dust-was-still-there',
  'kubernetes-can-run-your-app-but-who-teaches-it-how-to-release-one',
];

test('homepage proof, navigation, palette, portrait and theme', async ({ page }, testInfo) => {
  const githubRequests: string[] = [];
  const pageErrors: string[] = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('request', request => {
    if (/^https:\/\/(?:api\.github\.com|github-contributions-api\.)/.test(request.url())) githubRequests.push(request.url());
  });
  await page.goto('/');
  const isMobile = testInfo.project.name.endsWith('-mobile');
  const navigation = page.getByRole('navigation', { name: 'Main navigation' });
  const theme = navigation.getByRole('button', { name: 'Dark theme' });
  await expect(theme).toBeEnabled();
  await expect(page.getByRole('heading', { level: 1, name: 'Rajat Srivastav' })).toBeInViewport();
  const proof = page.getByRole('list', { name: 'Experience and education' });
  await expect(proof.getByRole('link')).toHaveCount(4);
  await expect(proof.getByText('8 merged PRs')).toBeInViewport();
  await expect(page.locator('#home').getByRole('link', { name: 'Download résumé' })).toBeInViewport();
  await expect(page.locator('#home').getByRole('link', { name: 'Email me' })).toBeInViewport();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  const navSections = navigation.locator(isMobile ? '.nb-mobile' : '.nb-desktop');
  if (isMobile) await navSections.getByText('Sections', { exact: true }).click();
  await navSections.getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/#about$/);
  const photo = page.getByRole('img', { name: 'Rajat Srivastav', exact: true });
  await expect(photo).toHaveAttribute('src', /rajat-photo\.jpg/);
  await page.getByRole('button', { name: 'Switch to illustration' }).click();
  await expect(page.getByRole('img', { name: 'Illustration of Rajat Srivastav' })).toBeVisible();
  await page.getByRole('button', { name: 'Switch to photo' }).click();
  await expect(photo).toBeVisible();

  const launcher = navigation.getByRole('button', { name: 'Open command palette' });
  if (isMobile) await launcher.tap();
  else {
    await launcher.focus();
    await page.keyboard.press('Control+k');
  }
  const palette = page.getByRole('dialog', { name: 'Command palette' });
  const input = palette.getByRole('combobox', { name: 'Search commands' });
  await expect(input).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(palette.getByRole('button', { name: 'Close command palette' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(palette).not.toBeVisible();
  await expect(launcher).toBeFocused();

  await launcher.click();
  await input.fill('TripETA project');
  await expect(palette.getByRole('option', { selected: true })).toContainText('TripETA');
  await input.press('Enter');
  await expect(page).toHaveURL(/#tripeta$/);
  await expect(page.locator('#tripeta')).toBeFocused();
  await expect(page.locator('#tripeta').getByText('In progress', { exact: true })).toBeVisible();

  const expected = (await theme.getAttribute('aria-pressed')) === 'true' ? 'light' : 'dark';
  await theme.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', expected);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', expected);
  expect(githubRequests).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test('writing, public metadata, legacy redirect and pull request filters', async ({ page, request }) => {
  const redirect = await request.get('/contributions', { maxRedirects: 0 });
  expect(redirect.status()).toBe(308);
  expect(new URL(redirect.headers().location, redirect.url()).pathname).toBe('/open-source');

  await page.goto('/open-source');
  await expect(page.getByRole('heading', { level: 1, name: 'Open source' })).toBeVisible();
  const merged = page.getByRole('region', { name: 'Merged pull requests' });
  await expect(merged).toBeVisible();
  await page.getByRole('radio', { name: /^Open/ }).check();
  await expect(merged).not.toBeVisible();
  await expect(page.getByRole('region', { name: 'Open pull requests' })).toBeVisible();
  await page.getByText('GitHub contribution calendar', { exact: true }).click();
  await expect(page.locator('.oss-calendar figcaption')).toContainText('contributions from');

  const response = await request.get('/api/posts');
  expect(response.ok()).toBe(true);
  const posts = await response.json();
  expect(posts.map(post => post.slug)).toEqual(expect.arrayContaining(articleSlugs));
  for (const post of posts) {
    expect(post.status).toBe('published');
    expect(post).not.toHaveProperty('content');
    expect(post).not.toHaveProperty('draft');
  }
  await page.goto('/blog');
  for (const slug of articleSlugs) {
    const link = page.locator(`main a[href="/blog/${slug}"]`);
    await expect(link).toBeVisible();
    await link.click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('main article h1')).toBeVisible();
    await expect(page.locator('.blog-prose p').first()).not.toBeEmpty();
    await page.getByRole('link', { name: 'All posts', exact: true }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Writing' })).toBeVisible();
  }
  expect((await request.get('/blog/unpublished-smoke-test-post')).status()).toBe(404);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('portfolio, article text and native links are available', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Rajat Srivastav' })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Experience and education' }).getByRole('link')).toHaveCount(4);
    await page.getByRole('link', { name: 'All posts', exact: true }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Writing' })).toBeVisible();
    await page.locator(`main a[href="/blog/${articleSlugs[0]}"]`).click();
    await expect(page.locator('.blog-prose p').first()).not.toBeEmpty();
  });
});

test('homepage width and first-screen evidence', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop', 'One Chromium run covers the visual viewport sweep.');
  for (const [width, height] of [[360, 800], [390, 844], [768, 900], [1024, 900], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator('.hero-proof')).toBeInViewport({ ratio: 1 });
    if (width === 390 || width === 1440) {
      await testInfo.attach(`homepage-${width}`, { body: await page.screenshot(), contentType: 'image/png' });
    }
  }
});
