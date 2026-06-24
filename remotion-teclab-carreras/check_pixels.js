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
    
    console.log(`\nImage: ${filename} (${width}x${height})`);
    
    // Sample corners and center
    const corners = [
      [0, 0],
      [width - 1, 0],
      [0, height - 1],
      [width - 1, height - 1],
      [Math.floor(width / 2), Math.floor(height / 2)]
    ];
    
    for (const [x, y] of corners) {
      const color = image.getPixelColor(x, y);
      // hex format of color
      const hex = color.toString(16).padStart(8, '0');
      console.log(`Pixel at (${x}, ${y}): #${hex}`);
    }
  }
}

run().catch(console.error);
