class BankTransactionsPage {
    constructor(page) {
        this.page = page;

        // Page title
        this.pageTitle = page.locator('text=Bank Transactions');

        // Transaction status
        this.paymentSuccessful = page.locator('text=Payment Successful').first();
        this.paymentFailed = page.locator('text=Payment Failed').first();

        // Transaction details
        this.transactionDate = page.locator('text=Transaction Date').first();
        this.bankResponseDate = page.locator('text=Bank Response Date').first();

        // Footer
        this.footer = page.locator('text=Copyright © IK Gujral Punjab Technical University 2026.');
    }

    async goto() {
        await this.page.goto('https://www.ptuexam.com/Webportal/BankTransaction', {
            timeout: 120000,
            waitUntil: 'domcontentloaded'
        });
        await this.page.waitForLoadState('networkidle', { timeout: 120000 });
    }
}

module.exports = BankTransactionsPage;