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

  // Click on "Admisión"
  console.log('Attempting to click "Admisión" item...');
  const admisionLocator = page.locator('div.v-list-item').filter({ hasText: /^Admisión$/ });
  await admisionLocator.click();
  console.log('Clicked "Admisión". Waiting 2 seconds...');
  await page.waitForTimeout(2000);

  const outputDir = path.join(__dirname, 'output');
  await page.screenshot({ path: path.join(outputDir, 'after_admision_click.png') });
  console.log('Screenshot saved to after_admision_click.png');

  // Dump clickables again to see if new items are loaded
  const clickables = await page.evaluate(() => {
    const list = [];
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

  fs.writeFileSync(path.join(outputDir, 'clickables_after_admision.json'), JSON.stringify(clickables, null, 2));
  console.log('Dumped clickables after Admisión click.');

  console.log('All elements with text after clicking Admisión:');
  clickables.filter(c => c.text).forEach(c => {
    console.log(`- [${c.tagName}] "${c.text}" (href: ${c.href}, class: ${c.className})`);
  });

  // Check if we can find any submenus under Admisión and try to click them
  // Typical submenus in Teclab: "Leads", "Inscripciones", "Legajos", "Ficha de Alumno", "Buscador", "Mis gestiones"
  const potentialSubMenus = ['Leads', 'Inscripciones', 'Legajos', 'Ficha', 'Buscador', 'Mis gestiones', 'Gestiones'];
  for (const menuName of potentialSubMenus) {
    const subMenuLocator = page.locator('div.v-list-item').filter({ hasText: new RegExp('^' + menuName + '$', 'i') });
    const count = await subMenuLocator.count();
    if (count > 0) {
      console.log(`Found submenu: ${menuName}. Clicking it...`);
      await subMenuLocator.first().click();
      await page.waitForTimeout(3000);
      console.log(`URL after clicking ${menuName}:`, page.url());
      await page.screenshot({ path: path.join(outputDir, `after_${menuName.toLowerCase()}_click.png`) });
      
      const bodyText = await page.innerText('body');
      fs.writeFileSync(path.join(outputDir, `page_${menuName.toLowerCase()}_text.txt`), bodyText);
      console.log(`Saved text for page: ${menuName}`);
      
      // Let's break after clicking one for now, or we can go back. Since we want to explore, let's go back or click Admisión again
      // We can just reload or navigate to main page again to keep it clean, but let's just exit for now to analyze.
      break;
    }
  }

  await browser.close();
}

run().catch(console.error);
