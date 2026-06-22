class OldQuestionPaperPage {
    constructor(page) {
        this.page = page;

        // Page title
        this.pageTitle = page.locator('text=Old Question Paper');

        // Dropdowns
        this.semesterDropdown = page.locator('div').filter({ hasText: /^Semester$/ }).locator('..').first();
        this.schemeDropdown = page.locator('div').filter({ hasText: /^Scheme$/ }).locator('..').first();

        // Subject items after selection
        this.digitalElectronics = page.locator('text=Digital Electronics');
        this.dataStructure = page.locator('text=Data structure & Algorithms');
        this.oop = page.locator('text=Object Oriented Programming');
        this.mathematics = page.locator('text=Mathematics-III');

        // Footer
        this.footer = page.locator('text=Copyright © IK Gujral Punjab Technical University 2026.');
    }

    async goto() {
        await this.page.goto('https://www.ptuexam.com/Webportal/OldQuestionPaper', {
            timeout: 120000,
            waitUntil: 'domcontentloaded'
        });
        await this.page.waitForLoadState('networkidle', { timeout: 120000 });
    }

    async selectSemester(semester) {
        await this.page.locator('div[role="button"]').first().click();
        await this.page.locator(`li:has-text("${semester}")`).first().click();
    }

    async selectScheme(scheme) {
        await this.page.locator('div[role="button"]').nth(1).click();
        await this.page.locator(`li:has-text("${scheme}")`).first().click();
    }
}

module.exports = OldQuestionPaperPage;