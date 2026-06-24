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

  // Take screenshot of main page
  const outputDir = path.join(__dirname, 'output');
  await page.screenshot({ path: path.join(outputDir, 'dashboard_before_click.png') });

  // Click on "Admisión" using page.evaluate click
  console.log('Attempting to click "Admisión" via page.evaluate...');
  await page.evaluate(() => {
    const items = Array.from(document.querySelectorAll('.v-list-item'));
    const admision = items.find(item => item.innerText && item.innerText.includes('Admisión'));
    if (admision) {
      admision.click();
    } else {
      throw new Error('Admisión element not found in DOM');
    }
  });

  console.log('Clicked "Admisión". Waiting 2 seconds...');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(outputDir, 'dashboard_after_click_admision.png') });

  // Get all visible text on the page
  const visibleText = await page.innerText('body');
  fs.writeFileSync(path.join(outputDir, 'dashboard_after_click_admision.txt'), visibleText);

  // Check if new list items appeared under Admisión (submenus)
  const clickables = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.v-list-item')).map(el => ({
      text: el.innerText ? el.innerText.trim().replace(/\n/g, ' ') : '',
      className: el.className
    })).filter(x => x.text);
  });
  console.log('Clickables after click:', clickables);

  // If we see submenus like "Gestiones" or "Leads" or "Inscripciones", click them
  // Let's check if there are list items with text "Leads" or "Mis Gestiones" or "Inscripciones"
  // Let's click them using the same evaluate method if found
  const targetSubmenus = ['Gestiones', 'Leads', 'Inscripciones', 'Buscador', 'Mis gestiones'];
  for (const sub of targetSubmenus) {
    const foundSub = clickables.find(c => c.text.toLowerCase().includes(sub.toLowerCase()));
    if (foundSub) {
      console.log(`Found sub-menu matching "${sub}". Clicking it...`);
      await page.evaluate((subName) => {
        const items = Array.from(document.querySelectorAll('.v-list-item'));
        const target = items.find(item => item.innerText && item.innerText.toLowerCase().includes(subName.toLowerCase()));
        if (target) target.click();
      }, sub);

      await page.waitForTimeout(3000);
      console.log('Current URL after sub-click:', page.url());
      await page.screenshot({ path: path.join(outputDir, `dashboard_after_click_${sub}.png`) });

      const pageText = await page.innerText('body');
      fs.writeFileSync(path.join(outputDir, `page_${sub.toLowerCase()}_text.txt`), pageText);
      console.log(`Saved text for ${sub}`);
      
      // Let's also check if there is a table or data grid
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
      console.log(`Tables found on ${sub} page:`, JSON.stringify(tableData, null, 2));
      fs.writeFileSync(path.join(outputDir, `tables_${sub.toLowerCase()}.json`), JSON.stringify(tableData, null, 2));
      break;
    }
  }

  await browser.close();
}

run().catch(console.error);
