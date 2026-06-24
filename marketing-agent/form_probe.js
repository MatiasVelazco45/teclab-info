const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  console.log('Navigating to vinculacion form...');
  await page.goto('https://vinculacion.teclab.edu.ar/expo-bs-as-esposito', { waitUntil: 'networkidle' });

  const outputDir = path.join(__dirname, 'output');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }
  await page.screenshot({ path: path.join(outputDir, 'vinculacion_form.png') });
  console.log('Form screenshot saved.');

  // Dump form inputs, select options, etc.
  const formElements = await page.evaluate(() => {
    const inputs = Array.from(document.querySelectorAll('input, select, textarea')).map(el => ({
      tagName: el.tagName,
      type: el.type,
      name: el.name,
      id: el.id,
      placeholder: el.placeholder,
      className: el.className,
      options: el.tagName === 'SELECT' ? Array.from(el.querySelectorAll('option')).map(o => ({ text: o.innerText.trim(), value: o.value })) : null
    }));
    return inputs;
  });

  fs.writeFileSync(path.join(outputDir, 'form_elements.json'), JSON.stringify(formElements, null, 2));
  console.log('Dumped form elements.');

  console.log('Form elements:');
  formElements.forEach(el => {
    console.log(`- [${el.tagName}] type: ${el.type}, name: ${el.name}, id: ${el.id}, placeholder: ${el.placeholder}`);
    if (el.options) {
      console.log(`  Options (${el.options.length}):`, el.options.slice(0, 5).map(o => o.text).join(', ') + (el.options.length > 5 ? '...' : ''));
    }
  });

  await browser.close();
}

run().catch(console.error);
