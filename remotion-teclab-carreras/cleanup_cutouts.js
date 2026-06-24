const { Jimp, intToRGBA, rgbaToInt } = require('jimp');
const path = require('path');

const imagesDir = 'c:/Users/matia/Desktop/Teclab Info/remotion-teclab-carreras/public/images';

async function cleanupImage(filename, extraColors = []) {
  const filePath = path.join(imagesDir, filename);
  console.log(`Cleaning ${filename}...`);
  const image = await Jimp.read(filePath);
  const width = image.bitmap.width;
  const height = image.bitmap.height;

  // For each extra color, do a flood-fill from transparent boundaries
  for (const { color: bgColor, threshold: bgThreshold, label } of extraColors) {
    console.log(`  Cleaning ${label} (R=${bgColor.r} G=${bgColor.g} B=${bgColor.b}, threshold=${bgThreshold})...`);
    
    const visited = Array.from({ length: width }, () => new Uint8Array(height));
    const queue = [];
    let cleaned = 0;
    
    // Seed from pixels adjacent to transparent ones that match the target color
    for (let x = 0; x < width; x++) {
      for (let y = 0; y < height; y++) {
        const rgba = intToRGBA(image.getPixelColor(x, y));
        if (rgba.a === 0) continue;
        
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
            queue.push([x, y]);
            visited[x][y] = 1;
          }
        }
      }
    }
    
    while (queue.length > 0) {
      const [cx, cy] = queue.shift();
      const pc = intToRGBA(image.getPixelColor(cx, cy));
      if (pc.a === 0) continue;
      
      const dist = Math.sqrt((pc.r - bgColor.r)**2 + (pc.g - bgColor.g)**2 + (pc.b - bgColor.b)**2);
      if (dist >= bgThreshold) continue;
      
      image.setPixelColor(rgbaToInt(0, 0, 0, 0), cx, cy);
      cleaned++;

      for (const [nx, ny] of [[cx+1,cy],[cx-1,cy],[cx,cy+1],[cx,cy-1]]) {
        if (nx >= 0 && nx < width && ny >= 0 && ny < height && !visited[nx][ny]) {
          visited[nx][ny] = 1;
          queue.push([nx, ny]);
        }
      }
    }
    console.log(`  Removed ${cleaned} pixels`);
  }
  
  // Remove small isolated pixel clusters (noise) - anything not connected to the main body
  // Find the largest connected opaque region and remove everything else
  console.log('  Removing small isolated clusters...');
  const componentMap = new Int32Array(width * height).fill(-1);
  const components = []; // array of { size, pixels[] }
  let componentId = 0;
  
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      const idx = y * width + x;
      if (componentMap[idx] !== -1) continue;
      const rgba = intToRGBA(image.getPixelColor(x, y));
      if (rgba.a === 0) continue;
      
      // BFS to find this component
      const compPixels = [];
      const bfsQueue = [[x, y]];
      componentMap[idx] = componentId;
      
      while (bfsQueue.length > 0) {
        const [bx, by] = bfsQueue.shift();
        compPixels.push([bx, by]);
        
        for (const [nx, ny] of [[bx+1,by],[bx-1,by],[bx,by+1],[bx,by-1]]) {
          if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
            const nIdx = ny * width + nx;
            if (componentMap[nIdx] === -1) {
              const nrgba = intToRGBA(image.getPixelColor(nx, ny));
              if (nrgba.a > 0) {
                componentMap[nIdx] = componentId;
                bfsQueue.push([nx, ny]);
              }
            }
          }
        }
      }
      
      components.push({ id: componentId, size: compPixels.length, pixels: compPixels });
      componentId++;
    }
  }
  
  // Keep only the largest component
  const largest = components.reduce((a, b) => a.size > b.size ? a : b, { size: 0 });
  let removedNoise = 0;
  for (const comp of components) {
    if (comp.id !== largest.id) {
      for (const [px, py] of comp.pixels) {
        image.setPixelColor(rgbaToInt(0, 0, 0, 0), px, py);
        removedNoise++;
      }
    }
  }
  console.log(`  Removed ${removedNoise} noise pixels from ${components.length - 1} small clusters`);

  await image.write(filePath);
  console.log(`  Saved: ${filename}\n`);
}

async function run() {
  // Hombre: clean remaining greenish speckles  
  await cleanupImage('hombre_compu_cutout.png', [
    { color: { r: 12, g: 73, b: 46 }, threshold: 75, label: 'green bg remnants' },
    { color: { r: 200, g: 200, b: 200 }, threshold: 30, label: 'light gray edge' }
  ]);
  
  // Mujer: clean remaining newspaper/yellowish artifacts
  await cleanupImage('mujer_joven_cutout.png', [
    { color: { r: 154, g: 153, b: 78 }, threshold: 75, label: 'newspaper bg remnants' },
    { color: { r: 80, g: 75, b: 40 }, threshold: 60, label: 'dark newspaper text' }
  ]);
  
  console.log('All done!');
}

run().catch(console.error);
