const axios = require('axios');

const JIRA_CONFIG = {
    baseURL: 'https://ptu-qa-framework.atlassian.net',
    email: 'jasleenarora0101@gmail.com',
    apiToken: 'YOUR_JIRA_API_TOKEN',
    projectKey: 'KAN'
};

async function createJiraBug(testName, errorMessage) {
    try {
        const response = await axios.post(
            `${JIRA_CONFIG.baseURL}/rest/api/3/issue`,
            {
                fields: {
                    project: { key: JIRA_CONFIG.projectKey },
                    summary: `Test Failed: ${testName}`,
                    description: {
                        type: 'doc',
                        version: 1,
                        content: [
                            {
                                type: 'paragraph',
                                content: [
                                    {
                                        type: 'text',
                                        text: `Test: ${testName}\n\nError: ${errorMessage}`
                                    }
                                ]
                            }
                        ]
                    },
                    issuetype: { name: 'Bug' }
                }
            },
            {
                auth: {
                    username: JIRA_CONFIG.email,
                    password: JIRA_CONFIG.apiToken
                },
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
        console.log(`🐛 Jira bug created: ${response.data.key}`);
        return response.data.key;
    } catch (error) {
        console.log(`❌ Failed to create Jira bug: ${error.message}`);
    }
}

module.exports = { createJiraBug };