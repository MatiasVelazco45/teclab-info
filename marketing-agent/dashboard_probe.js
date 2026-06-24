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

  // Wait a bit to ensure full load
  await page.waitForTimeout(3000);

  // Take a screenshot of the dashboard
  const outputDir = path.join(__dirname, 'output');
  await page.screenshot({ path: path.join(outputDir, 'dashboard.png') });
  console.log('Dashboard screenshot saved.');

  // Dump all clickable elements (buttons, links, div with click events or specific classes)
  const clickables = await page.evaluate(() => {
    const list = [];
    // Search for all button, a, and list item elements
    document.querySelectorAll('button, a, .v-list-item, [role="button"], [role="menuitem"]').forEach(el => {
      list.push({
        tagName: el.tagName,
        text: el.innerText ? el.innerText.trim().replace(/\n/g, ' ') : '',
        id: el.id,
        className: el.className,
        role: el.getAttribute('role'),
        href: el.getAttribute('href')
      });
    });
    return list;
  });

  fs.writeFileSync(path.join(outputDir, 'dashboard_clickables.json'), JSON.stringify(clickables, null, 2));
  console.log('Dumped clickables to dashboard_clickables.json');

  // Let's print clickables that have text
  console.log('Clickable elements with text:');
  clickables.filter(c => c.text).forEach(c => {
    console.log(`- [${c.tagName}] "${c.text}" (id: ${c.id}, href: ${c.href}, class: ${c.className})`);
  });

  // Let's try navigating directly to suspected sub-pages if we find any or just guess some
  // E.g., is there a "Admisión" or "Usuarios" page?
  // Let's see if we can click on "Admisión" or "Usuarios" text
  const admisionEl = await page.$('text="Admisión", :has-text("Admisión")');
  if (admisionEl) {
    console.log('Found "Admisión" element. Clicking it...');
    await admisionEl.click();
    await page.waitForTimeout(2000);
    console.log('URL after clicking Admisión:', page.url());
    await page.screenshot({ path: path.join(outputDir, 'after_clicking_admision.png') });
    
    // Dump html content or sub-elements
    const admisionText = await page.innerText('body');
    fs.writeFileSync(path.join(outputDir, 'admision_page_text.txt'), admisionText);
    
    // Check for tables or inputs in the admision page
    const subElements = await page.evaluate(() => {
      return {
        tables: document.querySelectorAll('table').length,
        buttons: Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim()),
        links: Array.from(document.querySelectorAll('a')).map(a => ({ text: a.innerText.trim(), href: a.getAttribute('href') }))
      };
    });
    console.log('Sub-elements on Admisión page:', subElements);
  }

  await browser.close();
}

run().catch(console.error);
