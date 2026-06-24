const { Jimp, intToRGBA, rgbaToInt } = require('jimp');
const path = require('path');

const imagesDir = 'c:/Users/matia/Desktop/Teclab Info/remotion-teclab-carreras/public/images';
const filenames = ['tech_woman_cutout.png', 'tech_man_cutout.png', 'proud_mother_cutout.png'];

async function processImage(filename) {
  const filePath = path.join(imagesDir, filename);
  console.log(`Processing ${filename}...`);
  const image = await Jimp.read(filePath);

  const width = image.bitmap.width;
  const height = image.bitmap.height;

  // Sample corner pixel
  const bgPixel = image.getPixelColor(0, 0);
  const bg = intToRGBA(bgPixel);
  console.log(`Detected background color for ${filename}: R=${bg.r}, G=${bg.g}, B=${bg.b}, A=${bg.a}`);

  const queue = [[0, 0], [width - 1, 0], [0, height - 1], [width - 1, height - 1]];
  const visited = Array.from({ length: width }, () => new Uint8Array(height));
  
  for (const [x, y] of queue) {
    visited[x][y] = 1;
  }

  const threshold = 40; 
  let keyedCount = 0;

  while (queue.length > 0) {
    const [cx, cy] = queue.shift();

    image.setPixelColor(rgbaToInt(0, 0, 0, 0), cx, cy);
    keyedCount++;

    const neighbors = [
      [cx + 1, cy],
      [cx - 1, cy],
      [cx, cy + 1],
      [cx, cy - 1]
    ];

    for (const [nx, ny] of neighbors) {
      if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
        if (!visited[nx][ny]) {
          visited[nx][ny] = 1;

          const nColor = image.getPixelColor(nx, ny);
          const nc = intToRGBA(nColor);

          const dist = Math.sqrt((nc.r - bg.r) ** 2 + (nc.g - bg.g) ** 2 + (nc.b - bg.b) ** 2);
          if (dist < threshold) {
            queue.push([nx, ny]);
          }
        }
      }
    }
  }

  console.log(`Keyed out ${keyedCount} background pixels in ${filename}.`);
  await image.write(filePath);
  console.log(`Successfully saved transparent cutout: ${filename}`);
}

async function run() {
  for (const filename of filenames) {
    await processImage(filename);
  }
}

run().catch(console.error);
