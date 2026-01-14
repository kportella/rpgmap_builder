import { create } from 'zustand';
import type { MapState, Tile, SerializedMapState } from '../types';
import { CONFIG } from '../constants';

interface MapStore {
  map: MapState;

  // Actions
  addTile: (tile: Tile) => void;
  removeTile: (tileId: string) => void;
  updateTile: (tileId: string, updates: Partial<Tile>) => void;
  getTileAt: (x: number, y: number, layer: string) => Tile | undefined;
  getTileByKey: (key: string) => Tile | undefined;
  clearMap: () => void;
  loadMap: (mapData: SerializedMapState) => void;
  exportMap: () => SerializedMapState;
  setMapName: (name: string) => void;
}

const createEmptyMap = (): MapState => ({
  id: `map_${Date.now()}`,
  name: 'Untitled Map',
  gridSize: {
    width: CONFIG.DEFAULT_GRID_WIDTH,
    height: CONFIG.DEFAULT_GRID_HEIGHT,
  },
  tileSize: CONFIG.DEFAULT_TILE_SIZE,
  tiles: new Map(),
  metadata: {
    created: new Date().toISOString(),
    modified: new Date().toISOString(),
  },
});

const getTileKey = (x: number, y: number, layer: string): string => {
  return `${x},${y},${layer}`;
};

export const useMapStore = create<MapStore>((set, get) => ({
  map: createEmptyMap(),

  addTile: (tile: Tile) => {
    set((state) => {
      const key = getTileKey(tile.position.x, tile.position.y, tile.layer);
      const newTiles = new Map(state.map.tiles);
      newTiles.set(key, tile);

      return {
        map: {
          ...state.map,
          tiles: newTiles,
          metadata: state.map.metadata ? {
            ...state.map.metadata,
            modified: new Date().toISOString(),
          } : {
            created: new Date().toISOString(),
            modified: new Date().toISOString(),
          },
        },
      };
    });
  },

  removeTile: (tileId: string) => {
    set((state) => {
      const newTiles = new Map(state.map.tiles);

      // Find and remove tile by ID
      for (const [key, tile] of newTiles.entries()) {
        if (tile.id === tileId) {
          newTiles.delete(key);
          break;
        }
      }

      return {
        map: {
          ...state.map,
          tiles: newTiles,
          metadata: state.map.metadata ? {
            ...state.map.metadata,
            modified: new Date().toISOString(),
          } : {
            created: new Date().toISOString(),
            modified: new Date().toISOString(),
          },
        },
      };
    });
  },

  updateTile: (tileId: string, updates: Partial<Tile>) => {
    set((state) => {
      const newTiles = new Map(state.map.tiles);

      // Find and update tile
      for (const [key, tile] of newTiles.entries()) {
        if (tile.id === tileId) {
          const updatedTile = { ...tile, ...updates };

          // If position or layer changed, update the key
          if (
            updates.position ||
            updates.layer
          ) {
            newTiles.delete(key);
            const newKey = getTileKey(
              updatedTile.position.x,
              updatedTile.position.y,
              updatedTile.layer
            );
            newTiles.set(newKey, updatedTile);
          } else {
            newTiles.set(key, updatedTile);
          }
          break;
        }
      }

      return {
        map: {
          ...state.map,
          tiles: newTiles,
          metadata: state.map.metadata ? {
            ...state.map.metadata,
            modified: new Date().toISOString(),
          } : {
            created: new Date().toISOString(),
            modified: new Date().toISOString(),
          },
        },
      };
    });
  },

  getTileAt: (x: number, y: number, layer: string) => {
    const key = getTileKey(x, y, layer);
    return get().map.tiles.get(key);
  },

  getTileByKey: (key: string) => {
    return get().map.tiles.get(key);
  },

  clearMap: () => {
    set({ map: createEmptyMap() });
  },

  loadMap: (mapData: SerializedMapState) => {
    // Convert tile array to Map
    const tilesMap = new Map<string, Tile>();
    mapData.tiles.forEach((tile) => {
      const key = getTileKey(tile.position.x, tile.position.y, tile.layer);
      tilesMap.set(key, tile);
    });

    set({
      map: {
        ...mapData,
        tiles: tilesMap,
      },
    });
  },

  exportMap: () => {
    const state = get();
    return {
      ...state.map,
      tiles: Array.from(state.map.tiles.values()),
    };
  },

  setMapName: (name: string) => {
    set((state) => ({
      map: {
        ...state.map,
        name,
        metadata: state.map.metadata ? {
          ...state.map.metadata,
          modified: new Date().toISOString(),
        } : {
          created: new Date().toISOString(),
          modified: new Date().toISOString(),
        },
      },
    }));
  },
}));
