const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log('Navigating to login page...');
  await page.goto('https://portaladministrativo.teclab.edu.ar/login', { waitUntil: 'networkidle' });

  const emailInput = await page.$('input[type="email"], input[type="text"], input[name*="email"], input[name*="user"]');
  const passwordInput = await page.$('input[type="password"], input[name*="password"], input[name*="pass"]');

  if (emailInput && passwordInput) {
    await emailInput.fill('ac.bsas.lugano@ext.teclab.edu.ar');
    await passwordInput.fill('Ca16121959!');
    const submitBtn = await page.$('button[type="submit"], input[type="submit"], button:has-text("Ingresar"), button:has-text("Login"), button:has-text("Iniciar")');
    if (submitBtn) {
      await Promise.all([
        page.waitForNavigation({ waitUntil: 'networkidle' }),
        submitBtn.click()
      ]);
    } else {
      await Promise.all([
        page.waitForNavigation({ waitUntil: 'networkidle' }),
        passwordInput.press('Enter')
      ]);
    }
  }

  console.log('Logged in. Current URL:', page.url());
  await page.waitForTimeout(3000);

  // Navigate directly to preregistration page
  await page.goto('https://portaladministrativo.teclab.edu.ar/admission/preregistration', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);

  const outputDir = path.join(__dirname, 'output');

  // Let's inspect the first row action buttons/links
  // Click on the first row to see if it opens details, or find action buttons in the row
  console.log('Searching for actions in the preinscripciones table...');
  
  const actionsHtml = await page.evaluate(() => {
    const rows = Array.from(document.querySelectorAll('table tbody tr'));
    return rows.map((r, i) => {
      const cells = Array.from(r.querySelectorAll('td'));
      const actions = Array.from(r.querySelectorAll('button, a, i')).map(el => ({
        tagName: el.tagName,
        className: el.className,
        text: el.innerText.trim(),
        title: el.getAttribute('title') || el.getAttribute('aria-label') || ''
      }));
      return {
        rowIndex: i,
        name: cells[0] ? cells[0].innerText.trim() : '',
        actions
      };
    });
  });

  fs.writeFileSync(path.join(outputDir, 'table_actions.json'), JSON.stringify(actionsHtml, null, 2));
  console.log('Table actions details saved.');

  // Let's check if there is an edit button or detailed view.
  // We can try to click on the first edit or view action or the row itself
  console.log('Clicking the first row or action...');
  await page.evaluate(() => {
    // Try to find the first cell in the first row and click it, or an edit button if it exists
    const firstRowCell = document.querySelector('table tbody tr td');
    if (firstRowCell) {
      firstRowCell.click();
    }
  });

  await page.waitForTimeout(3000);
  console.log('URL after clicking first row cell:', page.url());
  await page.screenshot({ path: path.join(outputDir, 'after_row_click.png') });

  // Dump the page text to see what details are shown
  const detailText = await page.innerText('body');
  fs.writeFileSync(path.join(outputDir, 'row_detail_text.txt'), detailText);
  console.log('Saved row detail text.');

  await browser.close();
}

run().catch(console.error);
