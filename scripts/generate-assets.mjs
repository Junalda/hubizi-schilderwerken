/**
 * Genereert de raster-assets (OG-afbeelding + apple-touch-icon) uit SVG.
 * Draai met: npm run assets
 */
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const publicDir = join(root, 'public');

async function generate() {
  // OG-afbeelding (1200x630)
  const ogSvg = await readFile(join(__dirname, 'og-image.svg'));
  await sharp(ogSvg)
    .png({ quality: 90 })
    .toFile(join(publicDir, 'og-image.png'));
  console.log('✓ public/og-image.png');

  // Apple touch icon (180x180) op baby-blue vlak
  const icon = await readFile(join(publicDir, 'favicon.svg'));
  const iconMark = await sharp(icon)
    .resize(140, 154, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: 180,
      height: 180,
      channels: 4,
      background: { r: 242, g: 248, b: 253, alpha: 1 },
    },
  })
    .composite([{ input: iconMark, gravity: 'center' }])
    .png()
    .toFile(join(publicDir, 'apple-touch-icon.png'));
  console.log('✓ public/apple-touch-icon.png');
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
