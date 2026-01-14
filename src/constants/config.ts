import type { Layer, Tool } from '../types';

export const CONFIG = {
  // Grid settings
  DEFAULT_TILE_SIZE: 64,
  DEFAULT_GRID_WIDTH: 50,
  DEFAULT_GRID_HEIGHT: 50,

  // Zoom settings
  MIN_ZOOM: 0.1,
  MAX_ZOOM: 3.0,
  ZOOM_STEP: 0.1,

  // Grid styling
  GRID_COLOR: '#cccccc',
  GRID_OPACITY: 0.3,

  // Selection styling
  SELECTION_COLOR: '#00ff00',
  SELECTION_OPACITY: 0.5,

  // Asset catalog
  ASSET_CATALOG_URL: '/assets/catalog.json',

  // Auto-save
  AUTOSAVE_INTERVAL_MS: 60000, // 1 minute
} as const;

export const LAYERS: readonly Layer[] = ['floor', 'wall', 'decoration'] as const;

export const TOOLS: readonly Tool[] = ['place', 'move', 'delete', 'select'] as const;

export const LAYER_NAMES: Record<Layer, string> = {
  floor: 'Floor',
  wall: 'Wall',
  decoration: 'Decoration',
};

export const TOOL_NAMES: Record<Tool, string> = {
  place: 'Place',
  move: 'Move',
  delete: 'Delete',
  select: 'Select',
};
