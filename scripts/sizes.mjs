// Makes every size of every product photo before the site is built, so no visitor waits for one to be made.
// Runs by itself with `npm run build`. The results go to public/img and are not kept in git.
import { mkdir, readdir, stat } from "node:fs/promises";
import sharp from "sharp";

const WIDTHS = [240, 480, 800, 1200]; // the same list as in src/lib/image-loader.ts
const age = (file) => stat(file).then((s) => s.mtimeMs, () => 0);

for (const folder of ["photos", "photos/extra", "pieces", "brand"]) {
  const files = (await readdir(`public/${folder}`)).filter((file) => file.endsWith(".webp"));
  for (const width of WIDTHS) {
    await mkdir(`public/img/${width}/${folder}`, { recursive: true });
    await Promise.all(files.map(async (file) => {
      const from = `public/${folder}/${file}`, to = `public/img/${width}/${folder}/${file}`;
      if (await age(to) > await age(from)) return;
      await sharp(from).resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(to);
    }));
  }
}
