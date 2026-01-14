import type { Asset } from './asset.types';
import type { Layer } from './map.types';

export type Tool = 'place' | 'move' | 'delete' | 'select';

export interface ViewportOffset {
  x: number;
  y: number;
}

export interface EditorState {
  selectedAsset: Asset | null;
  selectedTool: Tool;
  selectedTiles: string[]; // Tile IDs
  viewportOffset: ViewportOffset;
  zoom: number;
  showGrid: boolean;
  activeLayer: Layer | 'all';
}
