import type { AssetCatalog } from '../types';

/**
 * Load a single image and return HTMLImageElement
 */
export const loadImage = (url: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${url}`));

    img.src = url;
  });
};

/**
 * Preload multiple images
 */
export const preloadImages = async (urls: string[]): Promise<HTMLImageElement[]> => {
  const promises = urls.map((url) => loadImage(url));
  return Promise.all(promises);
};

/**
 * Load asset catalog from URL
 */
export const loadAssetCatalog = async (url: string): Promise<AssetCatalog> => {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const catalog: AssetCatalog = await response.json();

    // Basic validation
    if (!catalog.version || !Array.isArray(catalog.assets)) {
      throw new Error('Invalid asset catalog format');
    }

    return catalog;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to load asset catalog: ${error.message}`);
    }
    throw new Error('Failed to load asset catalog: Unknown error');
  }
};

/**
 * Get image data URL from HTMLImageElement
 */
export const getImageDataURL = (img: HTMLImageElement): string => {
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to get canvas context');
  }

  ctx.drawImage(img, 0, 0);
  return canvas.toDataURL();
};

/**
 * Create a placeholder image for failed loads
 */
export const createPlaceholderImage = (
  width: number,
  height: number,
  color = '#cccccc'
): HTMLImageElement => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, width, height);

    // Draw X pattern
    ctx.strokeStyle = '#999999';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width, height);
    ctx.moveTo(width, 0);
    ctx.lineTo(0, height);
    ctx.stroke();
  }

  const img = new Image();
  img.src = canvas.toDataURL();
  return img;
};
