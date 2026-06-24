const { Jimp } = require('jimp');
const path = require('path');

const imagesDir = path.join(__dirname, 'public/images');
const filepath = path.join(imagesDir, 'tech_woman_cutout.png');

async function run() {
  const image = await Jimp.read(filepath);
  console.log(`Image size: ${image.bitmap.width}x${image.bitmap.height}`);
  
  // Print a grid of 32x32 colors (first char of color to make it visual)
  for (let y = 0; y < 32; y++) {
    let row = '';
    for (let x = 0; x < 32; x++) {
      const color = image.getPixelColor(x, y);
      const hex = color.toString(16).padStart(8, '0');
      // Represent #00000000 (transparent) as '.', white-ish as 'W', grey-ish as 'G'
      if (hex === '00000000') {
        row += '.';
      } else if (hex.startsWith('ff') || hex.startsWith('fe') || hex.startsWith('fd')) {
        row += 'W';
      } else if (hex.startsWith('cd') || hex.startsWith('ce') || hex.startsWith('cc')) {
        row += 'G';
      } else {
        row += '?';
      }
    }
    console.log(row);
  }
}

run().catch(console.error);
