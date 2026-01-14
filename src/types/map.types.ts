export type Layer = 'floor' | 'wall' | 'decoration';

export interface Position {
  x: number;
  y: number;
}

export interface Tile {
  id: string;
  position: Position;
  assetId: string;
  layer: Layer;
  rotation: 0 | 90 | 180 | 270;
  metadata?: Record<string, any>;
}

export interface GridSize {
  width: number;
  height: number;
}

export interface MapMetadata {
  created: string;
  modified: string;
  author?: string;
}

export interface MapState {
  id: string;
  name: string;
  gridSize: GridSize;
  tileSize: number; // Pixels per tile
  tiles: Map<string, Tile>; // Key: `${x},${y},${layer}`
  metadata?: MapMetadata;
}

export interface SerializedMapState {
  id: string;
  name: string;
  gridSize: GridSize;
  tileSize: number;
  tiles: Tile[]; // Array for JSON serialization
  metadata?: MapMetadata;
}
