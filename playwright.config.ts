
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: 1,

  workers: 2,

  timeout: 30000,

  expect: {
    timeout: 5000,
  },

  reporter: 'html',

  use: {
    baseURL: 'https://www.saucedemo.com',

    headless: true,

    viewport: { width: 1280, height: 720 },

    actionTimeout: 10000,

    navigationTimeout: 15000,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
  ],

});
