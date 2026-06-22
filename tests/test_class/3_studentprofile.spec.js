const { test, expect } = require('@playwright/test');
const StudentProfilePage = require('../page_class/3_studentprofile');
const session = require('../../auth/session.json');

test.beforeEach(async ({ page }) => {
    await page.addInitScript((sessionData) => {
        sessionStorage.setItem('sessionId', sessionData.sessionId);
        sessionStorage.setItem('IsPassChange', sessionData.isPassChange);
    }, session.sessionStorage);
});

// TC01 - Page loads
test('TC01 - Student Profile page should load', async ({ page }) => {
    const profile = new StudentProfilePage(page);
    await profile.goto();

    await expect(page).not.toHaveURL(/login/i);
    await expect(profile.pageTitle).toBeVisible();
    console.log('✅ TC01 Passed - Profile page loaded');
});

// TC02 - Student name visible
test('TC02 - Student name should be visible', async ({ page }) => {
    const profile = new StudentProfilePage(page);
    await profile.goto();

    await expect(profile.studentName).toBeVisible();
    console.log('✅ TC02 Passed - Student name verified');
});

// TC03 - University details
test('TC03 - University and course should be correct', async ({ page }) => {
    const profile = new StudentProfilePage(page);
    await profile.goto();

    await expect(profile.university).toBeVisible();
    await expect(profile.course).toBeVisible();
    await expect(profile.admission).toBeVisible();
    console.log('✅ TC03 Passed - University details verified');
});

// TC04 - Family details
test('TC04 - Father and mother name should be visible', async ({ page }) => {
    const profile = new StudentProfilePage(page);
    await profile.goto();

    await expect(profile.fatherName).toBeVisible();
    await expect(profile.motherName).toBeVisible();
    console.log('✅ TC04 Passed - Family details verified');
});

// TC05 - Contact details
test('TC05 - Phone number should be visible', async ({ page }) => {
    const profile = new StudentProfilePage(page);
    await profile.goto();

    await expect(profile.phone).toBeVisible();
    console.log('✅ TC05 Passed - Contact details verified');
});