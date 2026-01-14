import type { Position } from '../types';

/**
 * Convert grid coordinates to pixel coordinates
 */
export const gridToPixel = (
  gridX: number,
  gridY: number,
  tileSize: number
): Position => ({
  x: gridX * tileSize,
  y: gridY * tileSize,
});

/**
 * Convert pixel coordinates to grid coordinates
 */
export const pixelToGrid = (
  pixelX: number,
  pixelY: number,
  tileSize: number
): Position => ({
  x: Math.floor(pixelX / tileSize),
  y: Math.floor(pixelY / tileSize),
});

/**
 * Generate composite key for tile lookup
 */
export const getTileKey = (x: number, y: number, layer: string): string => {
  return `${x},${y},${layer}`;
};

/**
 * Parse tile key back to coordinates
 */
export const parseTileKey = (key: string): { x: number; y: number; layer: string } | null => {
  const parts = key.split(',');
  if (parts.length !== 3) return null;

  const x = parseInt(parts[0], 10);
  const y = parseInt(parts[1], 10);
  const layer = parts[2];

  if (isNaN(x) || isNaN(y)) return null;

  return { x, y, layer };
};

/**
 * Check if grid position is valid within bounds
 */
export const isValidGridPosition = (
  x: number,
  y: number,
  gridWidth: number,
  gridHeight: number
): boolean => {
  return x >= 0 && x < gridWidth && y >= 0 && y < gridHeight;
};

/**
 * Get visible grid range based on viewport
 */
export const getVisibleGridRange = (
  viewportX: number,
  viewportY: number,
  viewportWidth: number,
  viewportHeight: number,
  tileSize: number,
  zoom: number
): {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
} => {
  const scaledTileSize = tileSize * zoom;

  return {
    startX: Math.max(0, Math.floor(viewportX / scaledTileSize)),
    startY: Math.max(0, Math.floor(viewportY / scaledTileSize)),
    endX: Math.ceil((viewportX + viewportWidth) / scaledTileSize),
    endY: Math.ceil((viewportY + viewportHeight) / scaledTileSize),
  };
};

/**
 * Clamp value between min and max
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.max(min, Math.min(max, value));
};
