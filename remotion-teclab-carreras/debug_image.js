const { Jimp } = require('jimp');
const path = require('path');

const imagesDir = path.join(__dirname, 'public/images');
const filenames = ['proud_mother_cutout.png', 'tech_man_cutout.png', 'tech_woman_cutout.png'];

async function run() {
  for (const filename of filenames) {
    const filePath = path.join(imagesDir, filename);
    const image = await Jimp.read(filePath);
    const width = image.bitmap.width;
    const height = image.bitmap.height;
    
    console.log(`\n--- ${filename} border check ---`);
    
    // Check top row, bottom row, left column, right column
    let nonTransparentTop = 0;
    let nonTransparentBottom = 0;
    let nonTransparentLeft = 0;
    let nonTransparentRight = 0;
    
    for (let x = 0; x < width; x++) {
      if (image.getPixelColor(x, 0) !== 0) nonTransparentTop++;
      if (image.getPixelColor(x, height - 1) !== 0) nonTransparentBottom++;
    }
    for (let y = 0; y < height; y++) {
      if (image.getPixelColor(0, y) !== 0) nonTransparentLeft++;
      if (image.getPixelColor(width - 1, y) !== 0) nonTransparentRight++;
    }
    
    console.log(`Non-transparent pixels in borders:`);
    console.log(`  Top border: ${nonTransparentTop} / ${width}`);
    console.log(`  Bottom border: ${nonTransparentBottom} / ${width}`);
    console.log(`  Left border: ${nonTransparentLeft} / ${height}`);
    console.log(`  Right border: ${nonTransparentRight} / ${height}`);
    
    // Sample a row at y = 10 to see what the values are
    console.log(`Sample row y = 10 (first 10 pixels):`);
    for (let x = 0; x < 10; x++) {
      const color = image.getPixelColor(x, 10);
      console.log(`  (${x}, 10): #${color.toString(16).padStart(8, '0')}`);
    }
  }
}

run().catch(console.error);
