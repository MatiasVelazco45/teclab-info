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

  console.log('Logged in.');
  await page.waitForTimeout(3000);

  // Navigate to first student
  await page.goto('https://portaladministrativo.teclab.edu.ar/admission/preregistration/update/20212AGAGR0002', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);

  // Extract phone number input value
  const phoneVal = await page.$eval('input[name="telephone"], .vti__input', el => el.value);
  console.log('Student phone number value:', phoneVal);

  await browser.close();
}

run().catch(console.error);
