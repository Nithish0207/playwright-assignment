# Playwright 102 Assignment – TestMu AI Playground

This repository contains the solution for the **Playwright 102 Assignment**, implementing automated UI test scenarios for the **TestMu AI Selenium Playground** using **Playwright + TypeScript**, executed on **HyperExecute cloud grid**.

---

## Project Overview

This assignment covers:

- Writing Playwright end-to-end test cases
- Running tests in parallel
- HyperExecute cloud execution
- Artifacts management
- Environment variable injection
- Secret management
- Dependency caching and pre-steps
- HTML and JSON reporting

---

## Tech Stack

- **Playwright**
- **TypeScript**
- **Node.js**
- **HyperExecute (LambdaTest/TestMu AI)**
- **GitHub**

---

## Test Scenarios Covered

### 1. Simple Form Demo Validation

- Open TestMu AI Selenium Playground
- Navigate to **Simple Form Demo**
- Validate URL contains `simple-form-demo`
- Enter message: `Welcome to TestMu AI`
- Click **Get Checked Value**
- Verify displayed message matches input

---

### 2. Drag & Drop Sliders

- Open **Drag & Drop Sliders**
- Move slider from default value **15** to **95**
- Validate displayed range value is **95**

---

### 3. Input Form Submit Validation

- Open **Input Form Submit**
- Click **Submit** without entering data
- Validate browser error message:
  `Please fill out this field.`
- Fill all required form fields
- Select **United States** from country dropdown
- Submit form
- Validate success message
---

## Project Structure

```bash
Playwright_102_Assignment/
│
├── tests/
│   └── example.spec.ts
│
├── playwright.config.ts
├── hyperexecute.yaml
├── package.json
├── tsconfig.json
│
├── playwright-report/
├── test-results/
├── jsonReport/
│
└── README.md
```

## Run Tests Locally

```bash
npx playwright test
```

### Open HTML Report

```bash
npx playwright show-report
```

---

## HyperExecute Execution

### Run on HyperExecute

```bash
.\hyperexecute.exe --config hyperexecute.yaml
```

---

## HyperExecute Features Used

### Artifacts Management

Generated and stored:

- Screenshots
- HTML reports
- JSON reports
- Test logs

```

---

### Pre Steps & Dependency Caching

Used:

```yaml
pre:
  - npm install
  - npx playwright install
```

---

## Reports Generated

### HTML Report

Located in:

```bash
playwright-report/
```

### JSON Report

Located in:

```bash
jsonReport/jsonReport.json
```

---

## Author

**Nithish S**

Playwright 102 Assignment Submission

Output:
<img width="1917" height="985" alt="image" src="https://github.com/user-attachments/assets/10ed437b-05c2-42ec-a123-91af29260123" />

<img width="1911" height="467" alt="image" src="https://github.com/user-attachments/assets/37c79d64-41b5-48ce-b62b-c7af69f33ec3" />


