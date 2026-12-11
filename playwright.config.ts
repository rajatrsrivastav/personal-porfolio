import { defineConfig } from '@playwright/test';

const local = 'http://127.0.0.1:3217';
const preview = process.env.PORTFOLIO_TEST_URL;
const sizes = { mobile: { width: 390, height: 844 }, desktop: { width: 1440, height: 900 } } as const;
const engines = ['chromium', 'firefox', 'webkit'] as const;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 3,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: preview || local,
    storageState: process.env.PORTFOLIO_STORAGE_STATE,
    reducedMotion: 'reduce',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: engines.flatMap(browserName => Object.entries(sizes).map(([name, viewport]) => ({
    name: `${browserName}-${name}`,
    testIgnore: browserName === 'chromium' ? undefined : '**/accessibility.spec.ts',
    use: { browserName, viewport, hasTouch: name === 'mobile', isMobile: name === 'mobile' && browserName !== 'firefox' },
  }))),
  webServer: preview ? undefined : {
    command: 'npm start -- --hostname 127.0.0.1 --port 3217',
    url: local,
    reuseExistingServer: !process.env.CI,
  },
});
