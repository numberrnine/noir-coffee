import { defineConfig } from '@playwright/test'

const engines = ['chromium', 'firefox', 'webkit'] as const
const baseURL = 'http://127.0.0.1:4173'

export default defineConfig({
  testDir: './tests/e2e',
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 2,
  timeout: 45_000,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    locale: 'ru-RU',
    timezoneId: 'America/Los_Angeles',
    reducedMotion: 'reduce',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: engines.flatMap((browserName) => [
    {
      name: browserName + '-desktop',
      use: { browserName, viewport: { width: 1440, height: 900 } },
    },
    {
      name: browserName + '-mobile',
      use: {
        browserName,
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        ...(browserName === 'firefox'
          ? {}
          : { isMobile: true, hasTouch: true }),
      },
    },
  ]),
  webServer: {
    command:
      'npm run build && npx vite preview --host 127.0.0.1 --port 4173 --strictPort',
    url: baseURL,
    reuseExistingServer: false,
  },
})
