// // @ts-check
// const { defineConfig, devices } = require('@playwright/test');

// module.exports = defineConfig({

//     testDir: './tests',
//     timeout: 120000,          // ← global test timeout (2 mins)
    
//     use: {
//         headless: false,      // must be headed for manual captcha
//         navigationTimeout: 60000,  // ← page.goto gets 60s to load
//         actionTimeout: 30000,
//     },

//     projects: [
//         { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
//         // Comment out firefox & webkit for now — test on one browser first
//         // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
//         // { name: 'webkit',  use: { ...devices['Desktop Safari'] }  },
//     ],
// });



const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    timeout: 120000,
    fullyParallel: false,
    workers: 1,
    reporter:[ ['html',{}], 
        ['./utils/customreporter.js'],
        ['allure-playwright']
    ],
    use: {
        headless: false,
        navigationTimeout: 60000,
        actionTimeout: 30000,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
    },
    projects: [
        { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    ],
});