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

  // Click on "Usuarios" using page.evaluate
  console.log('Attempting to click "Usuarios"...');
  await page.evaluate(() => {
    const items = Array.from(document.querySelectorAll('.v-list-item'));
    const target = items.find(item => item.innerText && item.innerText.includes('Usuarios'));
    if (target) {
      target.click();
    } else {
      throw new Error('Usuarios element not found');
    }
  });

  await page.waitForTimeout(3000);
  console.log('URL after clicking Usuarios:', page.url());
  const outputDir = path.join(__dirname, 'output');
  await page.screenshot({ path: path.join(outputDir, 'after_usuarios_click.png') });

  const pageText = await page.innerText('body');
  fs.writeFileSync(path.join(outputDir, 'page_usuarios_text.txt'), pageText);
  console.log('Saved page text for Usuarios.');

  // Check if there are tables
  const tableData = await page.evaluate(() => {
    const tables = Array.from(document.querySelectorAll('table'));
    return tables.map(table => {
      const headers = Array.from(table.querySelectorAll('th')).map(th => th.innerText.trim());
      const rows = Array.from(table.querySelectorAll('tr')).map(tr => 
        Array.from(tr.querySelectorAll('td')).map(td => td.innerText.trim())
      ).filter(r => r.length > 0);
      return { headers, rowsCount: rows.length, rows: rows.slice(0, 5) };
    });
  });
  console.log('Tables on Usuarios page:', JSON.stringify(tableData, null, 2));

  await browser.close();
}

run().catch(console.error);
