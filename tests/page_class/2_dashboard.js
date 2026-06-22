class DashboardPage {
    constructor(page) {
        this.page = page;

        // Fixed - more specific locators
        this.welcomeText = page.locator('h2:has-text("Welcome")');
        this.studentName = page.locator('text=Jasleen Kaur');
        this.studentId = page.locator('text=2224394');
        this.university = page.locator('span:has-text("I.K. Gujral Punjab Technical University Main Campus, Kapurthala")');
        this.course = page.locator('span:has-text("B.Tech. (Computer Science & Engineering)")');

        // Section locators
        this.announcementsSection = page.locator('text=Latest Announcement(s)');
        this.documentsSection = page.locator('text=Latest Document(s)');
        this.hotLinksSection = page.locator('text=Hot Links');
        this.enquirySection = page.locator('text=Latest Enquiry(s)');
        this.progressSection = page.locator('text=Progress Calculator');
    }

    async goto() {
        await this.page.goto('https://www.ptuexam.com/Webportal/', {
            timeout: 120000,
            waitUntil: 'domcontentloaded'
        });
        await this.page.waitForLoadState('networkidle', { timeout: 120000 });
    }
}

module.exports = DashboardPage;