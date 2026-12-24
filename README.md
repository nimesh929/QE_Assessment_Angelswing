# EMI Calculator – Cypress Automation

## 1. Project Overview

| Field | Details |
|---|---|
| Project Name | EMI Calculator Automation |
| Application | [EMI Calculator](https://emicalculator.net/) |
| Automation Tool | Cypress |
| Programming Language | JavaScript |
| Testing Type | Functional, UI, Regression |
| Test Framework | Mocha |
| Assertion Library | Chai |

## 2. Application Architecture

| Component | Description |
|---|---|
| User Interface | Provides input fields and sliders for loan amount, interest rate, and loan tenure. |
| Input Handling | Captures user inputs and handles changes made through sliders and input fields. |
| Calculation Engine | Calculates monthly EMI, total interest payable, and total payment. |
| Data Processing | Generates principal and interest breakdowns and year-wise repayment details. |
| Visualization Layer | Displays calculated results through charts and repayment tables. |
| Export Functionality | Enables users to download repayment details in Excel format. |

| Application Workflow |
|---|
| User Input |
| ↓ |
| Input Handling |
| ↓ |
| EMI Calculation |
| ↓ |
| Data Processing |
| ↓ |
| Charts and Repayment Tables |
| ↓ |
| Excel Export |


## 3. Automated Test Scenarios

| S.N. | Test Scenario | Description |
|---|---|---|
| 1 | Loan Amount Slider | Update loan amount using the slider and validate the updated value. |
| 2 | Interest Rate Slider | Change interest rate and verify the calculated EMI. |
| 3 | Loan Tenure Slider | Update loan tenure and validate the resulting EMI. |
| 4 | EMI Calculation | Recalculate EMI using the mathematical formula and compare it with the application result. |
| 5 | Chart Validation | Verify that chart values match the expected loan breakdown. |
| 6 | Table Validation | Validate year-wise principal, interest, and outstanding balance values. |
| 7 | Excel Download | Download the Excel report and validate the exported file. |

## 4. Prerequisites

| Requirement | Details |
|---|---|
| Node.js | LTS version recommended |
| npm | Installed with Node.js |
| Cypress | Installed as a project dependency |
| Browser | Chrome or another Cypress-supported browser |

## 5. Installation and Execution

| Step | Command | Description |
|---|---|---|
| 1 | `git clone <repository-url>` | Clone the repository. |
| 2 | `cd <project-folder>` | Navigate to the project directory. |
| 3 | `npm install` | Install project dependencies. |
| 4 | `npx cypress open` | Open Cypress Test Runner. |
| 5 | `npx cypress run` | Execute tests in headless mode. |
| 6 | `npx cypress run --browser chrome` | Execute tests using Chrome. |

## 6. Regression Testing Strategy

| Priority | Test Area | Regression Approach |
|---|---|---|
| High | EMI Calculation | Validate EMI after changes to loan amount, interest rate, and tenure. |
| High | Slider Functionality | Verify minimum, maximum, and intermediate slider values. |
| High | Chart and Table | Validate consistency between calculated values, charts, and tables. |
| Medium | Excel Export | Verify downloaded report and exported financial values. |
| Medium | UI Validation | Check input fields, labels, formatting, and displayed values. |
| Medium | Boundary Testing | Test minimum, maximum, zero, and invalid input values where supported. |
