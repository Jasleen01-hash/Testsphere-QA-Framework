const { test, expect } = require('@playwright/test');
const LogoutPage = require('../page_class/6_logout');
const session = require('../../auth/session.json');

test.beforeEach(async ({ page }) => {
    await page.addInitScript((sessionData) => {
        sessionStorage.setItem('sessionId', sessionData.sessionId);
        sessionStorage.setItem('IsPassChange', sessionData.isPassChange);
    }, session.sessionStorage);
});

// TC01 - Profile dropdown opens
test('TC01 - Profile icon should open dropdown menu', async ({ page }) => {
    const logout = new LogoutPage(page);
    await logout.goto();

    await logout.clickProfileIcon();

    await expect(logout.changePasswordOption).toBeVisible();
    await expect(logout.logoutOption).toBeVisible();
    console.log('✅ TC01 Passed - Dropdown menu opened');
});

// TC02 - Logout redirects to login page
test('TC02 - Logout should redirect to login page', async ({ page }) => {
    const logout = new LogoutPage(page);
    await logout.goto();

    await logout.clickLogout();

    await expect(page).toHaveURL(/login/i, { timeout: 15000 });
    console.log('✅ TC02 Passed - Redirected to login page');
});

// TC03 - Login page shows Sign in after logout
test('TC03 - Login page should show Sign in after logout', async ({ page }) => {
    const logout = new LogoutPage(page);
    await logout.goto();

    await logout.clickLogout();

    await expect(logout.signInTitle).toBeVisible({ timeout: 15000 });
    console.log('✅ TC03 Passed - Sign in page visible after logout');
});

// TC04 - Login fields visible after logout
test('TC04 - Login fields should be visible after logout', async ({ page }) => {
    const logout = new LogoutPage(page);
    await logout.goto();

    await logout.clickLogout();

    await expect(logout.userIdField).toBeVisible({ timeout: 15000 });
    console.log('✅ TC04 Passed - Login fields visible after logout');
});

// TC05 - Session is cleared after logout
test('TC05 - Session should be cleared after logout', async ({ page }) => {
    const logout = new LogoutPage(page);
    await logout.goto();

    await logout.clickLogout();

    // Verify we are on login page
    await expect(page).toHaveURL(/login/i, { timeout: 15000 });

    // Verify profile icon is no longer visible — user is logged out
    await expect(logout.changePasswordOption).not.toBeVisible();
    console.log('✅ TC05 Passed - Session cleared after logout');
});