import type { Tile, Layer, Position } from '../types';
import { getTileKey } from './gridUtils';

/**
 * Factory function to create a new tile
 */
export const createTile = (
  assetId: string,
  position: Position,
  layer: Layer,
  rotation: 0 | 90 | 180 | 270 = 0
): Tile => {
  return {
    id: `tile_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    position,
    assetId,
    layer,
    rotation,
  };
};

/**
 * Check if a tile can be placed at the given position
 */
export const canPlaceTile = (
  x: number,
  y: number,
  layer: Layer,
  tiles: Map<string, Tile>,
  gridWidth: number,
  gridHeight: number
): boolean => {
  // Check grid bounds
  if (x < 0 || x >= gridWidth || y < 0 || y >= gridHeight) {
    return false;
  }

  // Check if position is already occupied in this layer
  const key = getTileKey(x, y, layer);
  return !tiles.has(key);
};

/**
 * Get all tiles within a rectangular area
 */
export const getTilesInRect = (
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  tiles: Map<string, Tile>,
  layer?: Layer
): Tile[] => {
  const result: Tile[] = [];

  for (const tile of tiles.values()) {
    const { x, y } = tile.position;

    // Check if tile is within bounds
    if (x >= startX && x <= endX && y >= startY && y <= endY) {
      // Filter by layer if specified
      if (!layer || tile.layer === layer) {
        result.push(tile);
      }
    }
  }

  return result;
};

/**
 * Find tile at specific position and layer
 */
export const findTileAt = (
  x: number,
  y: number,
  layer: Layer | 'all',
  tiles: Map<string, Tile>
): Tile | undefined => {
  if (layer === 'all') {
    // Check all layers in order: decoration -> wall -> floor
    const layers: Layer[] = ['decoration', 'wall', 'floor'];

    for (const l of layers) {
      const key = getTileKey(x, y, l);
      const tile = tiles.get(key);
      if (tile) return tile;
    }

    return undefined;
  }

  const key = getTileKey(x, y, layer);
  return tiles.get(key);
};

/**
 * Get all tiles on a specific layer
 */
export const getTilesByLayer = (
  tiles: Map<string, Tile>,
  layer: Layer
): Tile[] => {
  return Array.from(tiles.values()).filter((tile) => tile.layer === layer);
};

/**
 * Clone a tile with new ID
 */
export const cloneTile = (tile: Tile): Tile => {
  return {
    ...tile,
    id: `tile_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
  };
};
