class LogoutPage {
    constructor(page) {
        this.page = page;

        // Profile icon top right
        this.profileIcon = page.locator('header button').last();

        // Dropdown options
        this.changePasswordOption = page.locator('text=ChangePassword');
        this.logoutOption = page.locator('text=Log Out');

        // Login page elements after logout
        this.signInTitle = page.locator('h1:has-text("Sign in")');
        this.userIdField = page.locator('//input[@id="username"]');
    }

    async goto() {
        await this.page.goto('https://www.ptuexam.com/Webportal/', {
            timeout: 120000,
            waitUntil: 'domcontentloaded'
        });
        await this.page.waitForLoadState('networkidle', { timeout: 120000 });
    }

    async clickProfileIcon() {
        await this.profileIcon.click();
    }

    async clickLogout() {
        await this.profileIcon.click();
        await this.logoutOption.click();
        await this.page.waitForURL(/login/i, { timeout: 30000 });
        await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    }
}

module.exports = LogoutPage;