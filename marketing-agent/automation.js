const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// Mappings from chatbot normalized names to HubSpot select values
const HUBSPOT_CAREERS = {
  'programacion': 'Programación',
  'programación': 'Programación',
  'data science': 'Data Science',
  'quality assurance': 'Quality Assurance',
  'qa': 'Quality Assurance',
  'redes': 'Redes informáticas',
  'redes informaticas': 'Redes informáticas',
  'redes informáticas': 'Redes informáticas',
  'cloud': 'Administración de servicios en la nube (Cloud Administration)',
  'cloud administration': 'Administración de servicios en la nube (Cloud Administration)',
  'seguridad': 'Seguridad informática',
  'seguridad informatica': 'Seguridad informática',
  'seguridad informática': 'Seguridad informática',
  'marketing': 'Marketing Digital',
  'marketing digital': 'Marketing Digital',
  'inbound marketing': 'Inbound Marketing',
  'customer experience': 'Customer Experience',
  'cx': 'Customer Experience',
  'contable': 'Gestion contable',
  'gestión contable': 'Gestion contable',
  'gestion contable': 'Gestion contable',
  'relaciones laborales': 'Relaciones laborales',
  'rrhh': 'Relaciones laborales',
  'seguros': 'Seguros',
  'agraria': 'Gestion de la empresa agraria',
  'gestion agraria': 'Gestion de la empresa agraria',
  'gestión agraria': 'Gestion de la empresa agraria',
  'empresa agraria': 'Gestion de la empresa agraria',
  'hotelera': 'Gestion hotelera',
  'gestión hotelera': 'Gestion hotelera',
  'gestion hotelera': 'Gestion hotelera',
  'periodismo': 'Periodismo y nuevas tecnologías',
  'periodismo y nuevas tecnologías': 'Periodismo y nuevas tecnologías',
  'eventos': 'Planificacion y organizacion de eventos',
  'planificación y organización de eventos': 'Planificacion y organizacion de eventos',
  'curso ia': 'Curso Inteligencia Artificial',
  'ia': 'Curso Inteligencia Artificial'
};

const HUBSPOT_PROVINCES = [
  'Buenos Aires', 'Catamarca', 'Chaco', 'Chubut', 'Cordoba', 'Corrientes',
  'Entre Rios', 'Formosa', 'Jujuy', 'La Pampa', 'La Rioja', 'Mendoza',
  'Misiones', 'Neuquen', 'Río Negro', 'Salta', 'San Juan', 'San Luis',
  'Santa Cruz', 'Santa Fe', 'Santiago del Estero', 'Tierra del Fuego', 'Tucuman'
];

// Normalize province string to match HubSpot list
function getHubspotProvince(prov) {
  if (!prov) return 'Buenos Aires';
  const clean = prov.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // remove accents
    .replace(/[^a-z ]/g, '').trim();

  // Find closest match
  const found = HUBSPOT_PROVINCES.find(p => {
    const pClean = p.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return clean.includes(pClean) || pClean.includes(clean);
  });
  return found || 'Buenos Aires';
}

// Normalize career to HubSpot value
function getHubspotCareer(career) {
  if (!career) return 'Programación';
  const clean = career.toLowerCase().trim();
  for (const [key, value] of Object.entries(HUBSPOT_CAREERS)) {
    if (clean.includes(key) || key.includes(clean)) {
      return value;
    }
  }
  return 'Programación';
}

async function registerLead(lead) {
  const dryRun = process.env.DRY_RUN === 'true' || lead.dryRun === true;
  console.log(`Starting lead registration automation. Mode: ${dryRun ? 'DRY_RUN (Simulación)' : 'LIVE (Real)'}`);

  const outputDir = path.join(__dirname, 'output');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 }
  });
  const page = await context.newPage();

  const report = {
    timestamp: new Date().toISOString(),
    lead,
    hubspot: { success: false, error: null },
    portal: { success: false, error: null }
  };

  try {
    // ----------------------------------------------------
    // STAGE 1: SUBMIT TO HUBSPOT FORM
    // ----------------------------------------------------
    console.log('Navigating to HubSpot expo form...');
    await page.goto('https://vinculacion.teclab.edu.ar/expo-bs-as-esposito', { waitUntil: 'networkidle', timeout: 30000 });
    
    console.log('Waiting for HubSpot form iframe...');
    await page.waitForSelector('iframe.hs-form-iframe, iframe[id="hs-form-iframe-0"]', { timeout: 15000 });
    const frameElement = await page.$('iframe.hs-form-iframe, iframe[id="hs-form-iframe-0"]');
    
    if (frameElement) {
      const frame = await frameElement.contentFrame();
      if (frame) {
        console.log('Entering HubSpot iframe...');
        // Wait for inputs to render
        await frame.waitForSelector('input[name="firstname"]', { timeout: 10000 });

        // Map career and province to HubSpot options
        const mappedCareer = getHubspotCareer(lead.carrera);
        const mappedProvince = getHubspotProvince(lead.provincia);
        console.log(`Mapped fields: Career -> "${mappedCareer}", Province -> "${mappedProvince}"`);

        // Fill form fields
        await frame.fill('input[name="firstname"]', lead.firstname);
        await frame.fill('input[name="lastname"]', lead.lastname);
        await frame.fill('input[name="email"]', lead.email);
        await frame.fill('input[name="phone"]', lead.phone);
        await frame.selectOption('select[name="carrera"]', { label: mappedCareer });
        await frame.selectOption('select[name="provincia"]', { label: mappedProvince });
        
        // Select cuando te recibis (default to 'Este año' or 'El año que viene')
        await frame.selectOption('select[name="cuando_te_recibis_"]', { label: 'Este año' });

        await page.screenshot({ path: path.join(outputDir, 'hubspot_filled.png') });

        if (!dryRun) {
          console.log('Submitting HubSpot form...');
          const submitBtn = await frame.$('input[type="submit"]');
          await submitBtn.click();
          await frame.waitForTimeout(5000); // wait for completion
          console.log('HubSpot form submitted successfully.');
        } else {
          console.log('[DRY RUN] HubSpot submission skipped.');
        }
        report.hubspot.success = true;
      } else {
        throw new Error('HubSpot content frame not accessible');
      }
    } else {
      throw new Error('HubSpot iframe not found on page');
    }
  } catch (error) {
    console.error('HubSpot stage failed:', error.message);
    report.hubspot.error = error.message;
  }

  try {
    // ----------------------------------------------------
    // STAGE 2: REGISTER IN PORTAL ADMINISTRATIVO
    // ----------------------------------------------------
    const portalUser = process.env.PORTAL_USER;
    const portalPass = process.env.PORTAL_PASS;

    if (!portalUser || !portalPass) {
      throw new Error('Portal credentials not defined in .env');
    }

    console.log('Navigating to Portal Administrativo login...');
    await page.goto('https://portaladministrativo.teclab.edu.ar/login', { waitUntil: 'networkidle', timeout: 30000 });

    const emailInput = await page.$('input[type="email"], input[type="text"], input[name*="email"], input[name*="user"]');
    const passwordInput = await page.$('input[type="password"], input[name*="password"], input[name*="pass"]');

    if (emailInput && passwordInput) {
      await emailInput.fill(portalUser);
      await passwordInput.fill(portalPass);
      
      const submitBtn = await page.$('button[type="submit"], input[type="submit"], button:has-text("Ingresar")');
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

    console.log('Logged into Portal. Navigating to preregistration creation...');
    await page.goto('https://portaladministrativo.teclab.edu.ar/admission/preregistration', { waitUntil: 'networkidle', timeout: 30000 });
    
    // Click "Nuevo"
    console.log('Clicking "Nuevo" button...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button, a'));
      const nuevo = btns.find(b => b.innerText && b.innerText.includes('Nuevo'));
      if (nuevo) nuevo.click();
      else throw new Error('Nuevo button not found');
    });

    await page.waitForTimeout(3000);
    console.log('On creation page. URL:', page.url());

    // Fill registration fields in the portal
    // Vuetify inputs are mapped using their label text
    await page.evaluate((leadData) => {
      // Find Vuetify text inputs by label content
      const inputs = Array.from(document.querySelectorAll('.v-input'));
      
      const fillField = (labelText, value) => {
        const container = inputs.find(i => {
          const l = i.querySelector('label');
          return l && l.innerText.trim().toLowerCase().includes(labelText.toLowerCase());
        });
        if (container) {
          const input = container.querySelector('input, textarea');
          if (input) {
            input.focus();
            input.value = value;
            // dispatch input event so Vue model updates
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            input.blur();
          }
        }
      };

      fillField('Nombre', leadData.firstname);
      fillField('Apellido', leadData.lastname);
      fillField('Email', leadData.email);
    }, lead);

    // Handle telephone (which uses vue-tel-input component)
    console.log('Filling telephone field...');
    const telInput = page.locator('input[name="telephone"], .vti__input').first();
    await telInput.focus();
    await telInput.fill(lead.phone);
    await telInput.blur();

    // Handle Career selection in Vuetify autocomplete
    console.log('Selecting career in Vuetify dropdown...');
    await page.evaluate((careerName) => {
      const inputs = Array.from(document.querySelectorAll('.v-input'));
      const careerContainer = inputs.find(i => {
        const l = i.querySelector('label');
        return l && l.innerText.trim().toLowerCase().includes('carrera');
      });
      if (careerContainer) {
        const input = careerContainer.querySelector('input');
        if (input) {
          input.focus();
          input.click();
        }
      }
    }, lead.carrera);

    await page.waitForTimeout(1000);

    // Type the career name to search in autocomplete and press Enter or click the matched option
    const careerSearchInput = page.locator('label:has-text("Carrera") + input, div.v-select__slot label:has-text("Carrera") ~ input, div.v-select__slot input');
    await careerSearchInput.first().fill(lead.carrera);
    await page.waitForTimeout(1000);
    // Press down and enter to select the autocomplete result
    await careerSearchInput.first().press('ArrowDown');
    await page.waitForTimeout(500);
    await careerSearchInput.first().press('Enter');

    console.log('Career selected.');
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(outputDir, 'portal_filled.png') });

    if (!dryRun) {
      console.log('Saving pre-registration in Portal...');
      await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const saveBtn = btns.find(b => b.innerText && b.innerText.includes('Guardar'));
        if (saveBtn) saveBtn.click();
        else throw new Error('Guardar button not found');
      });
      await page.waitForTimeout(4000);
      console.log('Saved student registration in administrative portal.');
    } else {
      console.log('[DRY RUN] Portal registration save skipped.');
    }
    report.portal.success = true;

  } catch (error) {
    console.error('Portal stage failed:', error.message);
    report.portal.error = error.message;
  }

  await browser.close();

  // Save the report file
  const reportPath = path.join(outputDir, `report_${Date.now()}.json`);
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  console.log(`Automation completed. Report saved at: ${reportPath}`);

  return report;
}

module.exports = {
  registerLead
};
