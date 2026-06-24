const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  console.log('Navigating to vinculacion form...');
  await page.goto('https://vinculacion.teclab.edu.ar/expo-bs-as-esposito', { waitUntil: 'networkidle' });

  const html = await page.content();
  const outputDir = path.join(__dirname, 'output');
  fs.writeFileSync(path.join(outputDir, 'vinculacion_form_html.html'), html);
  console.log('HTML saved to vinculacion_form_html.html');

  // Let's check for iframes
  const iframes = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('iframe')).map(iframe => ({
      src: iframe.src,
      id: iframe.id,
      className: iframe.className
    }));
  });
  console.log('Iframes found:', iframes);

  await browser.close();
}

run().catch(console.error);
