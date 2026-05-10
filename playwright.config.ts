import { PlaywrightTestConfig, devices } from '@playwright/test';

const config: PlaywrightTestConfig = {
  testDir: './tests',

  timeout: 60000,

  use: {
    baseURL: "https://www.testmuai.com/selenium-playground",
    headless: false,
    screenshot: "on",
    video: "on",
    trace: "on"
  },

  reporter: [
    ['dot'],
    ['json', {
      outputFile: 'jsonReport/jsonReport.json'
    }],
    ['html', {
      open: 'never'
    }]
  ],

  projects: [
    {
      name: 'Chrome-Windows',
      use: {
        browserName: 'chromium',
        ...devices['Desktop Chrome']
      }
    },
    {
      name: 'Firefox-Linux',
      use: {
        browserName: 'firefox',
        ...devices['Desktop Firefox']
      }
    }

    // {
    //   name: 'Windows-Chrome',
    //   use: {
    //     connectOptions: {
    //       wsEndpoint:
    //         `wss://cdp.lambdatest.com/playwright?capabilities=` +
    //         encodeURIComponent(JSON.stringify({
    //           browserName: 'Chrome',
    //           browserVersion: 'latest',
    //           'LT:Options': {
    //             platform: 'Windows 10',
    //             user: process.env.LT_USERNAME,
    //             accessKey: process.env.LT_ACCESS_KEY,
    //             build: 'Playwright 102 Assignment',
    //             name: 'Windows Chrome Test'
    //           }
    //         }))
    //     }
    //   }
    // },

    // {
    //   name: 'Linux-Firefox',
    //   use: {
    //     connectOptions: {
    //       wsEndpoint:
    //         `wss://cdp.lambdatest.com/playwright?capabilities=` +
    //         encodeURIComponent(JSON.stringify({
    //           browserName: 'Firefox',
    //           browserVersion: 'latest',
    //           'LT:Options': {
    //             platform: 'Linux',
    //             user: process.env.LT_USERNAME,
    //             accessKey: process.env.LT_ACCESS_KEY,
    //             build: 'Playwright 102 Assignment',
    //             name: 'Linux Firefox Test'
    //           }
    //         }))
    //     }
    //   }
    // }
  ]
};

export default config;