class StudentProfilePage {
    constructor(page) {
        this.page = page;

        this.pageTitle = page.locator('h2:has-text("Student Profile")');
        this.studentName = page.locator('h2:has-text("Jasleen Kaur")');
        this.university = page.locator('span:has-text("I.K. Gujral Punjab Technical University Main Campus, Kapurthala")');
        this.course = page.locator('span:has-text("B.Tech. (Computer Science & Engineering)")');
        this.admission = page.locator('span:has-text("2022 / Normal Addmission")');
        this.fatherName = page.locator('span:has-text("Rajpal Singh")');
        this.motherName = page.locator('span:has-text("Seema Rani")');
        this.phone = page.locator('span:has-text("8360219192")');
    }

    async goto() {
        await this.page.goto('https://www.ptuexam.com/Webportal/StudentProfile', {
            timeout: 120000,
            waitUntil: 'domcontentloaded'
        });
        await this.page.waitForLoadState('networkidle', { timeout: 120000 });
    }
}

module.exports = StudentProfilePage;