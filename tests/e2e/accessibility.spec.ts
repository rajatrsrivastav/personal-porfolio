import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = [
  '/',
  '/blog',
  '/blog/a-complaint-was-marked-resolved-the-dust-was-still-there',
  '/blog/kubernetes-can-run-your-app-but-who-teaches-it-how-to-release-one',
  '/open-source',
];
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    for (const route of routes) {
      test(`${route} meets automated WCAG checks`, async ({ page }) => {
        await page.goto(route);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        const results = await new AxeBuilder({ page }).withTags(tags).analyze();
        expect(results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([]);
      });
    }

    test('the open command palette meets automated WCAG checks', async ({ page }) => {
      await page.goto('/');
      await page.getByRole('button', { name: 'Open command palette' }).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      const results = await new AxeBuilder({ page }).include('.command-dialog').withTags(tags).analyze();
      expect(results.violations.map(({ id }) => id)).toEqual([]);
    });
  });
}
