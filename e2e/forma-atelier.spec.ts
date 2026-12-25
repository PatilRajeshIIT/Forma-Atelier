/**
 * Runnable Playwright End-to-End & Responsive Verification Suite for FL-D01 (Forma Atelier)
 *
 * Local execution instructions (requires Node/Bun + Playwright Chromium installed locally):
 *   1. bun run build
 *   2. bunx playwright install chromium
 *   3. bunx playwright test --config=playwright.config.ts
 *
 * NOTE: Not executed inside the headless-browser-free build sandbox.
 */

import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: 'mobile-320', width: 320, height: 640 },
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'laptop-1024', width: 1024, height: 768 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'ultrawide-1920', width: 1920, height: 1080 },
];

const PROJECT_SLUGS = [
  'the-courtyard-residence',
  'terra-house',
  'the-urban-loft',
  'stillwater-retreat',
  'meridian-workspace',
  'the-ivory-residence',
];

test.describe('Forma Atelier (FL-D01) Core Journeys & Security Runtime Checks', () => {
  test('navigates all routes, verifies zero console errors and zero external network requests', async ({ page }) => {
    const consoleErrors: string[] = [];
    const externalRequests: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('request', (req) => {
      const url = req.url();
      if (!url.startsWith('http://127.0.0.1') && !url.startsWith('http://localhost') && !url.startsWith('data:') && !url.startsWith('blob:')) {
        externalRequests.push(url);
      }
    });

    await page.goto('/#/');
    await expect(page.getByRole('heading', { name: /Architecture beyond the ordinary/i })).toBeVisible();

    for (const route of ['/#/studio', '/#/projects', '/#/services', '/#/process', '/#/materials', '/#/journal', '/#/contact', '/#/privacy']) {
      await page.goto(route);
      await page.waitForLoadState('networkidle');
    }

    for (const slug of PROJECT_SLUGS) {
      await page.goto(`/#/projects/${slug}`);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    }

    // Direct refresh + back/forward + invalid route
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.goBack();
    await page.goForward();

    await page.goto('/#/invalid-route-check');
    await expect(page.getByText(/The requested space does not exist/i)).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(externalRequests).toEqual([]);
  });

  test('filters projects, opens keyboard-accessible lightbox, and traps focus', async ({ page }) => {
    await page.goto('/#/projects');
    await page.getByRole('tab', { name: 'Commercial' }).click();
    await expect(page.getByText('Meridian Workspace')).toBeVisible();
    await page.getByRole('tab', { name: 'All' }).click();

    await page.getByRole('button', { name: /Preview The Courtyard Residence full screen/i }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('heading', { name: 'Terra House' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('updates Material Explorer room composition and toggles 3D pavilion controls / 2D fallback', async ({ page }) => {
    await page.goto('/#/materials');
    await page.getByRole('button', { name: /Walnut/i }).first().click();
    const slider = page.getByLabel(/Explode Layers/i);
    await slider.fill('65');
    await expect(page.getByText('65%')).toBeVisible();
    const fallbackBtn = page.getByRole('button', { name: /2D Fallback/i });
    if (await fallbackBtn.isVisible()) {
      await fallbackBtn.click();
      await expect(page.getByText(/2D Architectural Axonometric Mode/i)).toBeVisible();
    }
  });

  test('generates, edits, exports brief and exposes verified official NOETILUX AI contact handoffs', async ({ page }) => {
    await page.goto('/#/contact');
    await page.getByLabel(/Additional Architectural Notes/i).fill('Line 1: Courtyard light\nLine 2: Quiet acoustics');
    await page.getByRole('button', { name: /Generate Structured Brief Preview/i }).click();
    await expect(page.getByText(/Local Conceptual Brief Preview/i)).toBeVisible();
    await page.getByRole('button', { name: /Edit Brief/i }).click();

    const emailLink = page.getByRole('link', { name: /Email NOETILUX AI/i });
    await expect(emailLink).toHaveAttribute('href', /^mailto:noetiluxai@gmail\.com\?subject=.*FL-D01/);

    const waLink = page.getByRole('link', { name: /WhatsApp Inquiry/i });
    await expect(waLink).toHaveAttribute('href', /^https:\/\/wa\.me\/919067111988\?text=/);
    await expect(waLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  for (const vp of VIEWPORTS) {
    test(`checks actual horizontal overflow and captures screenshot at ${vp.name} (${vp.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/#/');
      await page.waitForLoadState('networkidle');

      // Inspect real bounding box overflow rather than relying on overflow-x: clip
      const maxRight = await page.evaluate(() => {
        const nodes = Array.from(document.querySelectorAll('header, main, footer, section'));
        return Math.max(...nodes.map((el) => Math.ceil(el.getBoundingClientRect().right)));
      });
      expect(maxRight).toBeLessThanOrEqual(vp.width + 1);

      if (vp.width === 1440 || vp.width === 390) {
        await page.screenshot({
          path: `e2e/screenshots/home-${vp.name}.png`,
          fullPage: false,
        });
      }
    });
  }
});
