const { Jimp } = require('jimp');
const path = require('path');

const imagesDir = path.join(__dirname, 'public/images');
const filenames = ['proud_mother_cutout.png', 'tech_man_cutout.png', 'tech_woman_cutout.png'];

async function run() {
  for (const filename of filenames) {
    const filePath = path.join(imagesDir, filename);
    const image = await Jimp.read(filePath);
    
    // Sample colors in the top-left 50x50 region
    const colorCounts = {};
    for (let y = 0; y < 50; y++) {
      for (let x = 0; x < 50; x++) {
        const color = image.getPixelColor(x, y);
        const hex = color.toString(16).padStart(8, '0');
        colorCounts[hex] = (colorCounts[hex] || 0) + 1;
      }
    }
    
    console.log(`\nUnique colors in top-left 50x50 of ${filename}:`);
    const sorted = Object.entries(colorCounts).sort((a, b) => b[1] - a[1]);
    for (const [color, count] of sorted.slice(0, 10)) {
      console.log(`  #${color}: ${count} pixels`);
    }
  }
}

run().catch(console.error);
