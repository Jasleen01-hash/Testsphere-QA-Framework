const { test, expect } = require('@playwright/test');
const OldQuestionPaperPage = require('../page_class/4_oldquestionpaper');
const session = require('../../auth/session.json');

test.beforeEach(async ({ page }) => {
    await page.addInitScript((sessionData) => {
        sessionStorage.setItem('sessionId', sessionData.sessionId);
        sessionStorage.setItem('IsPassChange', sessionData.isPassChange);
    }, session.sessionStorage);
});

// TC01 - Page loads
test('TC01 - Old Question Paper page should load', async ({ page }) => {
    const qp = new OldQuestionPaperPage(page);
    await qp.goto();

    await expect(page).not.toHaveURL(/login/i);
    await expect(qp.pageTitle).toBeVisible();
    console.log('✅ TC01 Passed - Page loaded');
});

// TC02 - URL is correct
test('TC02 - Page URL should be correct', async ({ page }) => {
    const qp = new OldQuestionPaperPage(page);
    await qp.goto();

    await expect(page).toHaveURL(/OldQuestionPaper/i);
    console.log('✅ TC02 Passed - URL verified');
});

// TC03 - Semester dropdown works
test('TC03 - Semester dropdown should be selectable', async ({ page }) => {
    const qp = new OldQuestionPaperPage(page);
    await qp.goto();

    await qp.selectSemester('3');
    await expect(page.locator('text=Scheme')).toBeVisible();
    console.log('✅ TC03 Passed - Semester selected');
});

// TC04 - Scheme dropdown loads after semester selection
test('TC04 - Scheme dropdown should load after selecting semester', async ({ page }) => {
    const qp = new OldQuestionPaperPage(page);
    await qp.goto();

    await qp.selectSemester('3');
    await qp.selectScheme('B.Tech. (Computer Science & Engineering),Semester-3,2018');

    await expect(qp.digitalElectronics).toBeVisible({ timeout: 10000 });
    await expect(qp.dataStructure).toBeVisible();
    console.log('✅ TC04 Passed - Subjects loaded after scheme selection');
});

// TC05 - All subjects visible after selection
test('TC05 - All subjects should be visible after selection', async ({ page }) => {
    const qp = new OldQuestionPaperPage(page);
    await qp.goto();

    await qp.selectSemester('3');
    await qp.selectScheme('B.Tech. (Computer Science & Engineering),Semester-3,2018');

    await expect(qp.oop).toBeVisible({ timeout: 10000 });
    await expect(qp.mathematics).toBeVisible();
    console.log('✅ TC05 Passed - All subjects visible');
});