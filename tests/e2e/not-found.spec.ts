import { expect, test } from '@playwright/test';
import { expectNoSeriousA11yViolations, setTheme, type Theme } from './helpers';

test.describe('404 page', () => {
  test('unknown URLs answer 404 with a site-styled page and a way home', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist');
    expect(response?.status()).toBe(404);

    await expect(page.getByRole('heading', { level: 1, name: '404' })).toBeVisible();
    await expect(page.getByText('Page not found')).toBeVisible();
    await expect(page.locator('head meta[name="robots"]')).toHaveAttribute('content', /noindex/);

    await page.getByRole('link', { name: 'Back to the home page' }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  for (const theme of ['dark', 'light'] satisfies Theme[]) {
    test(`has no serious accessibility violations (${theme} theme)`, async ({ page }) => {
      await setTheme(page, theme);
      await page.goto('/this-page-does-not-exist');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expectNoSeriousA11yViolations(page, theme);
    });
  }
});
