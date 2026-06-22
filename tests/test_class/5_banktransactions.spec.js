const { test, expect } = require('@playwright/test');
const BankTransactionsPage = require('../page_class/5_banktransactions');
const session = require('../../auth/session.json');

test.beforeEach(async ({ page }) => {
    await page.addInitScript((sessionData) => {
        sessionStorage.setItem('sessionId', sessionData.sessionId);
        sessionStorage.setItem('IsPassChange', sessionData.isPassChange);
    }, session.sessionStorage);
});

// TC01 - Page loads
test('TC01 - Bank Transactions page should load', async ({ page }) => {
    const bank = new BankTransactionsPage(page);
    await bank.goto();

    await expect(page).not.toHaveURL(/login/i);
    await expect(bank.pageTitle).toBeVisible();
    console.log('✅ TC01 Passed - Bank Transactions page loaded');
});

// TC02 - URL is correct
test('TC02 - Page URL should be correct', async ({ page }) => {
    const bank = new BankTransactionsPage(page);
    await bank.goto();

    await expect(page).toHaveURL(/BankTransaction/i);
    console.log('✅ TC02 Passed - URL verified');
});

// TC03 - Payment Successful transaction visible
test('TC03 - Payment Successful transaction should be visible', async ({ page }) => {
    const bank = new BankTransactionsPage(page);
    await bank.goto();

    await expect(bank.paymentSuccessful).toBeVisible();
    console.log('✅ TC03 Passed - Payment Successful transaction verified');
});

// TC04 - Payment Failed transaction visible
test('TC04 - Payment Failed transaction should be visible', async ({ page }) => {
    const bank = new BankTransactionsPage(page);
    await bank.goto();

    await expect(bank.paymentFailed).toBeVisible();
    console.log('✅ TC04 Passed - Payment Failed transaction verified');
});

// TC05 - Transaction date and bank response date visible
test('TC05 - Transaction details should be visible', async ({ page }) => {
    const bank = new BankTransactionsPage(page);
    await bank.goto();

    await expect(bank.transactionDate).toBeVisible();
    await expect(bank.bankResponseDate).toBeVisible();
    console.log('✅ TC05 Passed - Transaction details verified');
});