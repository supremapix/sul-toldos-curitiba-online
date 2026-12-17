// Derive hero-only artwork from the committed editorial covers. The original
// covers (including their publisher identifications) remain unchanged in posts.
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export function cleanCover(source) {
  if (!/<svg\b[^>]*viewBox="0 0 1200 900"/.test(source)) {
    throw new Error("Expected a 1200 × 900 editorial cover");
  }
  // Both the illustrated and raster-backed cover templates begin their
  // publisher strip at y=740. Clip that strip even when it is inside a JPEG.
  return source
    .replace(/(<svg\b[^>]*?)height="900"/, '$1height="740"')
    .replace('viewBox="0 0 1200 900"', 'viewBox="0 0 1200 740"')
    .replace(/<text\b[^>]*>[\s\S]*?<\/text>/g, "");
}
async function main() {
  const directory = new URL("../public/assets/blog/", import.meta.url);
  const target = new URL("hero/", directory);
  await mkdir(target, { recursive: true });
  const covers = (await readdir(directory)).filter((file) => /^capa-[a-z0-9-]+\.svg$/.test(file));
  if (!covers.length) throw new Error("No editorial covers found");
  await Promise.all(covers.map(async (name) => {
    const src = await readFile(new URL(name, directory), "utf8");
    await writeFile(new URL(name, target), cleanCover(src));
  }));
  console.log(`Prepared ${covers.length} photo-only blog hero images.`);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
