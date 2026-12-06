import React from 'react';
import imageManifest from '../../imageManifest.json';

const imageModules = import.meta.glob('../../assets/**/*.webp', {
  eager: true,
  import: 'default',
});

const imagePathByUrl = new Map(
  Object.entries(imageModules).map(([imagePath, imageUrl]) => [imageUrl, imagePath])
);

function getResponsiveImageData(src) {
  const imagePath = imagePathByUrl.get(src);
  if (!imagePath) return {};

  const manifestPath = imagePath
    .replace(/^\.\.\/\.\.\/assets\//, '')
    .replace(/\\/g, '/');
  const imageData = imageManifest.images[manifestPath];
  if (!imageData) return {};

  const candidates = imageData.variants
    .map((variant) => {
      const variantPath = `../../assets/${variant.path}`;
      const variantUrl = imageModules[variantPath];
      return variantUrl ? `${variantUrl} ${variant.width}w` : null;
    })
    .filter(Boolean);

  candidates.push(`${src} ${imageData.width}w`);
  return {
    srcSet: candidates.join(', '),
    width: imageData.width,
    height: imageData.height,
  };
}

export default function ResponsiveImage({
  src,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw',
  loading = 'lazy',
  decoding = 'async',
  ...props
}) {
  const responsiveData = getResponsiveImageData(src);

  return (
    <img
      {...props}
      src={src}
      srcSet={props.srcSet || responsiveData.srcSet}
      sizes={sizes}
      width={props.width || responsiveData.width}
      height={props.height || responsiveData.height}
      loading={loading}
      decoding={decoding}
    />
  );
}
