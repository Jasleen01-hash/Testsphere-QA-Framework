const testdata = require('../../utils/testdata');
const { test, expect } = require('@playwright/test');
const LoginPage = require('../page_class/1_login');

// TC01 - Valid login with manual captcha
test('TC01 - Valid login should redirect to dashboard', async ({ page }) => {
    test.setTimeout(120000);

    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.enterUsername(testdata.validUser.username);
    await login.enterPassword(testdata.validUser.password);

    console.log('>> Solve captcha manually then click Login');

    await page.waitForURL(/ptuexam\.com\/Webportal/i, { timeout: 90000 });
    await page.waitForLoadState('networkidle', { timeout: 60000 });

    await expect(page).not.toHaveURL(/login/i);
    console.log('✅ TC01 Passed - Login successful');
});

// TC02 - Reset Password page opens
test('TC02 - Reset Password link should open reset page', async ({ page }) => {
    test.setTimeout(60000);

    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.clickResetPassword();

    await expect(page).toHaveURL(/ResetPassword/i);
    await expect(login.resetPageTitle).toBeVisible();
    console.log('✅ TC02 Passed - Reset Password page opened');
});

// TC03 - Reset Password form fields visible
test('TC03 - Reset Password form should show all fields', async ({ page }) => {
    test.setTimeout(60000);

    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.clickResetPassword();

    await expect(login.userIdField).toBeVisible();
    await expect(login.mobileField).toBeVisible();
    await expect(login.emailField).toBeVisible();
    await expect(login.dobField).toBeVisible();
    console.log('✅ TC03 Passed - All reset password fields visible');
});

// TC04 - Reset Password validation error
test('TC04 - Reset Password should show error when UserId is empty', async ({ page }) => {
    test.setTimeout(60000);

    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.clickResetPassword();

    // Click submit without filling anything
    await page.locator('button[type="submit"]').click();

    await expect(login.userIdError).toBeVisible();
    console.log('✅ TC04 Passed - Validation error shown');
});

// TC05 - Announcements page opens
test('TC05 - Announcements button should open announcements page', async ({ page }) => {
    test.setTimeout(60000);

    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.clickAnnouncements();

    await expect(page).toHaveURL(/PublicAnnoucements/i);
    await expect(login.announcementsTitle).toBeVisible();
    console.log('✅ TC05 Passed - Announcements page opened');
});

// TC06 - Invalid credentials shows popup
test('TC06 - Invalid credentials should show error popup', async ({ page }) => {
    test.setTimeout(120000);

    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.enterUsername(testdata.invalidUser.username);
    await login.enterPassword(testdata.invalidUser.password);


    console.log('>> Enter any captcha value and click Login');

    await page.waitForTimeout(30000); // wait for manual captcha + click

    await expect(login.invalidCredentialsPopup).toBeVisible({ timeout: 10000 });
    await expect(login.invalidCredentialsMessage).toBeVisible();
    console.log('✅ TC06 Passed - Invalid credentials error shown');
});