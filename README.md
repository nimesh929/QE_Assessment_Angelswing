## Architecture of the EMI Calculator
1. Main Architecture Components
Component	Responsibility
Frontend/UI---	Accepts loan details through sliders and input fields.
Input Handling---	Captures loan amount, interest rate, and tenure.
Calculation Engine---	Calculates EMI, total interest, and total repayment.
Amortization Engine---	Generates monthly principal, interest, and outstanding balance.
Visualization--- Displays repayment information through charts and tables.
Excel Export---	Generates a downloadable Excel repayment report.

2. How Data Flows Through the Application
For example, when a user enters:
- Loan amount: ₹50,00,000
- Interest rate: 8.5%
- Tenure: 15 years
The application follows this flow:
1. The user updates the loan parameters through sliders.
2. The application captures the updated input values.
3. The calculation engine calculates monthly EMI.
4. The repayment engine generates monthly principal and interest breakdowns.
5. The application aggregates repayment information year-wise.
6. The results are displayed in the EMI summary, chart, and table.
7. The Excel export functionality generates a downloadable repayment report.

## Steps to install and run the tests
# Cypress Automation – Home Loan EMI Calculator

This project contains Cypress automation tests for [EMI Calculator](https://emicalculator.net/), covering slider interactions, EMI calculation validation, chart/table consistency, and Excel export validation.

## Prerequisites

- Node.js and npm installed.
- Google Chrome browser (for Chrome execution).

## Installation

Install project dependencies:

```bash
npm install
```

Verify Cypress installation:

```bash
npx cypress verify
```

## Execute Tests

**1. Open Cypress Test Runner (GUI):**

```bash
npx cypress open
```

**2. Run tests in headless mode:**

```bash
npx cypress run
```

**3. Run tests in Chrome browser:**

```bash
npx cypress run --browser chrome
```

## Test Coverage

- Update loan amount, interest rate, and tenure using sliders.
- Validate displayed EMI against the independent EMI formula.
- Verify yearly chart and table values.
- Download Excel and validate exported repayment data.


## Regression Strategy

Recommended regression suites
Priority	      Test area	          Key regression checks
P1 – Critical	  EMI Calculation	    Verify EMI using an independent formula; validate total interest and total payment.
P1 – Critical	  Repayment Schedule	Validate monthly principal, interest, and outstanding balance.
P1 – Critical	  Data Consistency	  Compare yearly chart, table, and Excel values.
P2 – High	      Input Controls	    Test loan amount, interest rate, and tenure sliders, including boundary values.
P2 – High	      Excel Export	      Verify successful download and correctness of exported loan details and repayment records.
P3 – Medium	    UI & Compatibility	Check chart rendering, table display, responsiveness, and browser compatibility.



