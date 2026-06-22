const { test, expect } = require('@playwright/test');
const DashboardPage = require('../page_class/2_dashboard');
const session = require('../../auth/session.json');

test.beforeEach(async ({ page }) => {
    await page.addInitScript((sessionData) => {
        sessionStorage.setItem('sessionId', sessionData.sessionId);
        sessionStorage.setItem('IsPassChange', sessionData.isPassChange);
    }, session.sessionStorage);
});

// TC01 - Dashboard loads
test('TC01 - Dashboard should load successfully', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    await expect(page).not.toHaveURL(/login/i);
    await expect(dashboard.welcomeText).toBeVisible();
    console.log('✅ TC01 Passed - Dashboard loaded');
});

// TC02 - Student profile card
test('TC02 - Student profile card should show correct details', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    await expect(dashboard.studentName).toBeVisible();
    await expect(dashboard.studentId).toBeVisible();
    await expect(dashboard.university).toBeVisible();
    await expect(dashboard.course).toBeVisible();
    console.log('✅ TC02 Passed - Profile card verified');
});

// TC03 - Announcements section
test('TC03 - Latest Announcements section should be visible', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    await expect(dashboard.announcementsSection).toBeVisible();
    console.log('✅ TC03 Passed - Announcements visible');
});

// TC04 - Documents section
test('TC04 - Latest Documents section should be visible', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    await expect(dashboard.documentsSection).toBeVisible();
    console.log('✅ TC04 Passed - Documents visible');
});

// TC05 - All sections present
test('TC05 - All dashboard sections should be present', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.goto();

    await expect(dashboard.announcementsSection).toBeVisible();
    await expect(dashboard.documentsSection).toBeVisible();
    await expect(dashboard.hotLinksSection).toBeVisible();
    await expect(dashboard.enquirySection).toBeVisible();
    await expect(dashboard.progressSection).toBeVisible();
    console.log('✅ TC05 Passed - All sections present');
});