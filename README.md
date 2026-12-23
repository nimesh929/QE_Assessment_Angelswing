# EMI Calculator tests (simple version, no page objects)

    npm install
    npm run cy:open   # watch it run
    npm test          # headless

Everything is in `cypress/e2e/emi.cy.js`. Change `LOAN` at the top to try other values.
The only Node code (reading the Excel file) is in `cypress.config.js`.
