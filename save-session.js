const { chromium } = require('@playwright/test');
const fs = require('fs');

(async () => {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    console.log('Opening browser...');

    await page.goto('https://www.ptuexam.com/', { 
        timeout: 120000,
        waitUntil: 'commit'
    });

    console.log('================================================');
    console.log('1. Enter your username and password');
    console.log('2. Solve the captcha');
    console.log('3. Click Login');
    console.log('4. Wait for dashboard to load automatically');
    console.log('================================================');

    // Auto detects dashboard — no manual Enter needed!
    await page.waitForURL(/ptuexam\.com\/Webportal/i, { timeout: 90000 });
    await page.waitForLoadState('networkidle', { timeout: 60000 });

    console.log('✅ Dashboard detected! Saving session...');

    const sessionData = await page.evaluate(() => {
        return {
            sessionId: sessionStorage.getItem('sessionId'),
            isPassChange: sessionStorage.getItem('IsPassChange'),
        };
    });

    if (!fs.existsSync('auth')) fs.mkdirSync('auth');

    const storageState = await context.storageState();
    storageState.sessionStorage = sessionData;
    fs.writeFileSync('auth/session.json', JSON.stringify(storageState, null, 2));

    console.log('✅ Session saved to auth/session.json');
    await browser.close();
})();