import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const publicDir = path.resolve(process.cwd(), 'public');
const srcCandidates = [
  path.resolve(process.cwd(), 'public', 'profile.jpg'),
  path.resolve(process.cwd(), 'wx1.jpg'),
  path.resolve(process.cwd(), 'wx2.jpeg'),
  path.resolve(process.cwd(), 'wx3.jpg')
];

async function findSource() {
  for (const p of srcCandidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('No source image found. Place profile.jpg in the public folder or one of the root images (wx1.jpg, wx2.jpeg, wx3.jpg).');
}

async function ensurePublic() {
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });
}

async function run() {
  try {
    await ensurePublic();
    const src = await findSource();
    console.log('Using source image:', src);

    const sizes = [400, 800];
    for (const size of sizes) {
      const outJpg = path.join(publicDir, `profile-${size}.jpg`);
      const outWebp = path.join(publicDir, `profile-${size}.webp`);

      await sharp(src).resize(size).jpeg({ quality: 80 }).toFile(outJpg);
      await sharp(src).resize(size).webp({ quality: 80 }).toFile(outWebp);

      console.log('Written', outJpg);
      console.log('Written', outWebp);
    }

    // Also write a large fallback 'profile-800.jpg' as profile-800.jpg (already created)
    // Keep a conservative copy as profile-800.jpg for the <img> fallback.

    console.log('Image optimization complete.');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
