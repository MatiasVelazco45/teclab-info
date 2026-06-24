const { Jimp, intToRGBA, rgbaToInt } = require('jimp');
const path = require('path');

const imagesDir = 'c:/Users/matia/Desktop/Teclab Info/remotion-teclab-carreras/public/images';

const jobs = [
  { input: 'hombre_compu.jfif', output: 'hombre_compu_cutout.png', threshold: 55, secondPass: { color: { r: 12, g: 73, b: 46 }, threshold: 65 } },
  { input: 'mujer_joven.jfif', output: 'mujer_joven_cutout.png', threshold: 55, secondPass: { color: { r: 154, g: 153, b: 78 }, threshold: 65 } }
];

async function processImage({ input, output, threshold, secondPass }) {
  const inputPath = path.join(imagesDir, input);
  const outputPath = path.join(imagesDir, output);
  console.log(`\nProcessing ${input} -> ${output}...`);
  const image = await Jimp.read(inputPath);

  const width = image.bitmap.width;
  const height = image.bitmap.height;
  console.log(`Image size: ${width}x${height}`);

  // Pass 1: Flood-fill from edges to remove outer background
  const corners = [];
  for (let x = 0; x < width; x += 3) {
    corners.push([x, 0], [x, height - 1]);
  }
  for (let y = 0; y < height; y += 3) {
    corners.push([0, y], [width - 1, y]);
  }
  
  let sumR = 0, sumG = 0, sumB = 0, count = 0;
  for (const [x, y] of [[0,0],[width-1,0],[0,height-1],[width-1,height-1]]) {
    const c = intToRGBA(image.getPixelColor(x, y));
    sumR += c.r; sumG += c.g; sumB += c.b; count++;
  }
  const bg = { r: Math.round(sumR / count), g: Math.round(sumG / count), b: Math.round(sumB / count) };
  console.log(`Pass 1 - Background color: R=${bg.r}, G=${bg.g}, B=${bg.b}, threshold=${threshold}`);

  const visited = Array.from({ length: width }, () => new Uint8Array(height));
  const queue = [];
  
  // Seed from all edge pixels
  for (let x = 0; x < width; x++) {
    if (!visited[x][0]) { queue.push([x, 0]); visited[x][0] = 1; }
    if (!visited[x][height-1]) { queue.push([x, height-1]); visited[x][height-1] = 1; }
  }
  for (let y = 0; y < height; y++) {
    if (!visited[0][y]) { queue.push([0, y]); visited[0][y] = 1; }
    if (!visited[width-1][y]) { queue.push([width-1, y]); visited[width-1][y] = 1; }
  }

  let pass1Count = 0;
  while (queue.length > 0) {
    const [cx, cy] = queue.shift();
    const pc = intToRGBA(image.getPixelColor(cx, cy));
    const dist = Math.sqrt((pc.r - bg.r)**2 + (pc.g - bg.g)**2 + (pc.b - bg.b)**2);
    
    if (dist >= threshold) continue;
    
    image.setPixelColor(rgbaToInt(0, 0, 0, 0), cx, cy);
    pass1Count++;

    for (const [nx, ny] of [[cx+1,cy],[cx-1,cy],[cx,cy+1],[cx,cy-1]]) {
      if (nx >= 0 && nx < width && ny >= 0 && ny < height && !visited[nx][ny]) {
        visited[nx][ny] = 1;
        queue.push([nx, ny]);
      }
    }
  }
  console.log(`Pass 1: removed ${pass1Count} pixels`);

  // Pass 2: Remove the remaining decorative background behind the person
  // Scan all remaining non-transparent pixels and remove those close to the known bg color
  if (secondPass) {
    const bgColor = secondPass.color;
    const bgThreshold = secondPass.threshold;
    let pass2Count = 0;
    
    // Find connected regions of the background color that touch already-transparent pixels
    const visited2 = Array.from({ length: width }, () => new Uint8Array(height));
    const queue2 = [];
    
    // Seed from pixels adjacent to transparent ones
    for (let x = 0; x < width; x++) {
      for (let y = 0; y < height; y++) {
        const rgba = intToRGBA(image.getPixelColor(x, y));
        if (rgba.a === 0) continue; // already transparent
        
        // Check if adjacent to a transparent pixel
        let adjacentToTransparent = false;
        for (const [nx, ny] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]) {
          if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
            const nrgba = intToRGBA(image.getPixelColor(nx, ny));
            if (nrgba.a === 0) { adjacentToTransparent = true; break; }
          }
        }
        
        if (adjacentToTransparent) {
          const dist = Math.sqrt((rgba.r - bgColor.r)**2 + (rgba.g - bgColor.g)**2 + (rgba.b - bgColor.b)**2);
          if (dist < bgThreshold) {
            queue2.push([x, y]);
            visited2[x][y] = 1;
          }
        }
      }
    }
    
    while (queue2.length > 0) {
      const [cx, cy] = queue2.shift();
      const pc = intToRGBA(image.getPixelColor(cx, cy));
      if (pc.a === 0) continue;
      
      const dist = Math.sqrt((pc.r - bgColor.r)**2 + (pc.g - bgColor.g)**2 + (pc.b - bgColor.b)**2);
      if (dist >= bgThreshold) continue;
      
      image.setPixelColor(rgbaToInt(0, 0, 0, 0), cx, cy);
      pass2Count++;

      for (const [nx, ny] of [[cx+1,cy],[cx-1,cy],[cx,cy+1],[cx,cy-1]]) {
        if (nx >= 0 && nx < width && ny >= 0 && ny < height && !visited2[nx][ny]) {
          visited2[nx][ny] = 1;
          queue2.push([nx, ny]);
        }
      }
    }
    console.log(`Pass 2: removed ${pass2Count} additional pixels`);
  }

  await image.write(outputPath);
  console.log(`Saved: ${output}`);
}

async function run() {
  for (const job of jobs) {
    await processImage(job);
  }
  console.log('\nAll done!');
}

run().catch(console.error);
