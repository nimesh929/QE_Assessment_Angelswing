const LOAN = { amount: 5000000, rate: 8.5, years: 15 };
const MONTHS = LOAN.years * 12;
const R = LOAN.rate / 12 / 100;
const EMI = (LOAN.amount * R * (1 + R) ** MONTHS) / ((1 + R) ** MONTHS - 1);

// "₹ 24,95,900" -> 2495900
const toNumber = (text) => Number(String(text).replace(/[^0-9.]/g, ''));

// Click near the target on the slider, then use arrow keys until the value is exact.
function setSlider(name, value, min, max) {
  cy.get(`#${name}slider`).then(($slider) => {
    const x = Math.round(($slider.width() * (value - min)) / (max - min));
    cy.wrap($slider).click(x, $slider.height() / 2, { force: true });
  });
  nudge(name, value, 300);
}

function nudge(name, value, triesLeft) {
  cy.get(`#${name}`).invoke('val').then((text) => {
    const current = toNumber(text);
    if (current === value) return;
    expect(triesLeft, `${name} can reach ${value}`).to.be.greaterThan(0);
    const arrow = current < value ? '{rightarrow}' : '{leftarrow}';
    cy.get(`#${name}slider .ui-slider-handle`).type(arrow, { force: true });
    nudge(name, value, triesLeft - 1);
  });
}

// Reads the yearly rows: Year | Principal | Interest | Total | Balance | Paid %
function readTable() {
  return cy.get('#emipaymenttable td[id^="year"]').then(($cells) =>
    [...$cells].map((cell) => {
      const td = cell.parentElement.children;
      return {
        year: Number(cell.id.replace('year', '')),
        principal: toNumber(td[1].textContent),
        interest: toNumber(td[2].textContent),
        total: toNumber(td[3].textContent),
        balance: toNumber(td[4].textContent),
      };
    }),
  );
}

describe('Home Loan EMI calculator', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('#home-loan').click();
    setSlider('loanamount', LOAN.amount, 0, 20000000);
    setSlider('loaninterest', LOAN.rate, 5, 20);
    setSlider('loanterm', LOAN.years, 0, 30);
  });

  it('a. updates the values using sliders', () => {
    cy.get('#loanamount').invoke('val').then(toNumber).should('eq', LOAN.amount);
    cy.get('#loaninterest').invoke('val').then(toNumber).should('eq', LOAN.rate);
    cy.get('#loanterm').invoke('val').then(toNumber).should('eq', LOAN.years);
  });

  it('b. shows EMI and totals matching the formula', () => {
    const check = (selector, expected) =>
      cy.get(selector).should(($el) => {
        expect(toNumber($el.text())).to.be.closeTo(expected, 1);
      });

    check('#emiamount span', EMI);
    check('#emitotalinterest span', EMI * MONTHS - LOAN.amount);
    check('#emitotalamount span', EMI * MONTHS);
  });

  it('c. table matches the formula and the chart matches the table', () => {
    cy.get('#emiamount span').should(($el) => expect(toNumber($el.text())).to.be.closeTo(EMI, 1));

    readTable().then((rows) => {
      // Recalculate the schedule month by month, starting from the selected start month.
      cy.get('#startmonthyear').invoke('val').then((start) => {
        const [monthName, startYear] = start.split(' ');
        const startMonth = new Date(`${monthName} 1, 2000`).getMonth();
        const expected = {};
        let balance = LOAN.amount;

        for (let i = 0; i < MONTHS; i += 1) {
          const year = Number(startYear) + Math.floor((startMonth + i) / 12);
          const interest = balance * R;
          balance -= EMI - interest;
          expected[year] = expected[year] || { principal: 0, interest: 0 };
          expected[year].principal += EMI - interest;
          expected[year].interest += interest;
          expected[year].balance = balance;
        }

        expect(rows.map((r) => r.year)).to.deep.eq(Object.keys(expected).map(Number));
        rows.forEach((row) => {
          ['principal', 'interest', 'balance'].forEach((key) => {
            expect(row[key], `${row.year} ${key}`).to.be.closeTo(expected[row.year][key], 2);
          });
          expect(row.total, `${row.year} total`).to.be.closeTo(row.principal + row.interest, 2);
        });
      });

      // Two bar series (principal and interest): click each bar and compare its tooltip.
      [0, 1].forEach((series) => {
        const bars = `#emibarchart .highcharts-column-series.highcharts-series-${series} .highcharts-point`;
        cy.get(bars).should('have.length', rows.length + 1);

        rows.forEach((row, i) => {
          cy.get(bars).eq(i).click({ force: true });
          cy.get('#emibarchart .highcharts-tooltip').should(($tip) => {
            const text = $tip.text();
            const amounts = (text.match(/₹\s*[\d,]+/g) || []).map(toNumber);
            expect(text).to.include(String(row.year));
            expect(amounts, `${row.year} total`).to.include(row.total);
            expect(
              amounts.includes(row.principal) || amounts.includes(row.interest),
              `${row.year} principal or interest in tooltip "${text}"`,
            ).to.be.true;
          });
        });
      });
    });
  });

  it('d. downloads an Excel file with matching values', () => {
    cy.get('#emiamount span').should(($el) => expect(toNumber($el.text())).to.be.closeTo(EMI, 1));

    readTable().then((table) => {
      cy.task('clearDownloads');
      cy.contains('a', /download excel/i).click();

      cy.task('readExcel', null, { timeout: 45000 }).then(({ size, rows }) => {
  expect(size, 'file size').to.be.greaterThan(1000);

  // Store yearly Excel calculations
  const yearlyExcelData = {};

  // Extract monthly amortization records
  const monthlyRows = rows.filter((row) =>
    typeof row[0] === 'number' &&
    typeof row[1] === 'string' &&
    /(?:19|20)\d{2}/.test(row[1])
  );

  expect(monthlyRows.length, 'monthly Excel records').to.be.greaterThan(0);

  monthlyRows.forEach((row) => {
    // Extract year from values such as Dec-2026
    const year = Number(row[1].match(/(?:19|20)\d{2}/)[0]);

    // Convert Excel values into numbers
    const principal = Number(row[2]);
    const interest = Number(row[3]);
    const balance = Number(row[5]);

    if (!yearlyExcelData[year]) {
      yearlyExcelData[year] = {
        principal: 0,
        interest: 0,
        balance: 0
      };
    }

    // Add monthly principal and interest to yearly totals
    yearlyExcelData[year].principal += principal;
    yearlyExcelData[year].interest += interest;

    // Keep the latest outstanding balance for that year
    yearlyExcelData[year].balance = balance;
  });

  // Compare yearly Excel values with the website table
  table.forEach((want) => {
    const actual = yearlyExcelData[want.year];

    expect(
      actual,
      `Excel data should exist for ${want.year}`
    ).to.exist;

    expect(
      actual.principal,
      `Yearly principal for ${want.year}`
    ).to.be.closeTo(want.principal, 2);

    expect(
      actual.interest,
      `Yearly interest for ${want.year}`
    ).to.be.closeTo(want.interest, 2);

    expect(
      actual.balance,
      `Year-end balance for ${want.year}`
    ).to.be.closeTo(want.balance, 2);
  });
});
        });
      });
    });
