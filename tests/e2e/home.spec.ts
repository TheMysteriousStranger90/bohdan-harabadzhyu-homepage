import { expect, test, type Page } from '@playwright/test';
import { expectNoSeriousA11yViolations, setTheme, type Theme } from './helpers';

/** The language button is named after the language it switches to: "RU — …" / "EN — …". */
const languageToggle = (page: Page) => page.getByRole('button', { name: /^(RU|EN) — / });

test.describe('home page', () => {
  test('shows the name, role and contact links', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle('Bohdan Harabadzhyu | Full-Stack .NET Developer');
    await expect(page.getByText('Full-Stack .NET Developer').first()).toBeVisible();

    await expect(page.getByRole('link', { name: 'Email', exact: true })).toHaveAttribute(
      'href',
      /^mailto:.+@.+/,
    );
    await expect(page.getByRole('link', { name: 'Telegram', exact: true })).toHaveAttribute('href', /^https:\/\/t\.me\//);
    await expect(page.getByRole('link', { name: 'GitHub', exact: true })).toHaveAttribute('href', /^https:\/\/github\.com\//);
    await expect(page.getByRole('link', { name: 'LinkedIn', exact: true })).toHaveAttribute('href', /^https:\/\/www\.linkedin\.com\/in\//);
  });

  test('quick facts block shows experience, employment, format and languages', async ({ page }) => {
    await page.goto('/');
    const facts = page.getByRole('region', { name: 'IN BRIEF' });

    await expect(facts).toContainText('3+ years');
    await expect(facts).toContainText('Russian — native');
    await expect(facts).toContainText('English — B1/B2');
    await expect(facts).toContainText('Italian — A1/A2');
    await expect(facts).not.toContainText(/time ?zone|UTC|relocat/i);

    await languageToggle(page).click();
    const factsRu = page.getByRole('region', { name: 'КОРОТКО' });
    await expect(factsRu).toContainText('Русский — родной');
    await expect(factsRu).toContainText('Итальянский — A1/A2');
  });

  test('every external link opens safely', async ({ page }) => {
    await page.goto('/');
    const external = page.locator('a[target="_blank"]');
    expect(await external.count()).toBeGreaterThan(0);
    for (const link of await external.all()) {
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
  });

  test('language toggle switches between EN and RU', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    await expect(page.getByText('ABOUT ME', { exact: true })).toBeVisible();
    await expect(html).toHaveAttribute('lang', 'en');
    await expect(languageToggle(page)).toHaveText('RU');

    await languageToggle(page).click();
    await expect(page.getByText('ОБО МНЕ', { exact: true })).toBeVisible();
    await expect(html).toHaveAttribute('lang', 'ru');
    await expect(languageToggle(page)).toHaveText('EN');
    // accessible names follow the language too
    await expect(page.getByRole('button', { name: 'Сменить тему' })).toBeVisible();

    await languageToggle(page).click();
    await expect(page.getByText('ABOUT ME', { exact: true })).toBeVisible();
    await expect(html).toHaveAttribute('lang', 'en');
  });

  test('theme toggle changes the color mode', async ({ page }) => {
    await setTheme(page, 'dark');
    await page.goto('/');
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'dark');

    await page.getByRole('button', { name: 'Toggle theme' }).click();
    await expect(html).toHaveAttribute('data-theme', 'light');
  });

  test('profile photo leads to /arts', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Bohdan Harabadzhyu — poems and music' }).click();
    await expect(page).toHaveURL(/\/arts$/);
  });

  for (const theme of ['dark', 'light'] satisfies Theme[]) {
    test(`has no serious accessibility violations (${theme} theme)`, async ({ page }) => {
      await setTheme(page, theme);
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expectNoSeriousA11yViolations(page, theme);
    });
  }
});

test.describe('language preference', () => {
  test('the chosen language survives a reload', async ({ page }) => {
    await page.goto('/');
    await languageToggle(page).click();
    await expect(page.getByText('ОБО МНЕ', { exact: true })).toBeVisible();

    await page.reload();
    await expect(page.getByText('ОБО МНЕ', { exact: true })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  });

  test.describe('with a Russian browser', () => {
    test.use({ locale: 'ru-RU' });

    test('still starts in English (English is the default)', async ({ page }) => {
      await page.goto('/');
      // The prerendered HTML is English anyway: wait for hydration, where a language would be applied
      await page.waitForLoadState('networkidle');
      await expect(page.getByText('ABOUT ME', { exact: true })).toBeVisible();
      await expect(languageToggle(page)).toHaveText('RU');
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    });
  });
});
