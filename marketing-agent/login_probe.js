const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log('Navigating to login page...');
  await page.goto('https://portaladministrativo.teclab.edu.ar/login', { waitUntil: 'networkidle' });

  // Take a screenshot of the login page
  const outputDir = path.join(__dirname, 'output');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }
  await page.screenshot({ path: path.join(outputDir, 'login_page.png') });
  console.log('Login page screenshot saved.');

  // Dump form inputs
  const inputs = await page.$$eval('input', elList => elList.map(el => ({
    type: el.type,
    name: el.name,
    id: el.id,
    placeholder: el.placeholder,
    className: el.className
  })));
  console.log('Form inputs:', JSON.stringify(inputs, null, 2));

  // Try to log in
  // Let's find inputs that look like email and password, or use generic selectors
  const emailInput = await page.$('input[type="email"], input[type="text"], input[name*="email"], input[name*="user"]');
  const passwordInput = await page.$('input[type="password"], input[name*="password"], input[name*="pass"]');

  if (emailInput && passwordInput) {
    console.log('Found email and password inputs. Filling them out...');
    await emailInput.fill('ac.bsas.lugano@ext.teclab.edu.ar');
    await passwordInput.fill('Ca16121959!');
    
    // Find submit button
    const submitBtn = await page.$('button[type="submit"], input[type="submit"], button:has-text("Ingresar"), button:has-text("Login"), button:has-text("Iniciar")');
    if (submitBtn) {
      console.log('Clicking submit...');
      await Promise.all([
        page.waitForNavigation({ waitUntil: 'networkidle', timeout: 15000 }).catch(e => console.log('Navigation timeout or no reload: ' + e.message)),
        submitBtn.click()
      ]);
    } else {
      console.log('Submit button not found, pressing Enter on password...');
      await Promise.all([
        page.waitForNavigation({ waitUntil: 'networkidle', timeout: 15000 }).catch(e => console.log('Navigation timeout or no reload: ' + e.message)),
        passwordInput.press('Enter')
      ]);
    }

    console.log('After login attempt. URL is:', page.url());
    await page.screenshot({ path: path.join(outputDir, 'after_login.png') });
    console.log('After login screenshot saved.');
    
    // Check if we are logged in by searching for links, text, or structure
    const bodyText = await page.innerText('body');
    fs.writeFileSync(path.join(outputDir, 'after_login_text.txt'), bodyText);
    
    // Let's dump some links
    const links = await page.$$eval('a', elList => elList.map(el => ({
      text: el.innerText.trim(),
      href: el.href
    })).filter(l => l.text || l.href));
    fs.writeFileSync(path.join(outputDir, 'after_login_links.json'), JSON.stringify(links, null, 2));
    console.log('Dumped links to after_login_links.json');
  } else {
    console.log('Could not find email and/or password inputs.');
    const html = await page.content();
    fs.writeFileSync(path.join(outputDir, 'login_page_html.html'), html);
  }

  await browser.close();
}

run().catch(console.error);
