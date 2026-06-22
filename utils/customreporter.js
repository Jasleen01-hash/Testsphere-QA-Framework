const { createJiraBug } = require('./jira');

class CustomReporter {
    constructor() {
        this.passed = 0;
        this.failed = 0;
        this.failedTests = [];
    }

    onTestEnd(test, result) {
        if (result.status === 'passed') {
            this.passed++;
            console.log(`✅ PASSED: ${test.title}`);
        } else if (result.status === 'failed') {
            this.failed++;
            const errorMessage = result.error?.message || 'Unknown error';
            this.failedTests.push({
                name: test.title,
                error: errorMessage
            });
            console.log(`❌ FAILED: ${test.title}`);
            console.log(`   Error: ${errorMessage}`);

            // Create Jira bug automatically
            createJiraBug(test.title, errorMessage);
        }
    }

    onEnd() {
        console.log('\n==========================================');
        console.log('         TEST EXECUTION SUMMARY');
        console.log('==========================================');
        console.log(`✅ Passed : ${this.passed}`);
        console.log(`❌ Failed : ${this.failed}`);
        console.log(`📊 Total  : ${this.passed + this.failed}`);

        if (this.failedTests.length > 0) {
            console.log('\n❌ Failed Tests:');
            this.failedTests.forEach((t, i) => {
                console.log(`   ${i + 1}. ${t.name}`);
            });
        } else {
            console.log('\n🎉 All tests passed!');
        }
        console.log('==========================================\n');
    }
}

module.exports = CustomReporter;