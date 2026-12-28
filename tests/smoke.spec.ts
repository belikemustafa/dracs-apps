import { test, expect, type Page } from '@playwright/test';

const EXPECTED_APPS = [
  { id: 'portal-1', name: 'Guess That Cinepalette', href: 'https://cinemovies-v2.pages.dev/' },
  { id: 'portal-2', name: "Who's That Mon", href: 'https://pokemon-1au.pages.dev/' },
  { id: 'portal-3', name: 'Would Watch That', href: 'https://wouldwatchthattoo.pages.dev/' },
  { id: 'portal-4', name: 'Would Play That', href: 'https://wouldplaythat.pages.dev/' },
  { id: 'portal-5', name: 'Would Read That', href: 'https://wouldreadthat.pages.dev/' },
  { id: 'portal-6', name: 'Your Choice or Mine?', href: 'https://choice-game-d0v.pages.dev/' },
  { id: 'portal-7', name: 'Cricket Game', href: 'https://cricket-game-3kh.pages.dev/' },
  { id: 'portal-8', name: 'Football Card', href: 'https://football-card.pages.dev/' },
  { id: 'portal-9', name: 'Find the Pretender', href: 'https://amongus-3kp.pages.dev/' },
  { id: 'portal-10', name: 'Maps Game', href: 'https://mapsgame.pages.dev/' },
  { id: 'portal-11', name: 'GuessASAP', href: 'https://guessasap.pages.dev/' },
  { id: 'portal-12', name: 'Zomborie', href: 'https://zomborie.pages.dev/' },
  { id: 'portal-13', name: 'All Are Involved', href: 'https://allareinvolved.belikemustafa.workers.dev/' },
  { id: 'portal-14', name: 'First Thought', href: 'https://first-thought.belikemustafa.workers.dev/' },
  { id: 'portal-15', name: 'The Plant', href: 'https://the-plant.belikemustafa.workers.dev/' },
  { id: 'portal-16', name: 'Hero Roll', href: 'https://hero-roll.pages.dev/' },
  { id: 'portal-17', name: 'Dead Weight', href: 'https://dead-weight.belikemustafa.workers.dev/' },
  { id: 'portal-18', name: 'Codenames: Pop Edition', href: 'https://codenames-pop.belikemustafa.workers.dev/' },
  { id: 'portal-19', name: 'Flick That Card', href: 'https://flick-that-card.belikemustafa.workers.dev/' },
  { id: 'portal-20', name: 'Clash Deck', href: 'https://clash-deck.belikemustafa.workers.dev/' },
] as const;

async function setupDeterministicPage(page: Page): Promise<string[]> {
  const errors: string[] = [];
  await page.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, (route) => {
    route.fulfill({ status: 200, contentType: 'text/css; charset=utf-8', body: '' });
  });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(`console.error: ${msg.text()}`);
    }
  });
  return errors;
}

test.describe('Dracs Apps smoke suite', () => {
  test('renders all 20 app links with secure attributes and accurate category filters', async ({ page }) => {
    const errors = await setupDeterministicPage(page);
    await page.goto('/');

    const portalLinks = page.locator('#portal-grid a.quiet-item');
    await expect(portalLinks).toHaveCount(20);

    for (const app of EXPECTED_APPS) {
      const link = page.locator(`#${app.id}`);
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', app.href);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      await expect(link).toHaveAttribute('data-name', app.name);
    }

    const filterGroup = page.getByRole('group', { name: 'Filter apps' });
    await expect(filterGroup.getByRole('button', { name: /All 20/i })).toHaveAttribute('aria-pressed', 'true');

    await filterGroup.getByRole('button', { name: /Media 4/i }).click();
    await expect(page.locator('#portal-grid a.quiet-item:visible')).toHaveCount(4);

    await filterGroup.getByRole('button', { name: /Trivia 5/i }).click();
    await expect(page.locator('#portal-grid a.quiet-item:visible')).toHaveCount(5);

    await filterGroup.getByRole('button', { name: /Arcade 12/i }).click();
    await expect(page.locator('#portal-grid a.quiet-item:visible')).toHaveCount(12);

    await filterGroup.getByRole('button', { name: /All 20/i }).click();
    await expect(page.locator('#portal-grid a.quiet-item:visible')).toHaveCount(20);

    expect(errors).toEqual([]);
  });

  test('supports keyboard shortcuts 1–9, /, T, and Q', async ({ page }) => {
    const errors = await setupDeterministicPage(page);

    await page.addInitScript(() => {
      const calls: Array<{ url: string; target: string; features: string }> = [];
      (window as unknown as { __opened: typeof calls }).__opened = calls;
      window.open = ((url?: string | URL, target?: string, features?: string) => {
        calls.push({ url: String(url || ''), target: String(target || ''), features: String(features || '') });
        return null;
      }) as typeof window.open;
    });

    await page.goto('/');

    // Keys 1–9 launch portals 1–9 with noopener,noreferrer and show Opening toast (never false Pop-up blocked)
    for (let i = 1; i <= 9; i++) {
      await page.keyboard.press(String(i));
      await expect(page.locator('#status-toast')).toContainText(`Opening ${EXPECTED_APPS[i - 1].name}`);
    }

    const opened = await page.evaluate(
      () => (window as unknown as { __opened: Array<{ url: string; target: string; features: string }> }).__opened
    );
    expect(opened).toHaveLength(9);
    for (let i = 0; i < 9; i++) {
      expect(opened[i]).toEqual({
        url: EXPECTED_APPS[i].href,
        target: '_blank',
        features: 'noopener,noreferrer',
      });
    }

    // '/' focuses search box and filters results; Escape clears and blurs
    const searchBox = page.getByRole('searchbox', { name: 'Filter apps' });
    await page.keyboard.press('/');
    await expect(searchBox).toBeFocused();
    await searchBox.fill('Clash Deck');
    await expect(page.locator('#portal-grid a.quiet-item:visible')).toHaveCount(1);
    await expect(page.locator('#portal-20')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(searchBox).toHaveValue('');
    await expect(page.locator('#portal-grid a.quiet-item:visible')).toHaveCount(20);
    await page.keyboard.press('Escape');
    await expect(searchBox).not.toBeFocused();

    // 'T' toggles the theme switcher popover open and closed
    const themePopover = page.locator('#theme-popover');
    await expect(themePopover).toBeHidden();
    await page.keyboard.press('t');
    await expect(themePopover).toBeVisible();
    await page.keyboard.press('t');
    await expect(themePopover).toBeHidden();

    // 'Q' rotates the active theme quote
    const quoteEl = page.locator('#theme-quote');
    const beforeQuote = (await quoteEl.textContent())?.trim();
    await page.keyboard.press('q');
    await expect(quoteEl).not.toHaveText(beforeQuote || '');

    expect(errors).toEqual([]);
  });

  test('switches themes, persists selection, and safely handles tampered localStorage', async ({ page }) => {
    const errors = await setupDeterministicPage(page);
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter');
    await page.getByRole('button', { name: 'Switch theme' }).click();

    const themePopover = page.locator('#theme-popover');
    await expect(themePopover).toBeVisible();
    await themePopover.getByRole('button', { name: /Interstellar/i }).click();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'interstellar');
    await expect(page.locator('#active-theme-label')).toHaveText('Interstellar');
    await expect(page.locator('#theme-kicker')).toHaveText('Interstellar · 2014');
    await expect(themePopover).toBeHidden();

    // Persists across reload
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'interstellar');
    await expect(page.locator('#active-theme-label')).toHaveText('Interstellar');

    // Switch to Jujutsu Kaisen
    await page.getByRole('button', { name: 'Switch theme' }).click();
    await themePopover.getByRole('button', { name: /Jujutsu Kaisen/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'jjk');

    // Tampered prototype-key and out-of-range localStorage must fail safe to winter
    await page.evaluate(() => {
      window.localStorage.setItem('dracs_apps_theme_v1', 'constructor');
      window.localStorage.setItem('dracs_apps_quote_idx_v1', '{"__proto__":{"polluted":true},"winter":999,"bad":1}');
      window.localStorage.setItem('dracs_apps_bg_blur_v1', 'Infinity');
    });
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'winter');
    await expect(page.locator('#active-theme-label')).toHaveText('Winter');
    await expect(page.locator('#blur-value')).toHaveText('4px');
    await expect(page.locator('#theme-quote')).not.toBeEmpty();

    expect(errors).toEqual([]);
  });

  test('preserves gentle opacity transitions under reduced motion and rejects spoofed custom videos', async ({ page }) => {
    const errors = await setupDeterministicPage(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    // Reduced-motion transitions use gentle opacity fades instead of abrupt 0s cuts
    const motionSpecs = await page.evaluate(() => {
      const read = (sel: string) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const cs = window.getComputedStyle(el);
        return {
          transitionProperty: cs.transitionProperty,
          transitionDuration: cs.transitionDuration,
          transform: cs.transform,
        };
      };
      return {
        item: read('.quiet-item'),
        arrow: read('.item-arrow'),
        toast: read('.status-toast'),
        popover: read('.editorial-popover'),
      };
    });

    expect(motionSpecs.item?.transitionProperty).toBe('opacity');
    expect(motionSpecs.item?.transitionDuration).not.toBe('0s');
    expect(motionSpecs.arrow?.transitionProperty).toBe('opacity');
    expect(motionSpecs.arrow?.transform).toBe('none');
    expect(motionSpecs.toast?.transitionProperty).toBe('opacity');
    expect(motionSpecs.toast?.transform).toBe('none');
    expect(motionSpecs.popover?.transitionDuration).not.toBe('0s');

    // Spoofed MP4 bytes must be rejected by magic-byte verification
    await page.getByRole('button', { name: 'Backdrop and audio settings' }).click();
    await page.locator('#video-file-input').setInputFiles({
      name: 'fake.mp4',
      mimeType: 'video/mp4',
      buffer: Buffer.from('<html>not a real video</html>'),
    });
    await expect(page.locator('#status-toast')).toContainText('Invalid or unsupported video file');

    expect(errors).toEqual([]);
  });
});

test.describe('Dracs Apps mobile viewport layout', () => {
  test.use({ isMobile: true, hasTouch: true });

  for (const vp of [
    { label: 'standard phone 390x844', width: 390, height: 844 },
    { label: 'compact phone 375x667', width: 375, height: 667 },
  ]) {
    test(`fits all 20 apps and footer cleanly with zero scroll on ${vp.label}`, async ({ page }) => {
      const errors = await setupDeterministicPage(page);
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');

      await expect(page.locator('#portal-grid a.quiet-item')).toHaveCount(20);

      const metrics = await page.evaluate(() => {
        const doc = document.documentElement;
        const first = document.getElementById('portal-1')?.getBoundingClientRect();
        const last = document.getElementById('portal-20')?.getBoundingClientRect();
        const footer = document.querySelector('.site-footer')?.getBoundingClientRect();
        const filters = document.querySelector('.index-filters')?.getBoundingClientRect();
        const arcadeBtn = document.querySelector('.filter-link[data-filter="games"]')?.getBoundingClientRect();
        const search = document.querySelector('.search-field')?.getBoundingClientRect();
        return {
          innerWidth: window.innerWidth,
          innerHeight: window.innerHeight,
          scrollWidth: doc.scrollWidth,
          scrollHeight: doc.scrollHeight,
          firstTop: first?.top ?? -1,
          lastBottom: last?.bottom ?? Infinity,
          footerBottom: footer?.bottom ?? Infinity,
          arcadeRight: arcadeBtn?.right ?? Infinity,
          filtersRight: filters?.right ?? 0,
          searchLeft: search?.left ?? 0,
        };
      });

      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth);
      expect(metrics.scrollHeight).toBeLessThanOrEqual(metrics.innerHeight);
      expect(metrics.firstTop).toBeGreaterThan(0);
      expect(metrics.lastBottom).toBeLessThanOrEqual(metrics.innerHeight);
      expect(metrics.footerBottom).toBeLessThanOrEqual(metrics.innerHeight);
      expect(metrics.arcadeRight).toBeLessThanOrEqual(metrics.filtersRight + 1);
      expect(metrics.filtersRight).toBeLessThanOrEqual(metrics.searchLeft);

      expect(errors).toEqual([]);
    });
  }
});
