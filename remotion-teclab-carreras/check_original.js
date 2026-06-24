const { Jimp } = require('jimp');
const path = require('path');

const imagesDir = path.join(__dirname, 'public/images');
const filenames = ['proud_mother.png', 'tech_man.png', 'tech_woman.png'];

async function run() {
  for (const filename of filenames) {
    const filePath = path.join(imagesDir, filename);
    const image = await Jimp.read(filePath);
    const width = image.bitmap.width;
    const height = image.bitmap.height;
    
    console.log(`\n=== Original image: ${filename} (${width}x${height}) ===`);
    
    // Print colors of the 4 corners
    const corners = [
      ['Top-Left (0,0)', 0, 0],
      ['Top-Right (w-1,0)', width - 1, 0],
      ['Bottom-Left (0,h-1)', 0, height - 1],
      ['Bottom-Right (w-1,h-1)', width - 1, height - 1],
      ['Center', Math.floor(width/2), Math.floor(height/2)]
    ];
    
    for (const [name, x, y] of corners) {
      const color = image.getPixelColor(x, y);
      const hex = color.toString(16).padStart(8, '0');
      console.log(`  ${name}: #${hex}`);
    }
    
    // Sample a few edge points
    console.log(`  Edge samples (x, y):`);
    const samples = [
      [Math.floor(width / 2), 0],
      [Math.floor(width / 2), height - 1],
      [0, Math.floor(height / 2)],
      [width - 1, Math.floor(height / 2)]
    ];
    for (const [x, y] of samples) {
      const color = image.getPixelColor(x, y);
      const hex = color.toString(16).padStart(8, '0');
      console.log(`    (${x}, ${y}): #${hex}`);
    }
  }
}

run().catch(console.error);
