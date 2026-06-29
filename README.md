# 🚀 TestSphere QA Automation Framework

A robust end-to-end QA Automation Framework built using **Playwright** and **JavaScript** following the **Page Object Model (POM)** design pattern. This framework automates functional testing of the PTU Examination Portal and integrates reporting and defect management tools for efficient test execution.

---

## 📌 Project Overview

This project demonstrates a scalable automation testing framework capable of validating core functionalities of a web application using Playwright.

The framework follows industry best practices by implementing:
- Page Object Model (POM)
- Reusable page classes
- Modular test scripts
- Allure Reporting
- Jira Bug Integration
- Session-based authentication

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Playwright | Browser Automation |
| JavaScript | Test Scripting |
| Node.js | Runtime Environment |
| npm | Package Management |
| Allure Report | Test Reporting |
| Jira REST API | Bug Creation |
| Git & GitHub | Version Control |

---

## ✨ Features

- Automated Login
- Dashboard Validation
- Student Profile Testing
- Old Question Paper Verification
- Bank Transactions Validation
- Logout Functionality
- Page Object Model Architecture
- Allure HTML Reports
- Automatic Jira Bug Creation on Test Failure
- Session-Based Authentication
- Modular & Reusable Framework

---

## 📁 Project Structure

```
TestSphere-QA-Framework
│
├── .github/
│   └── workflows/
│
├── tests/
│   ├── page_class/
│   └── test_class/
│
├── utils/
│   ├── jira.js
│   ├── customreporter.js
│   └── testdata.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── run-tests.bat
└── README.md
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/Jasleen01-hash/Testsphere-QA-Framework.git
```

Move into the project directory:

```bash
cd Testsphere-QA-Framework
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## ▶️ Running the Tests

Run all tests:

```bash
npx playwright test
```

Run a specific test:

```bash
npx playwright test tests/test_class/1_login.spec.js
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

---

## 📊 Generate Allure Report

Generate report:

```bash
allure generate allure-results --clean -o allure-report
```

Open report:

```bash
allure open allure-report
```

---

## 🐞 Jira Integration

The framework supports automatic Jira bug creation whenever a test fails.

Configure the following before execution:

- Jira Base URL
- Email Address
- API Token
- Project Key

**Note:** Never commit real API tokens or credentials to a public repository.

---

## 📈 Test Coverage

The framework automates the following modules:

- Login
- Dashboard
- Student Profile
- Old Question Papers
- Bank Transactions
- Logout

---

## 📷 Reports

The framework generates:

- Playwright HTML Report
- Allure Report
- Jira Bug (on failure)

---

## 🚀 Future Enhancements

- Cross-Browser Execution
- Parallel Test Execution
- CI/CD with GitHub Actions
- Environment Configuration
- Data-Driven Testing
- Excel/CSV Integration
- Docker Support

---

## 👩‍💻 Author

**Jasleen Kaur**

GitHub: https://github.com/Jasleen01-hash

---

## 📄 License

This project is created for educational purposes and portfolio demonstration.
