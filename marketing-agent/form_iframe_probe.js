const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  console.log('Navigating to vinculacion form...');
  await page.goto('https://vinculacion.teclab.edu.ar/expo-bs-as-esposito', { waitUntil: 'networkidle' });

  // Wait for the iframe to be loaded
  console.log('Waiting for hs-form-iframe-0...');
  await page.waitForSelector('iframe.hs-form-iframe, iframe[id="hs-form-iframe-0"]', { timeout: 15000 }).catch(e => console.log('Iframe wait timeout: ' + e.message));

  const frameElement = await page.$('iframe.hs-form-iframe, iframe[id="hs-form-iframe-0"]');
  if (frameElement) {
    const frame = await frameElement.contentFrame();
    if (frame) {
      console.log('Successfully entered iframe.');
      
      // Wait for form inside iframe to load
      await frame.waitForSelector('input, select', { timeout: 5000 }).catch(() => {});

      const inputs = await frame.evaluate(() => {
        return Array.from(document.querySelectorAll('input, select, textarea')).map(el => ({
          tagName: el.tagName,
          type: el.type,
          name: el.name,
          id: el.id,
          placeholder: el.placeholder,
          className: el.className,
          options: el.tagName === 'SELECT' ? Array.from(el.querySelectorAll('option')).map(o => ({ text: o.innerText.trim(), value: o.value })) : null
        }));
      });

      const outputDir = path.join(__dirname, 'output');
      fs.writeFileSync(path.join(outputDir, 'iframe_form_elements.json'), JSON.stringify(inputs, null, 2));
      console.log('Dumped iframe form elements.');

      console.log('Iframe Form elements:');
      inputs.forEach(el => {
        console.log(`- [${el.tagName}] type: ${el.type}, name: ${el.name}, id: ${el.id}, placeholder: ${el.placeholder}`);
        if (el.options) {
          console.log(`  Options (${el.options.length}):`, el.options.map(o => `${o.text} (${o.value})`).join(', ').substring(0, 300) + '...');
        }
      });
    } else {
      console.log('Could not get contentFrame of the iframe.');
    }
  } else {
    console.log('Iframe hs-form-iframe-0 not found on the page.');
  }

  await browser.close();
}

run().catch(console.error);
