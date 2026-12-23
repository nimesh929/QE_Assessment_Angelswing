const { defineConfig } = require('cypress');
const fs = require('fs');
const path = require('path');
const ExcelJS = require('exceljs');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://emicalculator.net',
    viewportWidth: 1366,
    viewportHeight: 900,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 120000,
    supportFile: false,
    blockHosts: ['*googlesyndication.com', '*doubleclick.net', '*googletagmanager.com', '*google-analytics.com'],
    setupNodeEvents(on, config) {
      // The browser cannot read files from disk, so Excel is read here in Node.
      on('task', {
        clearDownloads() {
          fs.rmSync(config.downloadsFolder, { recursive: true, force: true });
          return null;
        },
        async readExcel() {
          const folder = config.downloadsFolder;
          let file;
          for (let i = 0; i < 60 && !file; i += 1) {
            await new Promise((done) => setTimeout(done, 500));
            const name = fs.existsSync(folder) && fs.readdirSync(folder).find((f) => f.endsWith('.xlsx'));
            if (name) file = path.join(folder, name);
          }
          if (!file) throw new Error('No .xlsx file was downloaded within 30 seconds');
          await new Promise((done) => setTimeout(done, 1000)); // let the write finish

          const book = new ExcelJS.Workbook();
          await book.xlsx.readFile(file);
          const rows = [];
          book.eachSheet((sheet) =>
            sheet.eachRow((row) => {
              const cells = [];
              row.eachCell((cell) => cells.push(cell.value?.result ?? cell.value));
              rows.push(cells);
            }),
          );
          return { size: fs.statSync(file).size, rows };
        },
      });
    },
  },
});
