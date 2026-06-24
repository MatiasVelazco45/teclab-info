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

  // Click on the first row's dots button
  console.log('Clicking the first dots menu...');
  await page.evaluate(() => {
    const dotsBtn = document.querySelector('button.superTable__table__item__action');
    if (dotsBtn) {
      dotsBtn.click();
    } else {
      throw new Error('Dots button not found');
    }
  });

  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(outputDir, 'menu_opened.png') });
  console.log('Screenshot of opened menu saved.');

  // Dump menu options text
  const menuOptions = await page.evaluate(() => {
    // Look for v-list-item or common menu classes in Vuetify
    return Array.from(document.querySelectorAll('.v-menu__content .v-list-item, .v-menu__content button, [role="menuitem"]')).map(el => ({
      text: el.innerText ? el.innerText.trim() : '',
      className: el.className
    }));
  });
  console.log('Menu options found:', menuOptions);
  fs.writeFileSync(path.join(outputDir, 'menu_options.json'), JSON.stringify(menuOptions, null, 2));

  // Let's click the option that contains "Ver" or "Editar" or "Detalle"
  const targetOption = menuOptions.find(o => o.text.toLowerCase().includes('ver') || o.text.toLowerCase().includes('editar') || o.text.toLowerCase().includes('detalle') || o.text.toLowerCase().includes('gestionar'));
  if (targetOption) {
    console.log(`Found option to click: "${targetOption.text}". Clicking it...`);
    await page.evaluate((textToFind) => {
      const items = Array.from(document.querySelectorAll('.v-menu__content .v-list-item, .v-menu__content button, [role="menuitem"]'));
      const target = items.find(item => item.innerText && item.innerText.toLowerCase().includes(textToFind.toLowerCase()));
      if (target) {
        target.click();
      }
    }, targetOption.text);

    await page.waitForTimeout(3000);
    console.log('URL after clicking option:', page.url());
    await page.screenshot({ path: path.join(outputDir, 'after_option_click.png') });

    const pageText = await page.innerText('body');
    fs.writeFileSync(path.join(outputDir, 'option_page_text.txt'), pageText);
    console.log('Saved page text after option click.');

    // Look for contact info (phone, email) in the page or inputs
    const inputsInfo = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('input, select, textarea, label, span, p')).map(el => {
        // Return some basic info
        if (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') {
          return { tagName: el.tagName, type: el.type, name: el.name, value: el.value, id: el.id };
        } else {
          return { tagName: el.tagName, text: el.innerText ? el.innerText.trim() : '' };
        }
      }).filter(el => {
        if (el.text) {
          const t = el.text.toLowerCase();
          return t.includes('tel') || t.includes('cel') || t.includes('mail') || t.includes('provincia') || t.includes('@') || /^\d{7,15}$/.test(el.text);
        }
        if (el.value) {
          const v = el.value.toLowerCase();
          return v.includes('@') || /^\d{7,15}$/.test(el.value);
        }
        return false;
      });
    });
    console.log('Found potential contact fields:', inputsInfo);
    fs.writeFileSync(path.join(outputDir, 'contact_fields_probe.json'), JSON.stringify(inputsInfo, null, 2));
  } else {
    console.log('No suitable menu option found. Let\'s see if there is any other way to open details.');
  }

  await browser.close();
}

run().catch(console.error);
