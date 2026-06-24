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

  const html = await page.content();
  const outputDir = path.join(__dirname, 'output');
  fs.writeFileSync(path.join(outputDir, 'student_update_full_html.html'), html);
  console.log('Full HTML of student update page saved.');

  // Let's search if there are any mentions of "telefono", "celular", "phone", "mobile", "tel", "cel" in the HTML string
  const lowerHtml = html.toLowerCase();
  const keywords = ['telefono', 'teléfono', 'celular', 'phone', 'mobile', 'tel', 'cel'];
  const matches = keywords.map(kw => ({ kw, found: lowerHtml.includes(kw) }));
  console.log('Keyword matches in HTML:', matches);

  await browser.close();
}

run().catch(console.error);
