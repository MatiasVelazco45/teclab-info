const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'carreras.html');
if (!fs.existsSync(filePath)) {
  console.log('carreras.html not found.');
  process.exit(1);
}

const html = fs.readFileSync(filePath, 'utf8');

// Match all details sections or career names
// E.g., <details class="material-group career-group"> ... <h2>Career Name</h2>
const careers = [];
const regex = /<h2>([^<]+)<\/h2>\s*<p class="lead">([^<]+)<\/p>/g;
let match;
while ((match = regex.exec(html)) !== null) {
  careers.push({
    name: match[1].trim(),
    desc: match[2].trim()
  });
}

console.log('Careers found by regex 1:', careers);

// Let's do another parser if that didn't capture all
if (careers.length === 0) {
  // Let's find all <h2> tags inside careers.html
  const h2Matches = html.match(/<h2>([^<]+)<\/h2>/g) || [];
  console.log('H2 Tags:', h2Matches.map(h => h.replace(/<\/?h2>/g, '').trim()));
}
