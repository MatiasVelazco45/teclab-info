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

  // Navigate directly to the first student's update page we found earlier
  await page.goto('https://portaladministrativo.teclab.edu.ar/admission/preregistration/update/20212AGAGR0002', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);

  // Dump all input values with their corresponding labels or preceding text
  const fields = await page.evaluate(() => {
    const data = [];
    // Vuetify form fields usually wrap input and label in a v-input or v-text-field div
    const inputContainers = Array.from(document.querySelectorAll('.v-input'));
    inputContainers.forEach(container => {
      const label = container.querySelector('label');
      const labelText = label ? label.innerText.trim() : '';
      
      const input = container.querySelector('input, select, textarea');
      let val = '';
      let type = '';
      let name = '';
      if (input) {
        val = input.value;
        type = input.type;
        name = input.name || input.id;
      }
      
      // If it's a select or custom dropdown, Vuetify might store the text in v-select__selection or similar
      const selection = container.querySelector('.v-select__selection');
      if (selection) {
        val = selection.innerText.trim();
      }

      data.push({
        labelText,
        value: val,
        type,
        name
      });
    });
    return data;
  });

  const outputDir = path.join(__dirname, 'output');
  fs.writeFileSync(path.join(outputDir, 'student_update_fields.json'), JSON.stringify(fields, null, 2));
  console.log('Fields dumped successfully.');

  console.log('Fields found:');
  fields.forEach(f => {
    console.log(`- Label: "${f.labelText}" | Value: "${f.value}" (type: ${f.type}, name: ${f.name})`);
  });

  await browser.close();
}

run().catch(console.error);
