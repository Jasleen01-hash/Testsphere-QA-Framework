const testdata = require('../../utils/testdata');
class LoginPage {
    constructor(page) {
        this.page = page;

        // Login page locators
        this.username = page.locator('//input[@id="username"]');
        this.password = page.locator('//input[@id="password"]');
        this.loginButton = page.locator('//button[@type="submit"]');
        this.resetPasswordLink = page.locator('text=Reset Password').first();
        this.announcementsButton = page.locator('text=ANNOUCEMENTS');

        // Reset password page locators
        this.resetPageTitle = page.locator('h6').filter({ hasText: 'Reset Password' });
        this.userIdField = page.locator('input').nth(0);
        this.mobileField = page.locator('input').nth(1);
        this.emailField = page.locator('input').nth(2);
        this.dobField = page.locator('input').nth(3);
        this.userIdError = page.locator('text=User Id is Compulsory');


        // Announcements page locators
        this.announcementsTitle = page.locator('text=Latest Announcement(s)');

        // Invalid login popup
        this.invalidCredentialsPopup = page.locator('text=Invalid Credentials!!');
        this.invalidCredentialsMessage = page.locator('text=User credential not matched');
        this.okButton = page.locator('button:has-text("OK")');
    }

    async gotoLoginPage() {
        await this.page.goto(testdata.urls.login, {
            timeout: 120000,
            waitUntil: 'domcontentloaded'
        });
        await this.page.waitForLoadState('networkidle', { timeout: 60000 });
    }

    async enterUsername(username) {
        await this.username.fill(username);
    }

    async enterPassword(password) {
        await this.password.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async clickResetPassword() {
        await this.resetPasswordLink.click();
    }

    async clickAnnouncements() {
        await this.announcementsButton.click();
    }
}

module.exports = LoginPage;