import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const projectRoot = process.cwd();
const sourceAssets = path.join(projectRoot, 'src', 'assets');
const publicRoot = path.join(projectRoot, 'public');
const imageWidths = [320, 480, 768, 1280, 1600];
const manifest = { images: {}, publicImages: {} };
const results = [];
let heroPosterManifest = null;

async function findRasterImages(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await findRasterImages(fullPath)));
    } else if (/\.(png|jpe?g)$/i.test(entry.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

async function findImportedWebpImages(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = new Set();

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      for (const imagePath of await findImportedWebpImages(fullPath)) {
        files.add(imagePath);
      }
    } else if (/\.(js|jsx|ts|tsx)$/i.test(entry.name)) {
      const source = await fs.readFile(fullPath, 'utf8');
      const importPattern =
        /^\s*import\s+.*?\s+from\s*['"]([^'"]+\.webp)['"]\s*;?\s*$/gm;

      for (const match of source.matchAll(importPattern)) {
        const imagePath = path.resolve(path.dirname(fullPath), match[1]);
        if (imagePath.startsWith(`${sourceAssets}${path.sep}`)) {
          files.add(imagePath);
        }
      }
    }
  }

  return files;
}

async function convertImage({
  input,
  output,
  manifestKey,
  manifestRelativePath,
  sourceLabel,
}) {
  const metadata = await sharp(input).metadata();
  const quality = /logo/i.test(sourceLabel) ? 90 : 84;
  const variants = [];

  await fs.mkdir(path.dirname(output), { recursive: true });
  await sharp(input)
    .webp({ quality, effort: 6, alphaQuality: 100 })
    .toFile(output);

  for (const width of imageWidths) {
    if (width >= metadata.width) continue;

    const variantPath = output.replace(/\.webp$/i, `-${width}.webp`);
    await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6, alphaQuality: 100 })
      .toFile(variantPath);
    variants.push({
      width,
      path: path
        .relative(
          manifestKey === 'publicImages' ? publicRoot : sourceAssets,
          variantPath
        )
        .replace(/\\/g, '/'),
      bytes: (await fs.stat(variantPath)).size,
    });
  }

  const sourceBytes = (await fs.stat(input)).size;
  const optimizedBytes = (await fs.stat(output)).size;
  const imageKey =
    manifestRelativePath ||
    path.relative(sourceAssets, output).replace(/\\/g, '/');
  manifest[manifestKey][imageKey] = {
    width: metadata.width,
    height: metadata.height,
    sourceBytes,
    optimizedBytes,
    variants,
  };
  results.push({ sourceLabel, sourceBytes, optimizedBytes, variants });
}

const importedWebpImages = await findImportedWebpImages(
  path.join(projectRoot, 'src')
);
for (const input of await findRasterImages(sourceAssets)) {
  const relativePath = path.relative(sourceAssets, input);
  const output = input.replace(/\.(png|jpe?g)$/i, '.webp');
  if (!importedWebpImages.has(output)) continue;

  await convertImage({
    input,
    output,
    manifestKey: 'images',
    sourceLabel: path.relative(projectRoot, input),
  });
  console.log(`Optimized ${relativePath}`);
}

const posterSource = path.join(publicRoot, 'assets', 'hero', 'manodhya-hero-poster.png');
try {
  await fs.access(posterSource);
  const posterHash = crypto
    .createHash('sha256')
    .update(await fs.readFile(posterSource))
    .digest('hex')
    .slice(0, 8);
  const posterName = `manodhya-hero-poster-${posterHash}.webp`;
  const posterOutput = path.join(publicRoot, 'assets', 'optimized', posterName);
  await convertImage({
    input: posterSource,
    output: posterOutput,
    manifestKey: 'publicImages',
    manifestRelativePath: path.join('assets', 'optimized', posterName).replace(/\\/g, '/'),
    sourceLabel: path.relative(projectRoot, posterSource),
  });
  const posterKey = path.join('assets', 'optimized', posterName).replace(/\\/g, '/');
  const posterData = manifest.publicImages[posterKey];
  heroPosterManifest = {
    src: `/${posterKey}`,
    srcSet: [
      ...posterData.variants.map(
        (variant) => `/${variant.path} ${variant.width}w`
      ),
      `/${posterKey} ${posterData.width}w`,
    ].join(', '),
    width: posterData.width,
    height: posterData.height,
  };
  console.log(`Optimized public hero poster to assets/optimized/${posterName}`);
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

const publicLogo = path.join(publicRoot, 'manodhya-logo.png');
try {
  await fs.access(publicLogo);
  const logoHash = crypto
    .createHash('sha256')
    .update(await fs.readFile(publicLogo))
    .digest('hex')
    .slice(0, 8);
  const logoOutput = path.join(
    publicRoot,
    'assets',
    'optimized',
    `manodhya-logo-${logoHash}.webp`
  );
  await fs.mkdir(path.dirname(logoOutput), { recursive: true });
  await convertImage({
    input: publicLogo,
    output: logoOutput,
    manifestKey: 'publicImages',
    manifestRelativePath: path
      .relative(publicRoot, logoOutput)
      .replace(/\\/g, '/'),
    sourceLabel: path.relative(projectRoot, publicLogo),
  });
  console.log(`Optimized public logo to ${path.relative(publicRoot, logoOutput)}`);
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

const sourceBytes = results.reduce((sum, item) => sum + item.sourceBytes, 0);
const optimizedBytes = results.reduce((sum, item) => sum + item.optimizedBytes, 0);
const variantBytes = results.reduce(
  (sum, item) => sum + item.variants.reduce((variantSum, variant) => variantSum + variant.bytes, 0),
  0
);
const imageManifestPath = path.join(projectRoot, 'src', 'imageManifest.json');

await fs.writeFile(imageManifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

if (heroPosterManifest) {
  const heroPosterManifestPath = path.join(
    projectRoot,
    'src',
    'heroPosterManifest.json'
  );
  await fs.writeFile(
    heroPosterManifestPath,
    `${JSON.stringify(heroPosterManifest, null, 2)}\n`
  );

  const indexPath = path.join(projectRoot, 'index.html');
  const indexHtml = await fs.readFile(indexPath, 'utf8');
  const updatedIndexHtml = indexHtml
    .replaceAll('__HERO_POSTER_SRC__', heroPosterManifest.src)
    .replaceAll('__HERO_POSTER_SRCSET__', heroPosterManifest.srcSet);
  await fs.writeFile(indexPath, updatedIndexHtml);
}

console.log(
  JSON.stringify(
    {
      imagesProcessed: results.length,
      sourceMB: Number((sourceBytes / 1024 / 1024).toFixed(2)),
      optimizedFullSizeMB: Number((optimizedBytes / 1024 / 1024).toFixed(2)),
      fullSizeReductionPercent: Number(
        (((sourceBytes - optimizedBytes) / sourceBytes) * 100).toFixed(1)
      ),
      responsiveVariantsMB: Number((variantBytes / 1024 / 1024).toFixed(2)),
      manifest: path.relative(projectRoot, imageManifestPath),
    },
    null,
    2
  )
);
